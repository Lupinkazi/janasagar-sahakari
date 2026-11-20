import "server-only";
import type { CarouselItem } from "@/app/carousel-data";
import type { GalleryCategory, GalleryPhoto } from "@/app/gallery/photos";
import { GALLERY_CATEGORIES, type GallerySlug } from "@/lib/content/gallery-categories";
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

export async function listNotices(): Promise<Notice[]> {
  const { DB } = await getEnv();
  const { results } = await DB.prepare(
    "SELECT id, title, summary, body, details, image, position FROM notices ORDER BY position, id",
  ).all<NoticeRow>();
  return results.map((r) => ({ ...r, details: parseDetails(r.details) }));
}

/** Home carousel: the short summary only. */
export const toHomeItem = (n: Notice): CarouselItem => ({
  id: n.id,
  image: n.image,
  title: n.title,
  description: n.summary,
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

export async function listGalleryPhotos(): Promise<GalleryPhotoRecord[]> {
  const { DB } = await getEnv();
  const { results } = await DB.prepare(
    "SELECT id, category, thumb, src_set, card_src_set, full, width, height, position FROM gallery_photos ORDER BY position, id",
  ).all<PhotoRow>();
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

/** Photos grouped into the fixed categories, in tab order. */
export async function listGalleryCategories(): Promise<GalleryCategory[]> {
  const photos = await listGalleryPhotos();
  return GALLERY_CATEGORIES.map((c) => ({
    slug: c.slug,
    label: c.label,
    photos: photos
      .filter((p) => p.category === c.slug)
      .map(({ thumb, srcSet, cardSrcSet, full, width, height }) => ({
        thumb,
        srcSet,
        cardSrcSet,
        full,
        width,
        height,
      })),
  }));
}

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
  position: number;
};

export async function listTestimonials(): Promise<Testimonial[]> {
  const { DB } = await getEnv();
  const { results } = await DB.prepare(
    "SELECT id, name, role, quote, image, position FROM testimonials ORDER BY position, id",
  ).all<Testimonial>();
  return results;
}