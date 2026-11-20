/** Gallery filters, in tab order (after "सबै"). Slugs match the gallery_photos CHECK constraint. */
export const GALLERY_CATEGORIES = [
  { slug: "anniversary", label: "वार्षिकोत्सव कार्यक्रम" },
  { slug: "agm", label: "वार्षिक साधारण सभा" },
  { slug: "more", label: "थप फोटो" },
] as const;

export type GallerySlug = (typeof GALLERY_CATEGORIES)[number]["slug"];

export const isGallerySlug = (v: unknown): v is GallerySlug =>
  GALLERY_CATEGORIES.some((c) => c.slug === v);
