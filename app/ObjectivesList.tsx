"use client";

import { TextAnimation } from "./TextAnimation";
import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect } from "react";

// Deterministic Devanagari digits: `Intl` numeral systems differ between the
// Node server and the browser, which caused a hydration mismatch.
const toNepaliDigits = (n: number) =>
  String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

const reveal = {
  animateOnScroll: true,
  blockColor: "#27834F",
  className: "objectives-anim",
  duration: 0.7,
  stagger: 0.08,
  style: { alignItems: "flex-start", textAlign: "left", marginLeft: 0, maxWidth: "100%" },
} as const;

type PrinciplesProps = { items: readonly { id: string; detail: string }[] };

function PrincipleRows({ items, animate }: PrinciplesProps & { animate: "all" | string | null }) {
  return (
    <ol className="principles-list">
      {items.map((item, i) => {
        const paragraph = <p>{`${i + 1}.\u00a0${item.detail}`}</p>;
        return (
          <li id={item.id} key={item.id}>
            {animate === "all" || animate === item.id ? (
              <TextAnimation {...reveal}>{paragraph}</TextAnimation>
            ) : (
              <div className="objectives-anim">{paragraph}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function RoutedPrinciples({ items }: PrinciplesProps) {
  const requested = useSearchParams().get("highlight");
  const selected = items.find((item) => item.id === requested);
  useLayoutEffect(() => {
    if (!selected) return;
    let active = true;
    let highlight: Animation | undefined;
    void document.fonts.ready.then(() => {
      const target = document.getElementById(selected.id);
      if (!active || !target) return;
      target.scrollIntoView({ block: "center", behavior: "instant" });
      const color = "#bce8e9";
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      highlight = target.animate(
        reducedMotion ? [{ backgroundColor: color }] : [
          { backgroundColor: color },
          { backgroundColor: color, offset: 0.35 },
          { backgroundColor: "transparent" },
        ],
        { duration: reducedMotion ? 0 : 2400, fill: reducedMotion ? "forwards" : "none" },
      );
    });
    return () => { active = false; highlight?.cancel(); };
  }, [selected]);

  return <PrincipleRows items={items} animate={selected ? null : "all"} />;
}

export function PrinciplesList({ items }: PrinciplesProps) {
  return (
    <Suspense fallback={<PrincipleRows items={items} animate={null} />}>
      <RoutedPrinciples items={items} />
    </Suspense>
  );
}

export function ObjectivesList({ items }: { items: readonly string[] }) {
  return (
    <TextAnimation {...reveal}>
      {items.map((item, i) => (
        <p key={i}>
          {toNepaliDigits(i + 1)}. {item}
        </p>
      ))}
    </TextAnimation>
  );
}
