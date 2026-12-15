"use client";
import { gsap } from "gsap";
import { Images } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { GalleryPhoto } from "./photos";

type Photo = GalleryPhoto & { category: string };

type Props = {
  photos: Photo[];
  onOpen: (index: number) => void;
  /** Stops the corridor, e.g. while the lightbox is open. */
  paused?: boolean;
};

// Same depth range as the reference, with cards passing a little faster (12 cards over 12s), but the
// cards are a fixed pool of slots: each time a slot flies past the camera it comes
// back at the far end carrying the next photo, so every photo in every category is
// shown in turn without putting all of them in the 3D scene at once.
const MAX_SLOTS = 12;
const SECONDS_PER_CARD = 12 / 12;
const Z_FAR = -2400;
const Z_NEAR = 780;
const RANGE = Z_NEAR - Z_FAR;
const FADE_IN = 0.08;
const FADE_OUT = 0.05;
// Hovering the corridor slows it so a card is easy to click.
const HOVER_SPEED = 0.3;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function opacityFor(progress: number) {
  if (progress < FADE_IN) return progress / FADE_IN;
  if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT);
  return 1;
}

type Layout = { planeW: number; offsetX: number; angle: number };

function layoutFor(width: number, height: number): Layout {
  const mobile = width < 768;
  const small = width < 480;
  // Portrait cards are planeW × 4/3 tall; keep them well inside the stage height.
  // On small mobile screens, reduce card width significantly so both corridors fit without clipping.
  const planeW = small
    ? clamp(width * 0.28, 90, 150)
    : mobile
      ? clamp(width * 0.32, 110, 190)
      : Math.min(width * 0.28, 470, height * 0.48);
  // Tighten the horizontal offset on small screens so cards stay on-screen.
  const offsetX = small ? width * 0.22 : mobile ? width * 0.25 : width * 0.33;
  return { planeW, offsetX, angle: mobile ? 16 : 24 };
}

/** Card size that shows the photo uncropped: portraits share one height, landscapes one width. */
function boxFor(photo: Photo, planeW: number) {
  const ratio = photo.width / photo.height;
  if (ratio < 1) {
    const h = planeW * (4 / 3);
    return { w: h * ratio, h };
  }
  const w = planeW * 1.3;
  return { w, h: w / ratio };
}

export function EndlessGallery({ photos, onOpen, paused = false }: Props) {
  const total = photos.length;
  const slots = Math.min(MAX_SLOTS, total);
  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  // How many times each slot has wrapped; decides which photo it carries.
  const [cycles, setCycles] = useState<number[]>(() => Array(slots).fill(0));

  const pausedRef = useRef(paused);
  const hoverRef = useRef(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Paging through the gallery does not unmount this component, so `photos` (and
  // therefore `slots`) can shrink between renders. Rebuild a slot-sized cycle list
  // on every render: a stale or holey array would index past the photos and crash.
  const slotCycles = useMemo(() => {
    const next: number[] = [];
    for (let slot = 0; slot < slots; slot++) {
      const cycle = cycles[slot];
      next.push(Number.isFinite(cycle) ? cycle : 0);
    }
    return next;
  }, [cycles, slots]);

  const photoIndex = (slot: number, cycle: number) => {
    if (total <= 0) return 0;
    const wraps = Number.isFinite(cycle) ? cycle : 0;
    return (((slot + wraps * slots) % total) + total) % total;
  };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new ResizeObserver(([entry]) =>
      setLayout(layoutFor(entry.contentRect.width, entry.contentRect.height)),
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Side position and tilt; depth is driven by the ticker below.
  useLayoutEffect(() => {
    const world = worldRef.current;
    if (!world || !layout) return;
    world.querySelectorAll<HTMLElement>(".endless-gallery__plane").forEach((plane, i) => {
      const isLeft = i % 2 === 0;
      gsap.set(plane, {
        xPercent: -50,
        yPercent: -50,
        x: isLeft ? -layout.offsetX : layout.offsetX,
        rotationY: isLeft ? layout.angle : -layout.angle,
        force3D: true,
      });
    });
  }, [layout, slots]);

  const ready = layout !== null;
  useEffect(() => {
    const world = worldRef.current;
    const root = rootRef.current;
    if (!world || !root || !ready || slots === 0) return;
    // Only the slots that exist right now: the DOM can still hold planes from a
    // page with more photos, and driving those would write past `wraps`.
    const planes = Array.from(world.querySelectorAll<HTMLElement>(".endless-gallery__plane")).slice(0, slots);
    const duration = slots * SECONDS_PER_CARD;
    const wraps = Array(slots).fill(0);
    let elapsed = 0;
    let speed = reduceMotion ? 0 : 1;
    let visible = true;

    const preload = (slot: number, cycle: number) => {
      const photo = photos[photoIndex(slot, cycle)];
      if (!photo) return;
      const img = new Image();
      img.decoding = "async";
      img.sizes = `${Math.round((layout?.planeW ?? 240) * 1.6)}px`;
      img.srcset = photo.cardSrcSet;
    };

    const render = () => {
      const base = elapsed / duration;
      let wrapped = false;
      planes.forEach((plane, i) => {
        // Slot 0 starts nearest the camera so photos pass in their gallery order.
        const value = base + (slots - 1 - i + 0.5) / slots;
        const cycle = Math.floor(value);
        const progress = value - cycle;
        if (cycle !== wraps[i]) {
          wraps[i] = cycle;
          wrapped = true;
          preload(i, cycle + 1);
        }
        gsap.set(plane, { z: Z_FAR + progress * RANGE });
        plane.style.opacity = String(opacityFor(progress));
        plane.style.zIndex = String(Math.round(progress * 1000));
      });
      if (wrapped) setCycles([...wraps]);
    };

    const tick = (_time: number, deltaMs: number) => {
      if (!visible) return;
      const target = pausedRef.current ? 0 : hoverRef.current ? HOVER_SPEED : 1;
      const dt = Math.min(deltaMs, 100) / 1000;
      // Ease the speed so pausing and hovering glide instead of stopping dead.
      speed += (target - speed) * Math.min(1, dt * 3);
      if (Math.abs(speed) < 0.001 && target === 0) return;
      elapsed += dt * speed;
      render();
    };

    planes.forEach((_, i) => preload(i, 1));
    render();
    if (reduceMotion) return;

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(root);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
    };
    // Layout size only affects preload hints; restarting the loop on resize would jump the cards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, reduceMotion, slots, photos]);

  return (
    <div
      ref={rootRef}
      className="endless-gallery"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hoverRef.current = true;
      }}
      onPointerLeave={() => (hoverRef.current = false)}
    >
      <div className="endless-gallery__scene">
        {/* Mouse users can click any passing card; keyboard users open the lightbox via the button below. */}
        <div className="endless-gallery__world" ref={worldRef} aria-hidden="true">
          {layout &&
            slotCycles.map((cycle, slot) => {
              const index = photoIndex(slot, cycle);
              const photo = photos[index];
              if (!photo) return null;
              const { w, h } = boxFor(photo, layout.planeW);
              return (
                <button
                  key={slot}
                  type="button"
                  tabIndex={-1}
                  className="endless-gallery__plane"
                  style={{ width: w, height: h }}
                  onClick={() => onOpen(index)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.cardSrcSet.split(" ")[0]}
                    srcSet={photo.cardSrcSet}
                    sizes={`${Math.round(layout.planeW * 1.6)}px`}
                    alt=""
                    draggable={false}
                    decoding="async"
                  />
                  <span className="endless-gallery__caption">{photo.category}</span>
                </button>
              );
            })}
        </div>
      </div>

      <div className="endless-gallery__mist" aria-hidden="true" />

      <div className="endless-gallery__title">
        <h2>हाम्रा सम्झनाहरू</h2>
      </div>

      <div className="endless-gallery__footer">
        <button type="button" className="endless-gallery__open" onClick={() => onOpen(0)}>
          <Images aria-hidden size={18} />
          सबै फोटो हेर्नुहोस्
        </button>
      </div>
    </div>
  );
}
