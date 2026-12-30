import "server-only";
import { cache } from "react";
import type { CarouselItem } from "@/app/carousel-data";
import type { GalleryPhoto } from "@/app/gallery/photos";
import { type GallerySlug } from "@/lib/content/gallery-categories";
import { getEnv } from "./env";

export type Notice = {
  id: number;
  title: string;
  summary: string;
  body: string;
  details: string[];
  image: string;
  position: number;
};

type NoticeRow = Omit<Notice, "details"> & { details: string };

const parseDetails = (raw: string): string[] => {
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
};

export const PAGE_SIZE = 24;
type Collection = "notices" | "gallery_photos" | "testimonials" | "ads" | "hero_slides";
export type PageQuery = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function pageWindow(table: Collection, query: Awaited<PageQuery["searchParams"]>, category?: GallerySlug) {
  const { DB } = await getEnv();
  const filter = table === "ads" ? " WHERE slot = 1" : category ? " WHERE category = ?" : "";
  const count = await DB.prepare(`SELECT COUNT(*) AS n FROM ${table}${filter}`)
    .bind(...(category ? [category] : [])).first<number>("n") ?? 0;
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const requested = Number(query.page);
  let page = Number.isSafeInteger(requested) ? Math.min(pages, Math.max(1, requested)) : 1;
  if (table === "notices" && !query.page && Number.isSafeInteger(Number(query.item))) {
    const rank = await DB.prepare(
      "SELECT (SELECT COUNT(*) FROM notices WHERE (position,id) < (n.position,n.id)) AS rank FROM notices n WHERE id = ?",
    ).bind(Number(query.item)).first<number>("rank");
    if (rank !== null) page = Math.floor(rank / PAGE_SIZE) + 1;
  }
  return { page, pages, count, offset: (page - 1) * PAGE_SIZE };
}

export async function listNotices(offset: number): Promise<Notice[]> {
  const { DB } = await getEnv();
  const { results } = await DB.prepare(
    "SELECT id, title, summary, body, details, image, position FROM notices ORDER BY position, id LIMIT ? OFFSET ?",
  ).bind(PAGE_SIZE, offset).all<NoticeRow>();
  return results.map((r) => ({ ...r, details: parseDetails(r.details) }));
}

/** Cache only completed, public DTOs (never bindings, responses or promises). */
type HomeContent = { items: CarouselItem[]; ads: Ad[] };
let homeContent: { data: HomeContent; expires: number } | undefined;
let revision = 0;

export function invalidateHomeContent() {
  revision++;
  homeContent = undefined;
}

// React deduplicates reads by the independent Suspense boundaries within one render.
// Only completed public values survive to the next Worker invocation.
export const getHomeContent = cache(async (): Promise<HomeContent> => {
  const { DB } = await getEnv();
  const now = Date.now();
  if (homeContent && homeContent.expires > now) return homeContent.data;
  const version = revision;
  const [notices, ads] = await DB.batch([
    DB.prepare("SELECT id, title, summary AS description, image FROM notices ORDER BY position, id LIMIT 10"),
    DB.prepare("SELECT id, title, media, media_type, alt, href, active, position FROM ads WHERE active = 1 AND slot = 1 LIMIT 1"),
  ]);
  const data = { items: notices.results as CarouselItem[], ads: (ads.results as AdRow[]).map(toAd) };
  if (version === revision) homeContent = { data, expires: now + 30_000 };
  return data;
});

/** Notices page: summary followed by the longer body, plus the details list. */
export const toNoticeItem = (n: Notice): CarouselItem => ({
  id: n.id,
  image: n.image,
  title: n.title,
  description: n.body ? `${n.summary} ${n.body}` : n.summary,
  details: n.details.length ? n.details : undefined,
});

export type GalleryPhotoRecord = GalleryPhoto & { id: number; category: GallerySlug; position: number };

type PhotoRow = {
  id: number;
  category: GallerySlug;
  thumb: string;
  src_set: string;
  card_src_set: string;
  full: string;
  width: number;
  height: number;
  position: number;
};

// Negative positions track recent uploads and replacements. Legacy positions
// were category-local, so use upload time and insertion ID for older photos.
const newestFirst = "MIN(position, 0) ASC, created_at DESC, id DESC";

export async function galleryPage(query: Awaited<PageQuery["searchParams"]>, category?: GallerySlug) {
  const { page, pages, count, offset } = await pageWindow("gallery_photos", query, category);
  // Balance All pages so the public corridor has photos on both sides.
  const start = category ? offset : Math.floor(((page - 1) * count) / pages);
  const limit = category ? PAGE_SIZE : Math.floor((page * count) / pages) - start;
  return { page, pages, photos: await listGalleryPhotos(start, category, limit) };
}

async function listGalleryPhotos(offset: number, category?: GallerySlug, limit = PAGE_SIZE): Promise<GalleryPhotoRecord[]> {
  const { DB } = await getEnv();
  const { results } = await DB.prepare(
    `SELECT id, category, thumb, src_set, card_src_set, full, width, height, position FROM gallery_photos ${category ? "WHERE category = ?" : ""} ORDER BY ${newestFirst} LIMIT ? OFFSET ?`,
  ).bind(...(category ? [category] : []), limit, offset).all<PhotoRow>();
  return results.map((r) => ({
    id: r.id,
    category: r.category,
    thumb: r.thumb,
    srcSet: r.src_set,
    cardSrcSet: r.card_src_set,
    full: r.full,
    width: r.width,
    height: r.height,
    position: r.position,
  }));
}

// Every add or edit takes the front slot. Count also detects deletions.
export async function galleryRevision() {
  const { DB } = await getEnv();
  const row = await DB.prepare(
    `SELECT (SELECT COUNT(*) FROM gallery_photos) AS total, position AS firstPosition, thumb FROM gallery_photos ORDER BY ${newestFirst} LIMIT 1`,
  ).first<{ total: number; firstPosition: number | null; thumb: string | null }>();
  return JSON.stringify([row?.total ?? 0, row?.firstPosition, row?.thumb]);
}

export type AdMediaType = "image" | "video";

export type Ad = {
  id: number;
  title: string;
  media: string;
  mediaType: AdMediaType;
  alt: string;
  href: string;
  active: boolean;
  position: number;
};

type AdRow = Omit<Ad, "active" | "mediaType"> & { active: number; media_type: AdMediaType };

const toAd = (row: AdRow): Ad => ({
  id: row.id,
  title: row.title,
  media: row.media,
  mediaType: row.media_type,
  alt: row.alt,
  href: row.href,
  active: row.active === 1,
  position: row.position,
});

/** Admin list: active first, then by manual order. */
export async function listAds(offset: number): Promise<Ad[]> {
  const { DB } = await getEnv();
  const { results } = await DB.prepare(
    "SELECT id, title, media, media_type, alt, href, active, position FROM ads WHERE slot = 1 ORDER BY active DESC, position, id LIMIT ? OFFSET ?",
  ).bind(PAGE_SIZE, offset).all<AdRow>();
  return results.map(toAd);
}

/** The active ad for one homepage placement. */
export async function getActiveAd(): Promise<Ad | null> {
  const { DB } = await getEnv();
  const row = await DB.prepare(
    "SELECT id, title, media, media_type, alt, href, active, position FROM ads WHERE active = 1 AND slot = 1 LIMIT 1",
  ).first<AdRow>();
  return row ? toAd(row) : null;
}

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
  position: number;
};

export async function listTestimonials(offset: number): Promise<Testimonial[]> {
  const { DB } = await getEnv();
  const { results } = await DB.prepare(
    "SELECT id, name, role, quote, image, position FROM testimonials ORDER BY position, id LIMIT ? OFFSET ?",
  ).bind(PAGE_SIZE, offset).all<Testimonial>();
  return results;
}