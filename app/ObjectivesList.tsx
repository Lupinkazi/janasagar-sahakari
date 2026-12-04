"use client";

import { TextAnimation } from "./TextAnimation";
import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect } from "react";

const numerals = new Intl.NumberFormat("ne-NP-u-nu-deva");

const reveal = {
  animateOnScroll: true,
  blockColor: "#087f8b",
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
    if (!selected || window.location.hash !== `#${selected.id}`) return;
    let active = true;
    // Wait longer on mobile for fonts and layout to stabilize
    const delay = window.innerWidth < 768 ? 800 : 400;
    void document.fonts.ready.then(() => {
      setTimeout(() => {
        if (active) {
          const element = document.getElementById(selected.id);
          if (element) {
            element.scrollIntoView({ block: "center", behavior: "smooth" });
          }
        }
      }, delay);
    });
    return () => { active = false; };
  }, [selected]);
  return <PrincipleRows items={items} animate={selected?.id ?? "all"} />;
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
          {numerals.format(i + 1)}. {item}
        </p>
      ))}
    </TextAnimation>
  );
}
