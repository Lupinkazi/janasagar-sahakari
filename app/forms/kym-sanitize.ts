// Input hardening for the KYM form. Nothing is sent to a server and React escapes text on render,
// so this guards the DOCX output, downloaded file names and the uploaded photo. Normal Nepali and
// English text, digits and punctuation are never rejected, only invisible or control characters.

export const MAX_FIELD_LENGTH = 300;
export const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
export const PHOTO_MAX_EDGE = 600;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

// C0/C1 controls (the fields are single-line), bidi overrides/isolates, zero-width
// and BOM characters that can hide or reorder text, and lone surrogates.
const INVISIBLE =
  /[\u0000-\u001F\u007F-\u009F\u061C\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF\uFFF9-\uFFFB]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;

// U+200C / U+200D are kept: they are needed to shape some Devanagari conjuncts.
export function sanitizeText(input: string, max = MAX_FIELD_LENGTH): string {
  return input.normalize("NFC").replace(INVISIBLE, "").slice(0, max);
}

export function sanitizeValues(values: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(values)) {
    if (typeof value === "string") out[key] = sanitizeText(value);
  }
  return out;
}

export function safeFileNamePart(name: string): string {
  return sanitizeText(name, 60)
    .replace(/[\\/:*?"<>|.]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type PhotoResult = { ok: true; dataUrl: string } | { ok: false; message: string };

// Re-encodes the upload to a small JPEG on a canvas. Only decoded pixels survive, so metadata,
// SVG scripts or polyglot payloads in the original file never reach the page or the DOCX.
export async function preparePhoto(file: File): Promise<PhotoResult> {
  if (!PHOTO_TYPES.includes(file.type)) {
    return { ok: false, message: "कृपया JPG, PNG, WEBP वा GIF फोटो मात्र छान्नुहोस्।" };
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return { ok: false, message: "फोटो ८ MB भन्दा सानो हुनुपर्छ।" };
  }
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no canvas");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return { ok: true, dataUrl: canvas.toDataURL("image/jpeg", 0.88) };
  } catch {
    return { ok: false, message: "फोटो खोल्न सकिएन। अर्को फोटो प्रयास गर्नुहोस्।" };
  }
}
