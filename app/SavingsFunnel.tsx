"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FunnelChart, type FunnelStage } from "./FunnelChart";

// rate = upper end of the interest range. Shape width is compressed into the
// 60–100% band so every segment is wide enough to hold its label.
const rawStages = [
  { label: "१. ज्येष्ठ नागरिक बचत", rate: 7, displayValue: "५–७%" },
  { label: "२. बाल भविष्य बचत", rate: 6, displayValue: "४.५०–६%" },
  { label: "३. बाल बचत", rate: 6, displayValue: "४.५०–६%" },
  { label: "४. जनसागर विशेष बचत", rate: 4, displayValue: "२.२५–४%" },
  { label: "५. शेयर सदस्य नियमित बचत", rate: 6, displayValue: "३.५०–६%" },
  { label: "६. जनसागर सामाजिक उत्तरदायित्व कोष", rate: 4, displayValue: "३–४%" },
  { label: "७. कर्मचारी बचत", rate: 4, displayValue: "२–४%" },
  { label: "८. व्यवसाय बचत", rate: 3, displayValue: "१–३%" },
  { label: "९. साधारण बचत", rate: 6, displayValue: "२–६%" },
  { label: "१०. खुत्रुके बचत", rate: 4, displayValue: "३–४%" },
  { label: "११. क्रमिक बचत", rate: 6.5, displayValue: "४–६.५%" },
  { label: "१२. नियमित क्रमिक बचत (दैनिक, मासिक)", rate: 10, displayValue: "६–१०%" },
  { label: "१३. आवधिक बचत ६ महिने", rate: 7, displayValue: "७–५%" },
  { label: "१४. आवधिक बचत १ वर्ष", rate: 9.5, displayValue: "५–९.५%" },
  { label: "१५. आवधिक बचत २ वर्ष", rate: 10, displayValue: "५–१०%" },
  { label: "१६. आवधिक बचत ३ वर्ष वा सो भन्दा बढी", rate: 12, displayValue: "५–१२%" },
] as const;

// One background per stage, same order as rawStages. Files live in /public/compressed.
const bgFiles = [
  "ज्येष्ठ नागरिक बचत",
  "बाल भविष्य बचत",
  "बाल बचत",
  "जनसागर विशेष बचत",
  "शेयर सदस्य नियमित बचत",
  "जनसागर सामाजिक उत्तरदायित्व कोष",
  "कर्मचारी बचत",
  "व्यवसाय बचत",
  "साधारण बचत",
  "खुत्रुके बचत",
  "क्रमिक बचत",
  "नियमित क्रमिक बचत (दैनिक, मासिक)",
  "आवधिक बचत — ६ महिने",
  "आवधिक बचत — १ वर्ष",
  "आवधिक बचत — २ वर्ष",
  "आवधिक बचत — ३ वर्ष वा सो भन्दा बढी",
].map((n) => encodeURI(`/compressed/${n} (1).png`));

const stages: FunnelStage[] = rawStages.map((s) => ({
  label: s.label,
  displayValue: s.displayValue,
  value: 60 + (40 * s.rate) / 12,
}));

const GAP = 4;
const N = stages.length;
const MAX = Math.max(...stages.map((s) => s.value));

function connectorGeometry(i: number) {
  const a = stages[i].value / MAX;
  const b = stages[Math.min(i + 1, N - 1)].value / MAX;
  // Right edge of the funnel at the vertical middle of the segment (fraction of chart width).
  const edge = 0.5 + ((a + b) / 2) * 0.44;
  // The chart height is fluid, so the segment centre is expressed with calc().
  const top = `calc((100% - ${(N - 1) * GAP}px) / ${N} * ${i + 0.5} + ${i * GAP}px)`;
  return { edge, top };
}

export function SavingsFunnel() {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered !== null ? stages[hovered] : null;
  const geo = hovered !== null ? connectorGeometry(hovered) : null;

  return (
    <section aria-label="बचत योजना र ब्याजदर" className="content-section">
      <div className="content-section__inner">
        {/* Desktop: the card is exactly 16:9 so the artwork is shown uncropped,
            with the artwork fading in from the right so the page background shows behind the funnel.
            Mobile: artwork banner (16:9) on top, funnel underneath. */}
        <div className="relative mx-auto w-full max-w-[1100px] lg:aspect-video">
          <div aria-hidden className="pointer-events-none relative aspect-video w-full overflow-hidden rounded-3xl [-webkit-mask-image:linear-gradient(to_bottom,#000_65%,transparent)] [mask-image:linear-gradient(to_bottom,#000_65%,transparent)] lg:absolute lg:inset-0 lg:aspect-auto lg:[-webkit-mask-image:linear-gradient(to_right,transparent_32%,#000_62%)] lg:[mask-image:linear-gradient(to_right,transparent_32%,#000_62%)]">
            {bgFiles.map((src, i) => (
              <motion.img
                alt=""
                animate={{ opacity: hovered === i ? 1 : 0, scale: hovered === i ? 1 : 1.05 }}
                className="absolute inset-0 h-full w-full object-cover"
                decoding="async"
                initial={false}
                key={src}
                src={src}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            ))}
          </div>

          <div className="relative z-10 p-3 sm:p-5 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[64%] lg:p-4">
            {/* Phones get taller rows so long scheme names can wrap to two lines inside their segment
                (cqi = width of this box, so labels stay within the funnel's narrowest band). */}
            <div className="relative h-[880px] pr-[var(--g)] [container-type:inline-size] [--g:96px] sm:h-[704px] sm:[--g:150px] lg:h-full lg:[--g:150px]">
            <FunnelChart
              className="h-full"
              color="var(--chart-1)"
              data={stages}
              edges="straight"
              gap={GAP}
              hoveredIndex={hovered}
              labelAlign="center"
              labelClassName="block max-w-[52cqi] text-balance text-xs sm:max-w-none sm:whitespace-nowrap sm:text-sm lg:text-[clamp(11px,1.15vw,15px)]"
              labelLayout="grouped"
              labelOrientation="vertical"
              layers={3}
              onHoverChange={setHovered}
              orientation="vertical"
              showPercentage={false}
              showValues={false}
              style={{ aspectRatio: "auto" }}
            />
            <AnimatePresence>
              {active && geo && hovered !== null && (
                <motion.div
                  animate={{ opacity: 1 }}
                  className="pointer-events-none absolute z-30 flex items-center"
                  exit={{ opacity: 0 }}
                  initial={{ opacity: 0 }}
                  key={hovered}
                  style={{
                    top: geo.top,
                    left: `calc((100% - var(--g)) * ${geo.edge})`,
                    right: 0,
                    transform: "translateY(-50%)",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--primary-strong)] ring-4 ring-[rgba(8,127,139,0.18)]" />
                  <motion.span
                    animate={{ scaleX: 1 }}
                    className="h-[2px] min-w-0 flex-1 origin-left bg-gradient-to-r from-[var(--primary-strong)] to-[var(--primary)]"
                    initial={{ scaleX: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                  <motion.span
                    animate={{ opacity: 1, x: 0 }}
                    className="flex shrink-0 flex-col items-center whitespace-nowrap rounded-2xl bg-[var(--primary-strong)] px-3 py-2 text-center text-white shadow-lg sm:px-4"
                    initial={{ opacity: 0, x: -8 }}
                    transition={{ delay: 0.2, duration: 0.25 }}
                  >
                    <span className="text-xs font-bold tracking-wide text-white/80 sm:text-sm">ब्याजदर</span>
                    <span className="text-xl font-extrabold leading-tight sm:text-2xl">{active.displayValue}</span>
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



