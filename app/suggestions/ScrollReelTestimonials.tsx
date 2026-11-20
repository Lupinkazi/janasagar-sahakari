"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------------
 * ScrollReelTestimonials
 *
 * Counter-rotating scroll reel + per-character text rise.
 * The middle column is a vertical list of portraits that translates
 * by one "pitch" per step; the outer columns move the opposite way.
 * Text rises in character by character; the old block exits as a
 * whole before the new characters rise in sequence.
 * ---------------------------------------------------------------- */

export interface ScrollReelTestimonial {
  quote: string;
  author: string;
  image: string;
  alt?: string;
}

export interface ScrollReelTestimonialsProps {
  testimonials: ScrollReelTestimonial[];
  /** Per-character stagger in ms (default 6) */
  charStaggerMs?: number;
  className?: string;
}

/* Pitch between portrait centres. */
const CELL = 121.33;
/* Vertical room around each portrait (keeps shadow uncropped) and the spacing between portraits.
   GAP must exceed PAD so neighbours stay outside the window. */
const PAD = 22;
const GAP = 56;
const STEP = CELL + GAP;

const EXIT_MS = 200;
const SLIDE_MS = 520;
const EASE_INOUT = "cubic-bezier(0.65,0,0.35,1)";

/* Devanagari needs a taller line box than Latin so matras are not clipped. */
const QUOTE_CLASSES =
  "m-0 text-lg font-semibold leading-[1.65] text-[var(--foreground)] sm:text-[21px]";
const AUTHOR_CLASSES =
  "m-0 text-sm font-medium leading-[1.5] text-[var(--ink-secondary)]";

const FEATURED_SHADOW =
  "0 1.008px 0.705px -0.563px rgba(0,0,0,0.18), 0 2.389px 1.672px -1.125px rgba(0,0,0,0.17), 0 4.357px 3.05px -1.688px rgba(0,0,0,0.17), 0 7.244px 5.07px -2.25px rgba(0,0,0,0.16), 0 11.698px 8.188px -2.813px rgba(0,0,0,0.15), 0 19.148px 13.404px -3.375px rgba(0,0,0,0.13), 0 32.972px 23.08px -3.938px rgba(0,0,0,0.09), 0 60px 42px -4.5px rgba(0,0,0,0.02), inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(0,0,0,0.6)";

const NAV_BUTTON =
  "grid h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 cursor-pointer place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-0 text-[var(--primary-strong)] transition-[opacity,transform,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:enabled:scale-[1.08] hover:enabled:bg-[var(--primary)] hover:enabled:text-[var(--on-primary)] active:enabled:scale-[0.94] disabled:cursor-default disabled:opacity-40";

/* Splits a word into visible letters (aksharas). Grapheme clusters keep
 * vowel signs with their consonant; joining across a halant keeps
 * conjuncts like "न्य" whole, so no letter breaks apart mid-animation. */
const segmenter =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter("ne", { granularity: "grapheme" })
    : null;

function splitLetters(word: string): string[] {
  const parts = segmenter
    ? Array.from(segmenter.segment(word), (s) => s.segment)
    : Array.from(word);
  const out: string[] = [];
  for (const part of parts) {
    const prev = out[out.length - 1];
    if (prev && /[\u094D\u200D]$/.test(prev)) out[out.length - 1] = prev + part;
    else if (prev && /^[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962\u0963]/.test(part))
      out[out.length - 1] = prev + part; // stray combining mark (no Segmenter)
    else out.push(part);
  }
  return out;
}

function letterCount(text: string) {
  return text.split(" ").reduce((n, w) => n + splitLetters(w).length + 1, 0);
}

const toNepaliDigits = (n: number) =>
  String(n).replace(/\d/g, (d) => String.fromCharCode(0x0966 + Number(d)));

function Featured({ src, alt }: { src: string; alt?: string }) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-xl bg-[var(--surface-tint)]"
      style={{ width: CELL, height: CELL, boxShadow: FEATURED_SHADOW }}
    >
      <Image
        src={src}
        alt={alt ?? ""}
        fill
        sizes="122px"
        // Uploaded portraits (/media) are already 480px webp files.
        unoptimized={src.startsWith("/media/")}
        className="object-cover object-[center_20%]"
      />
      {/* desaturate via saturation blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-white mix-blend-saturation"
      />
      {/* diagonal sheen in the site's teal/cyan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] blur-[6px] mix-blend-overlay"
        style={{
          background:
            "linear-gradient(220.99deg, rgba(8,127,139,0) 32%, rgb(8,127,139) 41%, rgb(17,168,181) 47%, rgba(221,244,245,0.6) 54%, rgba(221,244,245,0) 65%)",
        }}
      />
    </div>
  );
}

function Chars({
  text,
  startIndex,
  staggerMs,
}: {
  text: string;
  startIndex: number;
  staggerMs: number;
}) {
  let idx = startIndex;
  const words = text.split(" ");
  return (
    <>
      {words.map((word, wi) => {
        const wordSpan = (
          <span className="inline-block whitespace-nowrap">
            {splitLetters(word).map((ch, ci) => {
              const delay = idx * staggerMs;
              idx++;
              return (
                <span
                  key={ci}
                  className="scroll-reel-char"
                  style={{ animationDelay: `${delay}ms` }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        );
        if (wi < words.length - 1) idx++;
        return (
          <React.Fragment key={wi}>
            {wordSpan}
            {wi < words.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </>
  );
}

export function ScrollReelTestimonials({
  testimonials,
  charStaggerMs = 6,
  className,
}: ScrollReelTestimonialsProps) {
  /* Navigation and display state are separate so the exiting and
   * entering blocks never render together. */
  const [index, setIndex] = React.useState(0);
  const [displayIndex, setDisplayIndex] = React.useState(0);
  const [exiting, setExiting] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const animating = React.useRef(false);
  const timeouts = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  const count = testimonials.length;

  React.useEffect(() => {
    /* Enable column transitions after first paint so the reel starts
     * at its offset without sliding in. */
    let raf2 = 0;
    const raf = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setMounted(true));
    });
    const pending = timeouts.current;
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(raf2);
      pending.forEach(clearTimeout);
    };
  }, []);

  const paginate = React.useCallback(
    (dir: 1 | -1) => {
      if (animating.current) return;
      const next = index + dir;
      if (next < 0 || next >= count) return;
      animating.current = true;
      setIndex(next);
      setExiting(true);
      timeouts.current.push(
        setTimeout(() => {
          setDisplayIndex(next);
          setExiting(false);
        }, EXIT_MS),
        setTimeout(() => {
          animating.current = false;
        }, SLIDE_MS),
      );
    },
    [index, count],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      paginate(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      paginate(-1);
    }
  };

  const centerIdx = (count - 1) / 2;
  const middleY = (centerIdx - index) * STEP;

  const colStyle = (y: number): React.CSSProperties => ({
    transform: `translateY(${y}px)`,
    transition: mounted ? `transform ${SLIDE_MS}ms ${EASE_INOUT}` : "none",
  });

  const current = testimonials[displayIndex];
  if (!current) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="अभिव्यक्तिहरू"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn(
        "relative mx-auto flex w-full max-w-[1060px] flex-col items-stretch gap-2.5 overflow-hidden md:min-h-[340px] md:flex-row",
        className,
      )}
    >
      {/* Reel */}
      <div
        aria-hidden="true"
        className="relative w-full shrink-0 self-center overflow-hidden md:w-[220px]"
        style={{
          height: CELL + 2 * PAD,
          /* Soft vertical fade at the window edges. */
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 14px, black calc(100% - 14px), transparent 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0, black 14px, black calc(100% - 14px), transparent 100%)",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center gap-2">
          <div
            className="flex shrink-0 flex-col will-change-transform motion-reduce:[transition:none!important]"
            style={{ ...colStyle(middleY), gap: GAP }}
          >
            {testimonials.map((t, i) => (
              <Featured key={i} src={t.image} alt={t.alt} />
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch px-6 py-7 md:py-10 md:pr-10">
        <div className="flex flex-col gap-[9px]">
          <svg
            className="block h-12 w-12 text-[var(--primary)] opacity-30"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M4.58 17.32C3.55 16.23 3 15 3 13.01c0-3.5 2.46-6.64 6.03-8.19l.9 1.38c-3.34 1.8-4 4.15-4.25 5.62.54-.28 1.24-.38 1.93-.31 1.8.17 3.23 1.65 3.23 3.49a3.5 3.5 0 0 1-3.5 3.5c-1.07 0-2.1-.49-2.75-1.18zm10 0C13.55 16.23 13 15 13 13.01c0-3.5 2.46-6.64 6.03-8.19l.9 1.38c-3.34 1.8-4 4.15-4.25 5.62.54-.28 1.24-.38 1.93-.31 1.8.17 3.23 1.65 3.23 3.49a3.5 3.5 0 0 1-3.5 3.5c-1.07 0-2.1-.49-2.75-1.18z" />
          </svg>

          <div className="relative w-full max-w-[520px] overflow-hidden" aria-live="polite">
            {/* Invisible in-flow copy sizes the stage to the current quote. */}
            <div aria-hidden="true" className="invisible flex min-h-[150px] flex-col gap-[19px]">
              <p className={QUOTE_CLASSES}>{current.quote}</p>
              <p className={AUTHOR_CLASSES}>{current.author}</p>
            </div>

            <div
              key={displayIndex}
              className={cn(
                "absolute inset-x-0 top-0 flex flex-col gap-[19px] will-change-[transform,opacity]",
                exiting && "scroll-reel-exit",
              )}
            >
              <p className={QUOTE_CLASSES}>
                <Chars text={current.quote} startIndex={0} staggerMs={charStaggerMs} />
              </p>
              <p className={AUTHOR_CLASSES}>
                <Chars
                  text={current.author}
                  startIndex={letterCount(current.quote) + 6}
                  staggerMs={charStaggerMs}
                />
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center gap-2 md:mt-0">
          <button
            type="button"
            onClick={() => paginate(-1)}
            disabled={index === 0}
            aria-label="अघिल्लो अभिव्यक्ति"
            className={NAV_BUTTON}
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7.5 2.5 3.5 6l4 3.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            disabled={index === count - 1}
            aria-label="अर्को अभिव्यक्ति"
            className={NAV_BUTTON}
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m4.5 2.5 4 3.5-4 3.5" />
            </svg>
          </button>
          <span className="ml-2 text-sm tabular-nums text-[var(--ink-secondary)]" aria-hidden="true">
            {toNepaliDigits(index + 1)} / {toNepaliDigits(count)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ScrollReelTestimonials;
