"use client";

import { TextReveal } from "./TextReveal";

const SPEED = 3.5;
const SEGMENT_SPEED = 1.5;
// TextReveal staggers each segment (words and the spaces between them) by 0.05 / speed.
const STAGGER = 0.05 / SPEED;
const SEGMENT_DURATION = 0.3 / SEGMENT_SPEED;

export function IntroText({ paragraphs }: { paragraphs: readonly string[] }) {
  // Each paragraph starts when the previous one's last word has finished.
  const delays: number[] = [];
  let offset = 0;
  for (const text of paragraphs) {
    delays.push(offset);
    offset += text.split(/(\s+)/).length * STAGGER + SEGMENT_DURATION;
  }
  return (
    <div className="intro">
      {paragraphs.map((text, i) => {
        return (
          <TextReveal
            className={i === 0 ? "intro__lead" : undefined}
            delay={delays[i]}
            key={i}
            per="word"
            preset="fade-in-blur"
            speedReveal={SPEED}
            speedSegment={SEGMENT_SPEED}
          >
            {text}
          </TextReveal>
        );
      })}
    </div>
  );
}
