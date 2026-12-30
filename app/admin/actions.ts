"use server";

import { invalidateHomeContent } from "@/lib/server/content";
import { refresh, revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/server/auth";
import { isGallerySlug } from "@/lib/content/gallery-categories";
import { getEnv } from "@/lib/server/env";
import { deleteMedia, MediaError, putImage, putMedia } from "@/lib/server/media";
import { AD_LIMITS as AL, NOTICE_LIMITS as L, TESTIMONIAL_LIMITS as TL } from "./limits";

export type ActionResult = { ok: true; message: string } | { ok: false; error: string };

const MSG = {
  invalid: "Check all required fields and try again.",
  image: "Upload failed. Choose a JPG, PNG or WebP image under 8 MB.",
  imageRequired: "Choose a photo.",
  media: "Upload failed. Choose a JPG, PNG, WebP, GIF, AVIF, MP4 or WebM file under 20 MB.",
  mediaRequired: "Choose an image or video for the ad.",
  notFound: "Item not found. Refresh the page.",
  failed: "Could not save changes. Please try again.",
};

/** Trimmed single-line text with control characters removed. */
const line = (v: FormDataEntryValue | null, max: number) => {
  if (typeof v !== "string") return null;
  const s = v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
  return s.length > 0 && s.length <= max ? s : null;
};

/** Trimmed single-line text that may be left empty; null when it is too long. */
const optionalLine = (v: FormDataEntryValue | null, max: number) => {
  if (typeof v !== "string") return "";
  return v.trim() === "" ? "" : line(v, max);
};

/** Trimmed multi-line text (newlines kept) with other control characters removed. */
const text = (v: FormDataEntryValue | null, max: number) => {
  if (typeof v !== "string") return "";
  const s = v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, " ").trim();
  return s.length <= max ? s : null;
};

const positiveInt = (v: FormDataEntryValue | number | null, max = Number.MAX_SAFE_INTEGER) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 && n <= max ? n : null;
};

const hasFile = (v: FormDataEntryValue | null) => v instanceof File && v.size > 0;

/** Accepts an internal path or an http(s) URL; anything else (javascript:, data:, …) is rejected. */
const safeHref = (value: string) => {
  if (!value) return "";
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
};

function failure(err: unknown, mediaMessage = MSG.image): ActionResult {
  if (err instanceof MediaError) return { ok: false, error: mediaMessage };
  console.error("Admin action failed", err instanceof Error ? err.message : "unknown");
  return { ok: false, error: MSG.failed };
}

// ---------------------------------------------------------------------------
// Notices (home carousel + /notices)
// ---------------------------------------------------------------------------

export async function saveNotice(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  await requireAdminAction();

  const idRaw = form.get("id");
  const id = idRaw ? positiveInt(idRaw) : null;
  const title = line(form.get("title"), L.titleMax);
  const summary = line(form.get("summary"), L.summaryMax);
  const body = text(form.get("body"), L.bodyMax);
  const detailsText = text(form.get("details"), L.detailsMaxLines * (L.detailLineMax + 1));
  if ((idRaw && !id) || !title || !summary || body === null || detailsText === null) {
    return { ok: false, error: MSG.invalid };
  }
  const details = detailsText
    .split("\n")
    .map((d) => d.trim())
    .filter(Boolean);
  if (details.length > L.detailsMaxLines || details.some((d) => d.length > L.detailLineMax)) {
    return { ok: false, error: MSG.invalid };
  }

  const imageFile = form.get("image");
  if (!id && !hasFile(imageFile)) return { ok: false, error: MSG.imageRequired };

  try {
    const { DB } = await getEnv();
    const existing = id
      ? await DB.prepare("SELECT image FROM notices WHERE id = ?1").bind(id).first<{ image: string }>()
      : null;
    if (id && !existing) return { ok: false, error: MSG.notFound };

    const image = hasFile(imageFile) ? await putImage(imageFile, "notices") : existing!.image;

    if (id) {
      await DB.prepare(
        `UPDATE notices SET title = ?1, summary = ?2, body = ?3, details = ?4, image = ?5, updated_at = unixepoch()
         WHERE id = ?6`,
      )
        .bind(title, summary, body, JSON.stringify(details), image, id)
        .run();
      if (image !== existing!.image) await deleteMedia([existing!.image]);
    } else {
      // New notices go first, so they lead the home carousel.
      await DB.prepare(
        `INSERT INTO notices (title, summary, body, details, image, position)
         VALUES (?1, ?2, ?3, ?4, ?5, (SELECT COALESCE(MIN(position), 1) - 1 FROM notices))`,
      )
        .bind(title, summary, body, JSON.stringify(details), image)
        .run();
    }
    invalidateHomeContent();
    refresh();
    return { ok: true, message: id ? "Notice updated." : "Notice added." };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteNotice(id: number): Promise<ActionResult> {
  await requireAdminAction();
  const noticeId = positiveInt(id);
  if (!noticeId) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const row = await DB.prepare("DELETE FROM notices WHERE id = ?1 RETURNING image")
      .bind(noticeId)
      .first<{ image: string }>();
    if (!row) return { ok: false, error: MSG.notFound };
    await deleteMedia([row.image]);
    invalidateHomeContent();
    refresh();
    return { ok: true, message: "Notice deleted." };
  } catch (err) {
    return failure(err);
  }
}

/** Reorder inside one atomic statement. Rank also handles legacy duplicate positions. */
async function moveOrderedItem(table: "notices" | "testimonials" | "hero_slides", id: number, direction: "up" | "down") {
  const { DB } = await getEnv();
  const delta = direction === "up" ? -1 : 1;
  await DB.prepare(`
    WITH ranked AS MATERIALIZED (
      SELECT id, ROW_NUMBER() OVER (ORDER BY position, id) AS rank FROM ${table}
    ), pair AS MATERIALIZED (
      SELECT a.rank AS origin, b.rank AS target
      FROM ranked a JOIN ranked b ON b.rank = a.rank + ? WHERE a.id = ?
    ), reordered AS MATERIALIZED (
      SELECT id, CASE rank WHEN origin THEN target WHEN target THEN origin ELSE rank END - 1 AS position
      FROM ranked CROSS JOIN pair
    )
    UPDATE ${table} SET position = r.position FROM reordered r
    WHERE ${table}.id = r.id AND ${table}.position <> r.position
  `).bind(delta, id).run();
}

/** Swaps a notice with its neighbour, which changes the carousel order. */
export async function moveNotice(id: number, direction: "up" | "down"): Promise<ActionResult> {
  await requireAdminAction();
  const noticeId = positiveInt(id);
  if (!noticeId || (direction !== "up" && direction !== "down")) return { ok: false, error: MSG.invalid };
  try {
    await moveOrderedItem("notices", noticeId, direction);
    invalidateHomeContent();
    refresh();
    return { ok: true, message: "Order updated." };
  } catch (err) {
    return failure(err);
  }
}

// ---------------------------------------------------------------------------
// Gallery photos
// ---------------------------------------------------------------------------

// Assign the front slot atomically across all categories, including replacements.
const frontPosition = "(SELECT COALESCE(MIN(position), 0) - 1 FROM gallery_photos)";

function refreshGallery() {
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
}

type Variants = { thumb: string; card: string; full: string; width: number; height: number };

/** Uploads the three sizes the browser prepared (see image-tools.ts). */
async function uploadVariants(form: FormData, category: string): Promise<Variants | null> {
  const width = positiveInt(form.get("width"), 10_000);
  const height = positiveInt(form.get("height"), 10_000);
  const files = ["thumb", "card", "full"].map((k) => form.get(k));
  if (!width || !height || !files.every(hasFile)) return null;
  const folder = `gallery/${category}`;
  const uploaded: string[] = [];
  try {
    for (const file of files) uploaded.push(await putImage(file, folder));
  } catch (error) {
    await deleteMedia(uploaded);
    throw error;
  }
  const [thumb, card, full] = uploaded;
  return { thumb, card, full, width, height };
}

export async function addGalleryPhoto(form: FormData): Promise<ActionResult> {
  await requireAdminAction();
  const category = form.get("category");
  if (!isGallerySlug(category)) return { ok: false, error: MSG.invalid };
  try {
    const v = await uploadVariants(form, category);
    if (!v) return { ok: false, error: MSG.imageRequired };
    const { DB } = await getEnv();
    await DB.prepare(
      `INSERT INTO gallery_photos (category, thumb, src_set, card_src_set, full, width, height, position)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ${frontPosition})`,
    )
      .bind(category, v.thumb, `${v.thumb} 960w`, `${v.card} 960w`, v.full, v.width, v.height)
      .run();
    refreshGallery();
    return { ok: true, message: "Photo added." };
  } catch (err) {
    return failure(err);
  }
}

/** Moves a photo to another category and/or replaces its image. */
export async function updateGalleryPhoto(form: FormData): Promise<ActionResult> {
  await requireAdminAction();
  const id = positiveInt(form.get("id"));
  const category = form.get("category");
  if (!id || !isGallerySlug(category)) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const old = await DB.prepare("SELECT category, thumb, card_src_set, full FROM gallery_photos WHERE id = ?1")
      .bind(id)
      .first<{ category: string; thumb: string; card_src_set: string; full: string }>();
    if (!old) return { ok: false, error: MSG.notFound };

    const replacing = hasFile(form.get("full"));
    const v = replacing ? await uploadVariants(form, category) : null;
    if (replacing && !v) return { ok: false, error: MSG.imageRequired };

    const position = replacing || category !== old.category ? frontPosition : "position";
    if (v) {
      await DB.prepare(
        `UPDATE gallery_photos SET category = ?1, thumb = ?2, src_set = ?3, card_src_set = ?4, full = ?5,
         width = ?6, height = ?7, position = ${position} WHERE id = ?8`,
      )
        .bind(category, v.thumb, `${v.thumb} 960w`, `${v.card} 960w`, v.full, v.width, v.height, id)
        .run();
      await deleteMedia([old.thumb, old.card_src_set, old.full]);
    } else {
      await DB.prepare(`UPDATE gallery_photos SET category = ?1, position = ${position} WHERE id = ?2`)
        .bind(category, id)
        .run();
    }
    refreshGallery();
    return { ok: true, message: "Photo updated." };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteGalleryPhoto(id: number): Promise<ActionResult> {
  await requireAdminAction();
  const photoId = positiveInt(id);
  if (!photoId) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const row = await DB.prepare("DELETE FROM gallery_photos WHERE id = ?1 RETURNING thumb, card_src_set, full")
      .bind(photoId)
      .first<{ thumb: string; card_src_set: string; full: string }>();
    if (!row) return { ok: false, error: MSG.notFound };
    await deleteMedia([row.thumb, row.card_src_set, row.full]);
    refreshGallery();
    return { ok: true, message: "Photo deleted." };
  } catch (err) {
    return failure(err);
  }
}

// ---------------------------------------------------------------------------
// Ads (home-page hero banner)
// ---------------------------------------------------------------------------

export async function saveAd(form: FormData): Promise<ActionResult> {
  await requireAdminAction();

  const idRaw = form.get("id");
  const id = idRaw ? positiveInt(idRaw) : null;
  const title = line(form.get("title"), AL.titleMax);
  const alt = optionalLine(form.get("alt"), AL.altMax);
  const hrefRaw = form.get("href");
  const href = typeof hrefRaw === "string" ? hrefRaw.trim() : "";
  const slot = 1;
  const active = form.get("active") === "1";
  if ((idRaw && !id) || !title || alt === null || href.length > AL.hrefMax) {
    return { ok: false, error: MSG.invalid };
  }
  const link = safeHref(href);
  if (link === null) return { ok: false, error: MSG.invalid };

  const mediaFile = form.get("media");
  if (!id && !hasFile(mediaFile)) return { ok: false, error: MSG.mediaRequired };

  try {
    const { DB } = await getEnv();
    const existing = id
      ? await DB.prepare("SELECT media, media_type FROM ads WHERE slot = 1 AND id = ?1")
          .bind(id)
          .first<{ media: string; media_type: string }>()
      : null;
    if (id && !existing) return { ok: false, error: MSG.notFound };

    const uploaded = hasFile(mediaFile) ? await putMedia(mediaFile, "ads") : null;
    const media = uploaded?.url ?? existing!.media;
    const mediaType = uploaded?.kind ?? existing!.media_type;

    const write = id
      ? DB.prepare(`UPDATE ads SET title = ?, media = ?, media_type = ?, alt = ?, href = ?,
          active = ?, updated_at = unixepoch() WHERE slot = ? AND id = ?`)
          .bind(title, media, mediaType, alt, link, Number(active), slot, id)
      : DB.prepare(`INSERT INTO ads (title, media, media_type, alt, href, active, slot, position)
          VALUES (?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), -1) + 1 FROM ads))`)
          .bind(title, media, mediaType, alt, link, Number(active), slot);
    const statements = active
      ? [DB.prepare("UPDATE ads SET active = 0 WHERE active = 1 AND slot = ?").bind(slot), write]
      : [write];
    await DB.batch(statements);
    if (uploaded && existing && media !== existing.media) await deleteMedia([existing.media]);
    invalidateHomeContent();
    refresh();
    return { ok: true, message: id ? "Ad updated." : "Ad added." };
  } catch (err) {
    return failure(err, MSG.media);
  }
}

/** Slot 2 is retired. Existing files are retained but never published. */
export async function setAdActive(id: number, active: boolean): Promise<ActionResult> {
  await requireAdminAction();
  const adId = positiveInt(id);
  if (!adId || typeof active !== "boolean") return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const row = await DB.prepare("SELECT id FROM ads WHERE slot = 1 AND id = ?1").bind(adId).first<{ id: number }>();
    if (!row) return { ok: false, error: MSG.notFound };

    const statements = active
      ? [
          DB.prepare("UPDATE ads SET active = 0, updated_at = unixepoch() WHERE active = 1 AND slot = 1"),
          DB.prepare("UPDATE ads SET active = 1, updated_at = unixepoch() WHERE slot = 1 AND id = ?1").bind(adId),
        ]
      : [DB.prepare("UPDATE ads SET active = 0, updated_at = unixepoch() WHERE slot = 1 AND id = ?1").bind(adId)];
    await DB.batch(statements);
    invalidateHomeContent();
    refresh();
    return {
      ok: true,
      message: active ? "Ad activated. It now appears on the homepage." : "Ad deactivated.",
    };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteAd(id: number): Promise<ActionResult> {
  await requireAdminAction();
  const adId = positiveInt(id);
  if (!adId) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const row = await DB.prepare("DELETE FROM ads WHERE slot = 1 AND id = ?1 RETURNING media")
      .bind(adId)
      .first<{ media: string }>();
    if (!row) return { ok: false, error: MSG.notFound };
    await deleteMedia([row.media]);
    invalidateHomeContent();
    refresh();
    return { ok: true, message: "Ad deleted." };
  } catch (err) {
    return failure(err);
  }
}

// ---------------------------------------------------------------------------
// Testimonials (/suggestions)
// ---------------------------------------------------------------------------

export async function saveTestimonial(form: FormData): Promise<ActionResult> {
  await requireAdminAction();

  const idRaw = form.get("id");
  const id = idRaw ? positiveInt(idRaw) : null;
  const name = line(form.get("name"), TL.nameMax);
  const roleRaw = form.get("role");
  const role = typeof roleRaw === "string" && roleRaw.trim() === "" ? "" : line(roleRaw, TL.roleMax);
  const quote = text(form.get("quote"), TL.quoteMax);
  if ((idRaw && !id) || !name || role === null || !quote) return { ok: false, error: MSG.invalid };

  const imageFile = form.get("image");
  if (!id && !hasFile(imageFile)) return { ok: false, error: MSG.imageRequired };

  try {
    const { DB } = await getEnv();
    const existing = id
      ? await DB.prepare("SELECT image FROM testimonials WHERE id = ?1").bind(id).first<{ image: string }>()
      : null;
    if (id && !existing) return { ok: false, error: MSG.notFound };

    const image = hasFile(imageFile) ? await putImage(imageFile, "testimonials") : existing!.image;

    if (id) {
      await DB.prepare(
        "UPDATE testimonials SET name = ?1, role = ?2, quote = ?3, image = ?4, updated_at = unixepoch() WHERE id = ?5",
      )
        .bind(name, role, quote, image, id)
        .run();
      if (image !== existing!.image) await deleteMedia([existing!.image]);
    } else {
      await DB.prepare(
        `INSERT INTO testimonials (name, role, quote, image, position)
         VALUES (?1, ?2, ?3, ?4, (SELECT COALESCE(MAX(position), -1) + 1 FROM testimonials))`,
      )
        .bind(name, role, quote, image)
        .run();
    }
    refresh();
    return { ok: true, message: id ? "Testimonial updated." : "Testimonial added." };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteTestimonial(id: number): Promise<ActionResult> {
  await requireAdminAction();
  const testimonialId = positiveInt(id);
  if (!testimonialId) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const row = await DB.prepare("DELETE FROM testimonials WHERE id = ?1 RETURNING image")
      .bind(testimonialId)
      .first<{ image: string }>();
    if (!row) return { ok: false, error: MSG.notFound };
    await deleteMedia([row.image]);
    refresh();
    return { ok: true, message: "Testimonial deleted." };
  } catch (err) {
    return failure(err);
  }
}

export async function moveTestimonial(id: number, direction: "up" | "down"): Promise<ActionResult> {
  await requireAdminAction();
  const testimonialId = positiveInt(id);
  if (!testimonialId || (direction !== "up" && direction !== "down")) return { ok: false, error: MSG.invalid };
  try {
    await moveOrderedItem("testimonials", testimonialId, direction);
    refresh();
    return { ok: true, message: "Order updated." };
  } catch (err) {
    return failure(err);
  }
}
/** Append in upload order. Refresh once in the client after the whole batch. */
export async function addSlide(form: FormData): Promise<ActionResult> {
  await requireAdminAction();
  let image: string | undefined;
  try {
    const { DB } = await getEnv();
    image = await putImage(form.get("image"), "slides");
    await DB.prepare(
      "INSERT INTO hero_slides (image, position) SELECT ?, COALESCE(MAX(position), -1) + 1 FROM hero_slides",
    ).bind(image).run();
    return { ok: true, message: "Slide added." };
  } catch (err) {
    if (image) await deleteMedia([image]);
    return failure(err);
  }
}

export async function changeSlide(id: number, action: "up" | "down" | "delete" | "alt", text = ""): Promise<ActionResult> {
  await requireAdminAction();
  const slideId = positiveInt(id);
  if (!slideId) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    if (action === "delete") {
      const row = await DB.prepare("DELETE FROM hero_slides WHERE id = ? RETURNING image")
        .bind(slideId).first<{ image: string }>();
      if (!row) return { ok: false, error: MSG.notFound };
      await deleteMedia([row.image]);
    } else if (action === "alt") {
      const alt = optionalLine(text, AL.altMax);
      if (alt === null) return { ok: false, error: MSG.invalid };
      const result = await DB.prepare("UPDATE hero_slides SET alt = ? WHERE id = ?").bind(alt, slideId).run();
      if (!result.meta.changes) return { ok: false, error: MSG.notFound };
    } else if (action === "up" || action === "down") {
      await moveOrderedItem("hero_slides", slideId, action);
    } else {
      return { ok: false, error: MSG.invalid };
    }
    refresh();
    return { ok: true, message: action === "delete" ? "Slide deleted." : "Slideshow updated." };
  } catch (err) {
    return failure(err);
  }
}
