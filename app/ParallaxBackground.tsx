"use client";

import { useEffect, useRef } from "react";

const MAX_ZOOM = 0.06; // 6% total zoom, keeps the image sharp

export function ParallaxBackground({ src }: { src: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = wrapRef.current?.parentElement;
    const img = imgRef.current;
    if (!section || !img) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const range = Math.max(1, rect.height - vh);
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      img.style.transform = `scale(${1 + MAX_ZOOM * progress})`;
    };

    const onScroll = () => {
      if (!reduceMotion && !frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="parallax-bg" ref={wrapRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="parallax-bg__img" ref={imgRef} src={src} />
    </div>
  );
}

