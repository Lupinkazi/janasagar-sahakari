// Field limits shared by the admin forms (browser hints) and the Server Actions (enforced).
export const NOTICE_LIMITS = {
  titleMax: 120,
  summaryMax: 400,
  bodyMax: 3000,
  detailsMaxLines: 12,
  detailLineMax: 300,
} as const;

export const TESTIMONIAL_LIMITS = {
  nameMax: 80,
  roleMax: 120,
  quoteMax: 600,
} as const;

export const AD_LIMITS = {
  titleMax: 80,
  altMax: 200,
  hrefMax: 500,
} as const;

/** Mirrors MAX_VIDEO_BYTES in lib/server/media.ts, shown in the admin form. */
export const AD_MEDIA_MAX_MB = 20;

export const toNepaliDigits = (n: number) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

// Sizes the browser resizes uploads to before sending them.
export const IMAGE_SIZES = {
  notice: { maxWidth: 1600, maxHeight: 1200 },
  testimonial: 480, // square portrait
  galleryFull: 1920,
  galleryCard: 1280,
  galleryThumb: { width: 960, height: 720 },
  ad: { maxWidth: 1920, maxHeight: 1920 },
} as const;
