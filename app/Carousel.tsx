"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import type { CarouselItem } from "./carousel-data";

// Images uploaded from the admin panel are already resized webp files served
// from /media, so they skip the image optimiser.
const isUploaded = (src: string) => src.startsWith("/media/");

const AUTO_SWITCH_MS = 5000;
const VISIBLE_PREVIEWS = 3;
const NEPALI_DIGITS = "०१२३४५६७८९";
const toNepaliNumber = (n: number) =>
  String(n)
    .padStart(2, "0")
    .replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)]);

export function Carousel({
  items,
  variant = "horizontal",
  label = "समाचार तथा कार्यक्रम",
  autoPlay = true,
  initialId,
}: {
  /** Must contain at least one item. */
  items: CarouselItem[];
  /** "vertical" stacks the preview cards in a scrolling column with titles below the images. */
  variant?: "horizontal" | "vertical";
  label?: string;
  /** Set to false to stop the automatic card switching. */
  autoPlay?: boolean;
  /** Card to show first, and open its full information. */
  initialId?: number;
}) {
  const vertical = variant === "vertical";
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, items.findIndex((i) => i.id === initialId)));
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const paused = hovered || focusWithin;
  // True after the user presses the scrollbar, until the next card change.
  const userScrolledRef = useRef(false);
  const previewsRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ width: 100, left: 0 });
  const total = items.length;
  const active = items[activeIndex];
  // Notice whose full information is open. Changing card closes it.
  const [expandedId, setExpandedId] = useState<number | null>(initialId ?? null);
  const expanded = expandedId === active.id;

  const remainingRef = useRef(AUTO_SWITCH_MS);
  const startedAtRef = useRef(0);

  // A new card starts with a full countdown. Declared before the timer effect
  // so it runs first when the active card changes.
  useEffect(() => {
    remainingRef.current = AUTO_SWITCH_MS;
  }, [activeIndex]);

  useEffect(() => {
    // Pause while the main image is hovered or the carousel has keyboard focus.
    if (paused || !autoPlay) return;
    startedAtRef.current = Date.now();
    const timeout = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, remainingRef.current);
    return () => {
      clearTimeout(timeout);
      // Keep the time left so a pause resumes instead of restarting.
      remainingRef.current = Math.max(
        0,
        remainingRef.current - (Date.now() - startedAtRef.current)
      );
    };
  }, [activeIndex, paused, total, autoPlay]);

  const updateThumb = useCallback(() => {
    const strip = previewsRef.current;
    if (!strip || strip.scrollWidth === 0 || strip.scrollHeight === 0) return;
    setThumb(
      vertical
        ? {
            width: (strip.clientHeight / strip.scrollHeight) * 100,
            left: (strip.scrollTop / strip.scrollHeight) * 100,
          }
        : {
            width: (strip.clientWidth / strip.scrollWidth) * 100,
            left: (strip.scrollLeft / strip.scrollWidth) * 100,
          }
    );
  }, [vertical]);

  // Where the strip should start: the cards that come after the active one.
  const stripTarget = useCallback(
    (strip: HTMLDivElement) => {
      if (vertical) {
        // Bring the active card to the top of the column.
        const child = strip.children[activeIndex] as HTMLElement | undefined;
        return child ? child.offsetTop : 0;
      }
      return (
        (Math.min(activeIndex + 1, total - VISIBLE_PREVIEWS) *
          strip.clientWidth) /
        VISIBLE_PREVIEWS
      );
    },
    [activeIndex, total, vertical]
  );

  const positionStrip = useCallback(
    (behavior: ScrollBehavior) => {
      const strip = previewsRef.current;
      if (!strip) return;
      strip.scrollTo({
        [vertical ? "top" : "left"]: stripTarget(strip),
        behavior,
      });
    },
    [stripTarget, vertical]
  );

  // Latest target, read by the observer without re-creating it on card change
  // (re-creating it would cut the smooth scroll short).
  const stripTargetRef = useRef(stripTarget);
  useEffect(() => {
    stripTargetRef.current = stripTarget;
  }, [stripTarget]);

  // Re-measure whenever the strip or its cards change size, not only on
  // window resize, and correct the strip position if layout settled late.
  useEffect(() => {
    const strip = previewsRef.current;
    if (!strip) return;
    const observer = new ResizeObserver(() => {
      updateThumb();
      const target = stripTargetRef.current(strip);
      const current = vertical ? strip.scrollTop : strip.scrollLeft;
      if (!userScrolledRef.current && Math.abs(current - target) > 1) {
        strip.scrollTo({ [vertical ? "top" : "left"]: target, behavior: "auto" });
      }
    });
    // ResizeObserver also reports the initial size, which covers first load.
    observer.observe(strip);
    for (const child of Array.from(strip.children)) observer.observe(child);
    return () => observer.disconnect();
  }, [updateThumb, vertical]);

  // Move the strip so the pointer position on the bar is centred on the thumb.
  const scrollFromPointer = (clientX: number, clientY: number) => {
    const strip = previewsRef.current;
    const track = trackRef.current;
    if (!strip || !track) return;
    const rect = track.getBoundingClientRect();
    if (vertical) {
      const ratio = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);
      strip.scrollTop = ratio * strip.scrollHeight - strip.clientHeight / 2;
      return;
    }
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    strip.scrollLeft = ratio * strip.scrollWidth - strip.clientWidth / 2;
  };

  // Keep the preview strip showing the cards that come after the active one.
  // Users can still drag the scroll bar to look at the other cards.
  useEffect(() => {
    userScrolledRef.current = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    positionStrip(reduced ? "auto" : "smooth");
  }, [positionStrip]);

  const previews = (
    <div
      className={`carousel-previews-wrap${vertical ? " carousel-previews-wrap--vertical" : ""}`}
    >
      <div
        className={`carousel-previews${vertical ? " carousel-previews--vertical" : ""}`}
        ref={previewsRef}
        onScroll={updateThumb}
        role="group"
        aria-label="अर्का कार्डहरू"
      >
        {items.map((item, index) => (
          <div className="carousel-preview" key={item.id}>
            <button
              type="button"
              className={`carousel-preview__button ${
                index === activeIndex ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={item.title}
              aria-current={index === activeIndex}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes={vertical ? "(max-width: 1024px) 50vw, 420px" : "200px"}
                unoptimized={isUploaded(item.image)}
                style={{ objectFit: "cover" }}
              />
              {vertical && (
                <span className="carousel-preview__title" aria-hidden="true">
                  {item.title}
                </span>
              )}
            </button>
          </div>
        ))}
      </div>
      <div
        className="carousel-scrollbar"
        ref={trackRef}
        onPointerDown={(e) => {
          userScrolledRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          scrollFromPointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            scrollFromPointer(e.clientX, e.clientY);
          }
        }}
        aria-hidden="true"
      >
        <div
          className="carousel-scrollbar__thumb"
          style={
            vertical
              ? { height: `${thumb.width}%`, top: `${thumb.left}%` }
              : { width: `${thumb.width}%`, left: `${thumb.left}%` }
          }
        />
      </div>
    </div>
  );

  return (
    <section
      className={`carousel-section${vertical ? " carousel-section--vertical" : ""}`}
      aria-label={label}
    >
      {!vertical && (
        <div className="home-section__inner">
          <h2 className="eyebrow" style={{ color: "#000", fontSize: "clamp(1.625rem, 1.1rem + 1.6vw, 2.625rem)" }}>सूचनाहरू</h2>
        </div>
      )}
      <div
        className="carousel-container"
        onFocus={(e) => {
          // Only keyboard focus pauses; a mouse click on a thumbnail does not.
          if (e.target.matches(":focus-visible")) setFocusWithin(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
      >
        <div
          className="carousel-card__image"
          key={active.id}
          onMouseEnter={() => setHovered(true)}
          // The image remounts on each card change, so a cursor resting on it
          // may not fire mouseenter again. Moving the mouse re-marks it hovered.
          onMouseMove={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <Image
            src={active.image}
            alt={active.title}
            fill
            sizes={
              vertical
                ? "(max-width: 1024px) 100vw, 1100px"
                : "(max-width: 768px) 100vw, 600px"
            }
            priority={activeIndex === 0}
            unoptimized={isUploaded(active.image)}
            style={{ objectFit: "cover" }}
            loading={activeIndex === 0 ? "eager" : "lazy"}
            quality={85}
          />
        </div>
        {vertical ? (
          <article className="carousel-card__content notice-panel" aria-live="polite">
            <p className="notice-panel__meta">
              <span className="notice-panel__tag">{label}</span>
              <span className="notice-panel__pager">
                <button
                  type="button"
                  className="notice-panel__arrow"
                  onClick={() => setActiveIndex((activeIndex - 1 + total) % total)}
                  aria-label="अघिल्लो सूचना"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  className="notice-panel__arrow"
                  onClick={() => setActiveIndex((activeIndex + 1) % total)}
                  aria-label="अर्को सूचना"
                >
                  <span aria-hidden="true">→</span>
                </button>
                <span className="notice-panel__count">
                  {toNepaliNumber(activeIndex + 1)} / {toNepaliNumber(total)}
                </span>
              </span>
            </p>
            <h2 className="carousel-card__title">{active.title}</h2>
            <p className="carousel-card__description">{active.description}</p>
            {active.details && expanded && (
              <ul className="carousel-card__details" id={`notice-details-${active.id}`}>
                {active.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            {active.details && (
              <div className="notice-panel__footer">
                <button
                  className="btn btn--primary"
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`notice-details-${active.id}`}
                  onClick={() => setExpandedId(expanded ? null : active.id)}
                >
                  {expanded ? "कम हेर्नुहोस्" : "थप हेर्नुहोस्"}
                </button>
              </div>
            )}
          </article>        ) : (
          <div className="carousel-card__content">
            <h2 className="carousel-card__title">{active.title}</h2>
            <p className="carousel-card__description">{active.description}</p>
            <Link className="btn btn--primary" href={`/notices?item=${active.id}`}>
              थप हेर्नुहोस्
            </Link>
            {previews}
          </div>
        )}
        {vertical && previews}
      </div>
    </section>
  );
}

