// Browser-side image preparation for admin uploads: photos are resized (and the
// EXIF orientation applied) before upload, so the Worker only stores small files
// and never has to decode images itself.
import { IMAGE_SIZES } from "./limits";

async function encode(canvas: HTMLCanvasElement, quality = 0.82): Promise<Blob> {
  const toBlob = (type: string) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
  // Browsers that can't encode WebP return PNG instead; JPEG is smaller then.
  const webp = await toBlob("image/webp");
  if (webp?.type === "image/webp") return webp;
  const jpeg = await toBlob("image/jpeg");
  if (!jpeg) throw new Error("encode failed");
  return jpeg;
}

function draw(
  bitmap: ImageBitmap,
  width: number,
  height: number,
  src = { x: 0, y: 0, w: bitmap.width, h: bitmap.height },
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, src.x, src.y, src.w, src.h, 0, 0, width, height);
  return canvas;
}

/** Scales down (never up) to fit inside maxW × maxH. */
function fit(bitmap: ImageBitmap, maxW: number, maxH: number) {
  const scale = Math.min(1, maxW / bitmap.width, maxH / bitmap.height);
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  return { canvas: draw(bitmap, width, height), width, height };
}

/** Centre crop to exactly width × height. */
function cover(bitmap: ImageBitmap, width: number, height: number) {
  const ratio = width / height;
  const w = Math.min(bitmap.width, bitmap.height * ratio);
  const h = w / ratio;
  return draw(bitmap, width, height, { x: (bitmap.width - w) / 2, y: (bitmap.height - h) / 2, w, h });
}

const asFile = (blob: Blob, name: string) =>
  new File([blob], `${name}.${blob.type === "image/webp" ? "webp" : "jpg"}`, { type: blob.type });

const load = (file: File) => createImageBitmap(file, { imageOrientation: "from-image" });

export async function prepareSlideImage(file: File) {
  const bitmap = await load(file);
  try {
    const { maxWidth, maxHeight } = IMAGE_SIZES.ad;
    return asFile(await encode(fit(bitmap, maxWidth, maxHeight).canvas), "slide");
  } finally {
    bitmap.close();
  }
}

export async function prepareNoticeImage(file: File) {
  const bitmap = await load(file);
  try {
    const { maxWidth, maxHeight } = IMAGE_SIZES.notice;
    return asFile(await encode(fit(bitmap, maxWidth, maxHeight).canvas), "notice");
  } finally {
    bitmap.close();
  }
}

/** The three sizes the public gallery uses: 4:3 thumbnail, uncropped card copy and full-size lightbox copy. */
export async function prepareGalleryImage(file: File) {
  const bitmap = await load(file);
  try {
    const { galleryFull, galleryCard, galleryThumb } = IMAGE_SIZES;
    const full = fit(bitmap, galleryFull, galleryFull);
    const fullBlob = await encode(full.canvas);
    const cardBlob = await encode(fit(bitmap, galleryCard, galleryCard).canvas);
    const thumbBlob = await encode(cover(bitmap, galleryThumb.width, galleryThumb.height));
    return {
      full: asFile(fullBlob, "full"),
      card: asFile(cardBlob, "card"),
      thumb: asFile(thumbBlob, "thumb"),
      width: full.width,
      height: full.height,
    };
  } finally {
    bitmap.close();
  }
}

/** Square portrait for the testimonials reel (shown at about 122px, so 480px covers high-DPI screens). */
export async function prepareTestimonialImage(file: File) {
  const bitmap = await load(file);
  try {
    const size = IMAGE_SIZES.testimonial;
    return asFile(await encode(cover(bitmap, size, size)), "portrait");
  } finally {
    bitmap.close();
  }
}

/**
 * Home-page ad creative. Static images are scaled down so they stay light; GIFs keep
 * their animation and videos are uploaded untouched (the Worker stores them as-is).
 */
export async function prepareAdMedia(file: File) {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  let bitmap: ImageBitmap | null = null;
  try {
    bitmap = await load(file);
    const { maxWidth, maxHeight } = IMAGE_SIZES.ad;
    if (bitmap.width <= maxWidth && bitmap.height <= maxHeight && file.size <= 2 * 1024 * 1024) return file;
    const fitted = fit(bitmap, maxWidth, maxHeight);
    return asFile(await encode(fitted.canvas), "ad");
  } catch {
    // An image the browser can't decode here is still sent, and the Worker checks its real type.
    return file;
  } finally {
    bitmap?.close();
  }
}