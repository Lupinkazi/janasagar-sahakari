"use client";

import { TextAnimation } from "./TextAnimation";

const numerals = ["१", "२", "३", "४", "५", "६"];

export function ObjectivesList({ items }: { items: readonly string[] }) {
  return (
    <TextAnimation
      animateOnScroll
      blockColor="#087f8b"
      className="objectives-anim"
      duration={0.7}
      stagger={0.08}
      style={{ alignItems: "flex-start", textAlign: "left", marginLeft: 0, maxWidth: "100%" }}
    >
      {items.map((item, i) => (
        <p key={i}>
          {numerals[i]}. {item}
        </p>
      ))}
    </TextAnimation>
  );
}
