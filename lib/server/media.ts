import "server-only";
import type { Blob as WorkerBlob } from "@cloudflare/workers-types";
import { getEnv } from "./env";

export const MEDIA_PREFIX = "/media/";
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 20 * 1024 * 1024;

export type MediaKind = "image" | "video";

type MediaType = { ext: string; contentType: string; kind: MediaKind };

/** MP4 brands that are safe to serve as `video/mp4` (QuickTime is included for Safari uploads). */
const MP4_BRANDS = new Set([
  "isom", "iso2", "iso3", "iso4", "iso5", "iso6", "iso8", "iso9",
  "mp41", "mp42", "mp71", "mmp4", "avc1", "M4V ", "dash", "msdh", "MSNV",
  "3gp4", "3gp5", "3gp6", "3g2a", "3g2b", "qt  ",
]);

/** Identify the file from its first bytes; the browser-supplied type and name are not trusted. */
function sniff(head: Uint8Array): MediaType | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...head.subarray(from, to));
  // Images
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { ext: "webp", contentType: "image/webp", kind: "image" };
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return { ext: "jpg", contentType: "image/jpeg", kind: "image" };
  if (head[0] === 0x89 && ascii(1, 4) === "PNG") return { ext: "png", contentType: "image/png", kind: "image" };
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return { ext: "gif", contentType: "image/gif", kind: "image" };
  // ISOBMFF containers: AVIF is an image, the rest are treated as MP4 video.
  if (ascii(4, 8) === "ftyp") {
    const brand = ascii(8, 12);
    if (brand === "avif" || brand === "avis") return { ext: "avif", contentType: "image/avif", kind: "image" };
    if (MP4_BRANDS.has(brand)) return { ext: "mp4", contentType: "video/mp4", kind: "video" };
  }
  // WebM / Matroska
  if (head[0] === 0x1a && head[1] === 0x45 && head[2] === 0xdf && head[3] === 0xa3) {
    return { ext: "webm", contentType: "video/webm", kind: "video" };
  }
  return null;
}

export class MediaError extends Error {}

/**
 * Stores an uploaded image or video in R2 and returns its public /media/... URL.
 * `accept` narrows the allowed kind; ads accept both images and videos.
 */
async function store(value: FormDataEntryValue | null, folder: string, accept: MediaKind | "any") {
  if (!(value instanceof File) || value.size === 0) throw new MediaError("missing");
  if (value.size > MAX_VIDEO_BYTES) throw new MediaError("too-large");
  const media = sniff(new Uint8Array(await value.slice(0, 16).arrayBuffer()));
  if (!media || (accept !== "any" && media.kind !== accept)) throw new MediaError("not-media");
  const max = media.kind === "video" ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (value.size > max) throw new MediaError("too-large");

  const key = `${folder}/${crypto.randomUUID()}.${media.ext}`;
  const { MEDIA } = await getEnv();
  await MEDIA.put(key, value as unknown as WorkerBlob, {
    httpMetadata: { contentType: media.contentType, cacheControl: "public, max-age=31536000, immutable" },
  });
  return { url: MEDIA_PREFIX + key, kind: media.kind };
}

/** Stores an image in R2 and returns its public /media/... URL. */
export async function putImage(value: FormDataEntryValue | null, folder: string) {
  const media = await store(value, folder, "image");
  return media.url;
}

/** Stores an image or a video (used by the home-page ads) and reports which kind it was. */
export async function putMedia(value: FormDataEntryValue | null, folder: string) {
  return store(value, folder, "any");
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

export const MEDIA_KEY_PATTERN =
  /^(notices|testimonials|ads|slides|gallery\/(anniversary|agm|more))\/[0-9a-f-]{36}\.(webp|jpg|png|gif|avif|mp4|webm)$/;
