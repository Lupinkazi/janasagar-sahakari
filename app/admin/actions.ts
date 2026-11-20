"use server";

import { refresh } from "next/cache";
import { requireAdminAction } from "@/lib/server/auth";
import { isGallerySlug } from "@/lib/content/gallery-categories";
import { getEnv } from "@/lib/server/env";
import { deleteMedia, MediaError, putImage } from "@/lib/server/media";
import { NOTICE_LIMITS as L, TESTIMONIAL_LIMITS as TL } from "./limits";

export type ActionResult = { ok: true; message: string } | { ok: false; error: string };

const MSG = {
  invalid: "कृपया सबै अनिवार्य क्षेत्र सही रूपमा भर्नुहोस्।",
  image: "फोटो अपलोड गर्न सकिएन। JPG, PNG वा WebP फोटो (८ MB भन्दा सानो) छान्नुहोस्।",
  imageRequired: "कृपया फोटो छान्नुहोस्।",
  notFound: "यो सामग्री फेला परेन। पृष्ठ रिफ्रेस गर्नुहोस्।",
  failed: "परिवर्तन सुरक्षित गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
};

/** Trimmed single-line text with control characters removed. */
const line = (v: FormDataEntryValue | null, max: number) => {
  if (typeof v !== "string") return null;
  const s = v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
  return s.length > 0 && s.length <= max ? s : null;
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

function failure(err: unknown): ActionResult {
  if (err instanceof MediaError) return { ok: false, error: MSG.image };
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
    refresh();
    return { ok: true, message: id ? "सूचना अद्यावधिक गरियो।" : "नयाँ सूचना थपियो।" };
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
    refresh();
    return { ok: true, message: "सूचना हटाइयो।" };
  } catch (err) {
    return failure(err);
  }
}

/** Swaps a notice with its neighbour, which changes the carousel order. */
export async function moveNotice(id: number, direction: "up" | "down"): Promise<ActionResult> {
  await requireAdminAction();
  const noticeId = positiveInt(id);
  if (!noticeId || (direction !== "up" && direction !== "down")) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const { results } = await DB.prepare("SELECT id FROM notices ORDER BY position, id").all<{ id: number }>();
    const ids = results.map((r) => r.id);
    const from = ids.indexOf(noticeId);
    const to = direction === "up" ? from - 1 : from + 1;
    if (from < 0 || to < 0 || to >= ids.length) return { ok: true, message: "" };
    [ids[from], ids[to]] = [ids[to], ids[from]];
    const stmt = DB.prepare("UPDATE notices SET position = ?1 WHERE id = ?2");
    await DB.batch(ids.map((nid, i) => stmt.bind(i, nid)));
    refresh();
    return { ok: true, message: "क्रम परिवर्तन गरियो।" };
  } catch (err) {
    return failure(err);
  }
}

// ---------------------------------------------------------------------------
// Gallery photos
// ---------------------------------------------------------------------------

type Variants = { thumb: string; card: string; full: string; width: number; height: number };

/** Uploads the three sizes the browser prepared (see image-tools.ts). */
async function uploadVariants(form: FormData, category: string): Promise<Variants | null> {
  const width = positiveInt(form.get("width"), 10_000);
  const height = positiveInt(form.get("height"), 10_000);
  const files = ["thumb", "card", "full"].map((k) => form.get(k));
  if (!width || !height || !files.every(hasFile)) return null;
  const folder = `gallery/${category}`;
  const [thumb, card, full] = await Promise.all(files.map((f) => putImage(f, folder)));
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
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, (SELECT COALESCE(MAX(position), -1) + 1 FROM gallery_photos WHERE category = ?1))`,
    )
      .bind(category, v.thumb, `${v.thumb} 960w`, `${v.card} 960w`, v.full, v.width, v.height)
      .run();
    refresh();
    return { ok: true, message: "फोटो थपियो।" };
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

    const moved = category !== old.category;
    const position = moved
      ? "(SELECT COALESCE(MAX(position), -1) + 1 FROM gallery_photos WHERE category = ?1)"
      : "position";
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
    refresh();
    return { ok: true, message: "फोटो अद्यावधिक गरियो।" };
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
    refresh();
    return { ok: true, message: "फोटो हटाइयो।" };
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
    return { ok: true, message: id ? "अभिव्यक्ति अद्यावधिक गरियो।" : "नयाँ अभिव्यक्ति थपियो।" };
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
    return { ok: true, message: "अभिव्यक्ति हटाइयो।" };
  } catch (err) {
    return failure(err);
  }
}

export async function moveTestimonial(id: number, direction: "up" | "down"): Promise<ActionResult> {
  await requireAdminAction();
  const testimonialId = positiveInt(id);
  if (!testimonialId || (direction !== "up" && direction !== "down")) return { ok: false, error: MSG.invalid };
  try {
    const { DB } = await getEnv();
    const { results } = await DB.prepare("SELECT id FROM testimonials ORDER BY position, id").all<{ id: number }>();
    const ids = results.map((r) => r.id);
    const from = ids.indexOf(testimonialId);
    const to = direction === "up" ? from - 1 : from + 1;
    if (from < 0 || to < 0 || to >= ids.length) return { ok: true, message: "" };
    [ids[from], ids[to]] = [ids[to], ids[from]];
    const stmt = DB.prepare("UPDATE testimonials SET position = ?1 WHERE id = ?2");
    await DB.batch(ids.map((tid, i) => stmt.bind(i, tid)));
    refresh();
    return { ok: true, message: "क्रम परिवर्तन गरियो।" };
  } catch (err) {
    return failure(err);
  }
}