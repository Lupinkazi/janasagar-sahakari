"use client";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ParallaxBackground } from "../ParallaxBackground";
import { CircularGallery } from "./CircularGallery";
import { EndlessGallery } from "./EndlessGallery";
import { GALLERY_CATEGORIES } from "@/lib/content/gallery-categories";
import type { GalleryPhotoRecord } from "@/lib/server/content";
import type { GalleryPhoto } from "./photos";

type Tab = { slug: string; label: string; photos: (GalleryPhoto & { category: string })[] };

const ALL = "all";

const toNepaliDigits = (n: number) =>
  String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

function buildTabs(records: GalleryPhotoRecord[]): Tab[] {
  const all = records.map((photo) => ({
    ...photo,
    category: GALLERY_CATEGORIES.find((c) => c.slug === photo.category)!.label,
  }));
  return [
    { slug: ALL, label: "सबै", photos: all },
    ...GALLERY_CATEGORIES.map(({ slug, label }) => ({
      slug, label, photos: all.filter((_, index) => records[index].category === slug),
    })),
  ];
}

export function GalleryView({ records, activeSlug }: { activeSlug: string; records: GalleryPhotoRecord[] }) {
  const tabs = useMemo(() => buildTabs(records), [records]);
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = tabs.find((t) => t.slug === activeSlug) ?? tabs[0];
  const photos = active.photos;

  const selectTab = (slug: string) => {
    setOpenIndex(null);
    router.push(slug === ALL ? "/gallery" : `/gallery?category=${slug}`, { scroll: false });
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    selectTab(tabs[next].slug);
    tabRefs.current[next]?.focus();
  };

  const total = photos.length;
  // GalleryView remounts when the page, filter or photo revision changes.
  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + total) % total));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) dialog.showModal();
    if (openIndex === null && dialog.open) dialog.close();
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (delta) setOpenIndex((i) => (i === null ? i : (i + delta + total) % total));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, total]);

  // Warm the cache for the neighbouring full-size photos so arrowing through is instant.
  useEffect(() => {
    if (openIndex === null || total < 2) return;
    for (const delta of [1, -1]) {
      const img = new Image();
      img.decoding = "async";
      img.src = photos[(openIndex + delta + total) % total].full;
    }
  }, [openIndex, photos, total]);

  const current = openIndex === null ? null : photos[openIndex];

  return (
    <section className="content-section gallery-section has-parallax" aria-label="फोटो ग्यालरी">
      {/* Same scroll-zoom background as the हाम्रो परिचय page. */}
      <ParallaxBackground src="/about_us_bg.webp" />
      <div className="content-section__inner">
        <div className="gallery-tabs" role="tablist" aria-label="ग्यालरी वर्ग">
          {tabs.map((tab, index) => {
            const selected = tab.slug === activeSlug;
            return (
              <button
                key={tab.slug}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`gallery-tab-${tab.slug}`}
                type="button"
                role="tab"
                className="gallery-tab"
                aria-selected={selected}
                aria-controls="gallery-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(tab.slug)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="gallery-panel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${active.slug}`}
          className="gallery-panel"
        >
          {photos.length === 0 ? (
            <p className="page-placeholder gallery-empty">यस वर्गमा हाल कुनै फोटो छैन।</p>
          ) : active.slug !== ALL ? (
            <CircularGallery
              key={active.slug}
              photos={photos}
              label={active.label}
              onOpen={setOpenIndex}
              paused={openIndex !== null}
            />
          ) : (
            <EndlessGallery
              photos={photos}
              onOpen={setOpenIndex}
              paused={openIndex !== null}
            />
          )}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label="फोटो"
        onClose={() => setOpenIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpenIndex(null);
        }}
      >
        {current && openIndex !== null && (
          <figure className="gallery-lightbox__figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.full}
              src={current.full}
              alt={`${current.category}: फोटो ${toNepaliDigits(openIndex + 1)}`}
              width={current.width}
              height={current.height}
            />
            <figcaption>
              <span>{current.category}</span>
              <span>
                {toNepaliDigits(openIndex + 1)} / {toNepaliDigits(photos.length)}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="gallery-lightbox__close" onClick={() => setOpenIndex(null)} aria-label="बन्द गर्नुहोस्">
          <X aria-hidden size={22} />
        </button>
        <button type="button" className="gallery-lightbox__nav gallery-lightbox__nav--prev" onClick={() => step(-1)} aria-label="अघिल्लो फोटो">
          <ChevronLeft aria-hidden size={28} />
        </button>
        <button type="button" className="gallery-lightbox__nav gallery-lightbox__nav--next" onClick={() => step(1)} aria-label="अर्को फोटो">
          <ChevronRight aria-hidden size={28} />
        </button>
      </dialog>
    </section>
  );
}
