import "server-only";
import { getEnv } from "./env";

export const MEDIA_PREFIX = "/media/";
const MAX_BYTES = 8 * 1024 * 1024;

const TYPES = {
  webp: "image/webp",
  jpg: "image/jpeg",
  png: "image/png",
} as const;

/** Identify the image from its first bytes; the browser-supplied type and name are not trusted. */
function sniff(head: Uint8Array): keyof typeof TYPES | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...head.subarray(from, to));
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return "jpg";
  if (head[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
  return null;
}

export class MediaError extends Error {}

/** Stores an uploaded image in R2 and returns its public /media/... URL. */
export async function putImage(value: FormDataEntryValue | null, folder: string) {
  if (!(value instanceof File) || value.size === 0) throw new MediaError("missing");
  if (value.size > MAX_BYTES) throw new MediaError("too-large");
  const bytes = new Uint8Array(await value.arrayBuffer());
  const ext = sniff(bytes.subarray(0, 12));
  if (!ext) throw new MediaError("not-image");

  const key = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { MEDIA } = await getEnv();
  await MEDIA.put(key, bytes, {
    httpMetadata: { contentType: TYPES[ext], cacheControl: "public, max-age=31536000, immutable" },
  });
  return MEDIA_PREFIX + key;
}

/** Deletes R2 objects for any /media/... URLs; other URLs (static files, Unsplash) are left alone. */
export async function deleteMedia(urls: (string | undefined)[]) {
  const keys = urls
    .filter((u): u is string => !!u && u.startsWith(MEDIA_PREFIX))
    .map((u) => u.slice(MEDIA_PREFIX.length).split(" ")[0]);
  if (!keys.length) return;
  const { MEDIA } = await getEnv();
  await MEDIA.delete([...new Set(keys)]);
}

export const MEDIA_KEY_PATTERN = /^(notices|testimonials|gallery\/(anniversary|agm|more))\/[0-9a-f-]{36}\.(webp|jpg|png)$/;
