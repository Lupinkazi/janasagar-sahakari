"use client";

import { useEffect, useState } from "react";
import type { SlidePage } from "@/lib/server/slides";

export function HeroSlideshow({ initial }: { initial: SlidePage }) {
  const [page, setPage] = useState(initial);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const multiple = initial.items.length > 1;

  useEffect(() => {
    const syncVisibility = () => setVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!multiple || !visible) return;
    const controller = new AbortController();
    const { signal } = controller;
    const nextIndex = (index + 1) % page.items.length;
    // Only keep one page of metadata ahead at a boundary, and preload one image.
    async function prepare() {
      let nextPage = page;
      if (nextIndex === 0) {
        nextPage = initial;
        if (page.next !== null) {
          try {
            const response = await fetch("/hero-slides?offset=" + page.next, { signal });
            const data: SlidePage | null = response.ok ? await response.json() : null;
            if (data?.items.length) nextPage = data;
          } catch {
            // A failed continuation should not stop the loop.
          }
        }
      }
      if (signal.aborted) return;
      const image = new Image();
      image.src = nextPage.items[nextIndex].image;
      await image.decode().catch(() => undefined);
      return nextPage;
    }
    const ready = prepare();
    const timer = window.setTimeout(async () => {
      const nextPage = await ready;
      if (!signal.aborted && nextPage) {
        setPage(nextPage);
        setIndex(nextIndex);
      }
    }, 3000);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [index, initial, multiple, page, visible]);

  const slide = page.items[index];
  return (
    <section className="hero-ad hero-slideshow" aria-label="तस्बिर स्लाइड शो">
      <div className="hero-ad__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-ad__media" src={slide.image} alt={slide.alt} />
      </div>
    </section>
  );
}
