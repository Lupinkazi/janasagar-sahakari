"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Vertical scroller for the homepage principles panel. The edge fades are pure CSS (a mask driven by
 * a scroll timeline, see `.hero-notices__list` in globals.css). This only fills in for
 * browsers without scroll-driven animations: it marks which edges have more content.
 */
export function NoticeScroller({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const scroller = ref.current;
    if (!scroller || CSS.supports("animation-timeline", "scroll()")) return;
    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(target === first ? "more-start" : "more-end", intersectionRatio < 1);
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" },
    );
    observer.observe(first);
    if (last !== first) observer.observe(last);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={ref} className="hero-notices__list" aria-label={label}>
      {children}
    </ol>
  );
}
