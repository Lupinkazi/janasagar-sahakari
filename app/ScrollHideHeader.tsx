"use client";

import { useEffect } from "react";

/**
 * Fallback for browsers without CSS scroll-state queries (Firefox, Safari):
 * toggles `.is-hidden` on the header when scrolling down past its own height.
 */
export function ScrollHideHeader() {
  useEffect(() => {
    if (CSS.supports("container-type", "scroll-state")) return;
    const bar = document.querySelector<HTMLElement>(".site-header");
    if (!bar) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, max));
      if (y === lastY) return;
      bar.classList.toggle("is-hidden", y > lastY && y > bar.offsetHeight);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
