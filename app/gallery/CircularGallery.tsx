"use client";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "./photos";

type Photo = GalleryPhoto & { category: string };

type Props = {
  photos: Photo[];
  label: string;
  onOpen: (index: number) => void;
  /** Pauses autoplay, e.g. while the lightbox is open. */
  paused?: boolean;
  autoPlayInterval?: number;
};

// Cards within ±HALF of the active one are visible; the ring at HALF + 1 is
// rendered transparent so cards slide in/out instead of popping.
const HALF = 2;
const RING = HALF + 1;
const MAX_DOTS = 12;
const SWIPE_PX = 40;
const EASE = [0.22, 1, 0.36, 1] as const;

const toNepaliDigits = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

/** Shortest signed distance from `active` to `index` on a ring of `total`. */
function ringOffset(index: number, active: number, total: number) {
  let offset = (index - active) % total;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** The category's typical photo shape (median width/height), so most photos fill their card uncropped. */
function typicalRatio(photos: Photo[]) {
  const ratios = photos.map((p) => p.width / p.height).sort((a, b) => a - b);
  return ratios.length ? ratios[Math.floor(ratios.length / 2)] : 4 / 3;
}

// Photos whose shape differs from the card by more than this are letterboxed instead of cropped.
const MAX_CROP_RATIO = 1.2;

function layoutFor(width: number, viewportH: number, ratio: number) {
  const small = width < 480;
  let cardW: number;
  let cardH: number;
  if (ratio >= 1) {
    // Landscape: width-driven, up to 480px on desktop.
    // On small screens, cap at 55% so side cards remain visible.
    cardW = clamp(width * (small ? 0.5 : width < 640 ? 0.55 : 0.4), small ? 140 : 180, 480);
    cardH = cardW / ratio;
  } else {
    // Portrait: height-driven, kept within ~58% of the viewport so the whole card fits on screen.
    // On small screens, reduce the card height to avoid dominating the viewport.
    cardH = clamp(Math.min(width * (small ? 0.38 : 0.5), viewportH * (small ? 0.45 : 0.58)), small ? 160 : 240, 460);
    cardW = Math.min(cardH * ratio, width * (small ? 0.5 : 0.6));
    cardH = cardW / ratio;
  }
  const radiusX = width * (small ? 0.32 : 0.38);
  // Leave room below the active card for the counter.
  const radiusY = cardH / 2 + (small ? 60 : 84);
  const originY = radiusY + cardH / 2 + 16;
  // Lowest point of the outer visible cards (offset ±HALF, scaled to 0.8), or the counter.
  const sideBottom = -Math.cos((HALF / (HALF * 2 + 1)) * Math.PI) * radiusY + (cardH * 0.8) / 2;
  const height = originY + Math.max(90, sideBottom) + 24;
  return { cardW, cardH, radiusX, radiusY, originY, height };
}

export function CircularGallery({ photos, label, onOpen, paused = false, autoPlayInterval = 4000 }: Props) {
  const total = photos.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [width, setWidth] = useState(720);
  const [viewportH, setViewportH] = useState(800);
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const suppressClick = useRef(false);

  // Paging through the gallery changes the photo set without unmounting this
  // carousel, so keep the active card inside the photos that are actually here.
  useEffect(() => {
    if (active >= total) setActive(0);
  }, [active, total]);

  const goTo = useCallback((i: number) => setActive(((i % total) + total) % total), [total]);
  const next = useCallback(() => setActive((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total]);

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    const onResize = () => setViewportH(window.innerHeight);
    onResize();
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // The play/pause button is the only user control over autoplay (pausing on hover or
  // focus made the button look broken, because clicking it always hovers and focuses the carousel).
  const autoPlaying = playing && !reduceMotion && total > 1;
  useEffect(() => {
    if (!autoPlaying || paused) return;
    // Re-armed on every index change, so manual navigation restarts the timer.
    const id = window.setTimeout(next, autoPlayInterval);
    return () => window.clearTimeout(id);
  }, [autoPlaying, paused, active, next, autoPlayInterval]);

  const togglePlaying = () => {
    // Advance straight away on resume so the click has a visible effect.
    if (!playing) next();
    setPlaying(!playing);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
    else return;
    e.preventDefault();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.isPrimary) swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) < SWIPE_PX) return;
    suppressClick.current = true;
    if (dx < 0) next();
    else prev();
  };
  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  const ratio = useMemo(() => typicalRatio(photos), [photos]);
  const { cardW, cardH, radiusX, radiusY, originY, height } = layoutFor(width, viewportH, ratio);
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE };

  return (
    <div
      className="circular-gallery"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        ref={trackRef}
        className="circular-gallery__track"
        style={{ height }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
        onClickCapture={onClickCapture}
      >
        <AnimatePresence initial={false}>
          {photos.map((photo, i) => {
            const offset = ringOffset(i, active, total);
            const distance = Math.abs(offset);
            if (distance > RING) return null;
            const isActive = offset === 0;
            const angle = (offset / (HALF * 2 + 1)) * Math.PI;
            const target = {
              x: Math.sin(angle) * radiusX - cardW / 2,
              y: -Math.cos(angle) * radiusY - cardH / 2,
              scale: 1 - (distance / RING) * 0.3,
              opacity: distance === RING ? 0 : 1 - (distance / RING) * 0.6,
            };
            return (
              <motion.button
                key={photo.thumb}
                type="button"
                className={cn("circular-gallery__card", isActive && "is-active")}
                style={{ width: cardW, height: cardH, top: originY, zIndex: RING + 1 - distance }}
                initial={{ ...target, opacity: 0 }}
                animate={target}
                exit={{ opacity: 0, transition }}
                transition={transition}
                tabIndex={isActive ? 0 : -1}
                aria-hidden={distance === RING || undefined}
                aria-label={
                  isActive
                    ? `${photo.category}: फोटो ${toNepaliDigits(i + 1)} ठूलो गरी हेर्नुहोस्`
                    : `फोटो ${toNepaliDigits(i + 1)} देखाउनुहोस्`
                }
                onClick={() => (isActive ? onOpen(i) : goTo(i))}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.cardSrcSet.split(" ")[0]}
                  srcSet={photo.cardSrcSet}
                  sizes={`${Math.round(cardW)}px`}
                  className={
                    Math.abs(Math.log(photo.width / photo.height / ratio)) > Math.log(MAX_CROP_RATIO)
                      ? "is-contained"
                      : undefined
                  }
                  alt=""
                  draggable={false}
                  decoding="async"
                />
              </motion.button>
            );
          })}
        </AnimatePresence>

        <div className="circular-gallery__counter" style={{ top: originY }} aria-live={autoPlaying ? "off" : "polite"}>
          <motion.span
            key={active}
            className="circular-gallery__count"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {toNepaliDigits(String(active + 1).padStart(2, "0"))}
          </motion.span>
          <span className="circular-gallery__total">
            {toNepaliDigits(String(total).padStart(2, "0"))} मध्ये
          </span>
        </div>
      </div>

      <div className="circular-gallery__controls">
        <motion.button
          type="button"
          className="circular-gallery__btn"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={prev}
          aria-label="अघिल्लो फोटो"
        >
          <ChevronLeft aria-hidden size={20} />
        </motion.button>

        {total <= MAX_DOTS ? (
          <div className="circular-gallery__dots">
            {photos.map((photo, i) => (
              <button
                key={photo.thumb}
                type="button"
                className="circular-gallery__dot"
                aria-current={i === active || undefined}
                aria-label={`फोटो ${toNepaliDigits(i + 1)} मा जानुहोस्`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        ) : (
          <div className="circular-gallery__progress" aria-hidden>
            <span style={{ width: `${((active + 1) / total) * 100}%` }} />
          </div>
        )}

        <motion.button
          type="button"
          className="circular-gallery__btn"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={next}
          aria-label="अर्को फोटो"
        >
          <ChevronRight aria-hidden size={20} />
        </motion.button>

        {!reduceMotion && total > 1 && (
          <button
            type="button"
            className="circular-gallery__btn circular-gallery__btn--small"
            onClick={togglePlaying}
            aria-label={playing ? "स्वतः प्ले रोक्नुहोस्" : "स्वतः प्ले सुरु गर्नुहोस्"}
          >
            {playing ? <Pause aria-hidden size={14} /> : <Play aria-hidden size={14} />}
          </button>
        )}
      </div>
    </div>
  );
}
