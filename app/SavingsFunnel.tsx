"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { FunnelChart, type FunnelStage } from "./FunnelChart";

const rawStages = [
  { label: "१. ज्येष्ठ नागरिक बचत",                 rate: 7,   displayValue: "५–७%"    },
  { label: "२. बाल भविष्य बचत",                      rate: 6,   displayValue: "४.५०–६%" },
  { label: "३. बाल बचत",                             rate: 6,   displayValue: "४.५०–६%" },
  { label: "४. जनसागर विशेष बचत",                    rate: 4,   displayValue: "२.२५–४%" },
  { label: "५. शेयर सदस्य नियमित बचत",               rate: 6,   displayValue: "३.५०–६%" },
  { label: "६. जनसागर सामाजिक उत्तरदायित्व कोष",     rate: 4,   displayValue: "३–४%"   },
  { label: "७. कर्मचारी बचत",                        rate: 4,   displayValue: "२–४%"   },
  { label: "८. व्यवसाय बचत",                         rate: 3,   displayValue: "१–३%"   },
  { label: "९. साधारण बचत",                          rate: 6,   displayValue: "२–६%"   },
  { label: "१०. खुत्रुके बचत",                       rate: 4,   displayValue: "३–४%"   },
  { label: "११. क्रमिक बचत",                         rate: 6.5, displayValue: "४–६.५%" },
  { label: "१२. नियमित क्रमिक बचत (दैनिक, मासिक)",   rate: 10,  displayValue: "६–१०%"  },
  { label: "१३. आवधिक बचत ६ महिने",                  rate: 7,   displayValue: "७–५%"   },
  { label: "१४. आवधिक बचत १ वर्ष",                   rate: 9.5, displayValue: "५–९.५%" },
  { label: "१५. आवधिक बचत २ वर्ष",                   rate: 10,  displayValue: "५–१०%"  },
  { label: "१६. आवधिक बचत ३ वर्ष वा सो भन्दा बढी",   rate: 12,  displayValue: "५–१२%"  },
] as const;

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
].map((n) => encodeURI(`/compressed/${n} (1).webp`));

type SchemeKind = "savings" | "loans";
type SchemeStage = FunnelStage & { image: string };

const savingsStages: SchemeStage[] = rawStages.map((s, i) => ({
  label: s.label,
  displayValue: s.displayValue,
  value: 60 + (40 * s.rate) / 12,
  image: bgFiles[i],
}));

const rawLoanStages = [
  { label: "१. कृषि तथा पशुपालन कर्जा", rate: 11.5, displayValue: "११.५%", image: "कृषि तथा पशुपालन कर्जा" },
  { label: "२. नवउद्यमी कर्जा", rate: 13.25, displayValue: "१३.२५%", image: "नवउद्यमी कर्जा" },
  { label: "३. साना व्यवसायिक कर्जा", rate: 13.25, displayValue: "१३.२५%", image: "साना व्यवसायिक कर्जा" },
  { label: "४. घरजग्गा कर्जा", rate: 11.25, displayValue: "११.२५%", image: "घरजग्गा कर्जा" },
  { label: "५. स्वास्थ्योपचार सापटी कर्जा", rate: 11.25, displayValue: "११.२५%", image: "स्वास्थ्योपचार सापटी कर्जा" },
  { label: "६. शैक्षिक कर्जा", rate: 13.25, displayValue: "१३.२५%", image: "शैक्षिक कर्जा" },
  { label: "७. सवारी साधन खरिद कर्जा", rate: 11.25, displayValue: "११.२५%", image: "सवारी साधन खरिद कर्जा" },
  { label: "८. व्यवसायिक कर्जा", rate: 12.5, displayValue: "१२.५%", image: "व्यवसायिक कर्जा" },
  { label: "९. दैनिक बचत कर्जा", rate: 12.5, displayValue: "१२.५%", image: "दैनिक बचत कर्जा" },
  { label: "१०. कर्मचारी सहुलियत कर्जा", rate: 11.5, displayValue: "११.५%", image: "कर्मचारी सहुलियत कर्जा" },
  { label: "११. व्यक्तिगत जमानत कर्जा", rate: 12.5, displayValue: "१२.५%", image: "व्यक्तिगत जमानत कर्जा" },
  { label: "१२. सामूहिक जमानी कर्जा", rate: 13.5, displayValue: "१३.५%", image: "सामूहिक जमानी कर्जा" },
  { label: "१३. अल्पकालीन कर्जा", rate: 13.5, displayValue: "१३.५%", image: "अल्पकालीन कर्जा" },
  { label: "१४. शेयर धितो कर्जा", rate: 11.25, displayValue: "११.२५%", image: "शेयर धितो कर्जा" },
  { label: "१५. महिला उद्यमी कर्जा", rate: 13.5, displayValue: "१३.५%", image: "महिला उद्यमी कर्जा" },
  // The formula has no fixed numeric value; use the median fixed rate only for chart geometry.
  { label: "१६. आवधिक बचत धितो कर्जा", rate: 12.5, displayValue: "बचतको ब्याजदर + ३%", image: "आवधिक बचत धितो कर्जा" },
] as const;

const loanStages: SchemeStage[] = rawLoanStages.map((stage) => ({
  label: stage.label,
  displayValue: stage.displayValue,
  value: 60 + (40 * stage.rate) / 13.5,
  image: encodeURI(`/karja/${stage.image}.webp`),
}));

const GAP = 4;
const COMPACT_QUERY = "(width < 64rem)";

function connectorGeometry(stages: SchemeStage[], i: number) {
  const N = stages.length;
  const MAX = Math.max(...stages.map((s) => s.value));
  const a    = stages[i].value / MAX;
  const b    = stages[Math.min(i + 1, N - 1)].value / MAX;
  const edge = 0.5 + ((a + b) / 2) * 0.44;
  const top  = `calc((100% - ${(N - 1) * GAP}px) / ${N} * ${i + 0.5} + ${i * GAP}px)`;
  return { edge, top };
}

/** Topmost fully-visible row inside the scroll container. */
function topVisibleRow(scrollEl: HTMLElement, rows: HTMLElement[]): number {
  const origin = scrollEl.getBoundingClientRect().top;
  let best     = 0;
  let bestDist = Infinity;
  rows.forEach((row, i) => {
    const dist = Math.abs(row.getBoundingClientRect().top - origin);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  return best;
}

function PlanSelector({
  name,
  selected,
  onChange,
}: {
  name: string;
  selected: SchemeKind;
  onChange: (plan: SchemeKind) => void;
}) {
  const savingsId = `${name}-savings`;
  const loansId = `${name}-loans`;

  return (
    <fieldset className="savings-plan-switch">
      <legend className="visually-hidden">योजनाको प्रकार छान्नुहोस्</legend>
      <label
        className={`savings-plan-switch__option${selected === "savings" ? " is-active" : ""}`}
        htmlFor={savingsId}
      >
        <input
          checked={selected === "savings"}
          id={savingsId}
          name={name}
          onChange={() => onChange("savings")}
          type="radio"
          value="savings"
        />
        <span>बचत</span>
      </label>
      <label
        className={`savings-plan-switch__option${selected === "loans" ? " is-active" : ""}`}
        htmlFor={loansId}
      >
        <input
          checked={selected === "loans"}
          id={loansId}
          name={name}
          onChange={() => onChange("loans")}
          type="radio"
          value="loans"
        />
        <span>कर्जा</span>
      </label>
    </fieldset>
  );
}

export function SavingsFunnel() {
  const reduceMotion = useReducedMotion();

  /** Wraps the FunnelChart on both mobile + desktop — always in the DOM. */
  const chartWrapRef = useRef<HTMLDivElement>(null);
  /** The independent scroll container shown only on mobile. */
  const listRef      = useRef<HTMLDivElement>(null);

  const compactRef = useRef(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [plan, setPlan] = useState<SchemeKind>("savings");

  const stages = plan === "savings" ? savingsStages : loanStages;
  const active = hovered !== null ? stages[hovered] ?? null : null;
  const geo    = hovered !== null ? connectorGeometry(stages, hovered) : null;

  const onHoverChange = useCallback((index: number | null) => {
    if (index === null && compactRef.current) return;
    setHovered(index);
  }, []);

  const onPlanChange = useCallback((nextPlan: SchemeKind) => {
    setPlan(nextPlan);
    setHovered(compactRef.current ? 0 : null);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, []);

  useLayoutEffect(() => {
    const chartWrap = chartWrapRef.current;
    if (!chartWrap) return;

    const query = window.matchMedia(COMPACT_QUERY);
    let frame    = 0;
    let attempts = 0;
    let currentList: HTMLElement | null = null;

    const applyCompact = (matches: boolean) => {
      compactRef.current = matches;
      setHovered((prev) => (matches ? (prev ?? 0) : null));
    };

    const syncToScroll = () => {
      frame = 0;
      if (!query.matches) return;
      const list = currentList;
      if (!list) return;
      const rows  = [...chartWrap.querySelectorAll<HTMLElement>('[role="button"]')];
      const ready = rows.length > 0 && rows[0].getBoundingClientRect().height > 1;
      if (!ready && attempts < 40) { attempts += 1; frame = requestAnimationFrame(syncToScroll); return; }
      if (!ready) return;
      attempts = 0;
      const next = topVisibleRow(list, rows);
      setHovered((prev) => (prev === next ? prev : next));
    };

    const requestSync = () => {
      if (!query.matches || frame) return;
      frame = requestAnimationFrame(syncToScroll);
    };

    const detachList = () => {
      if (currentList) { currentList.removeEventListener("scroll", requestSync); currentList = null; }
    };
    const attachList = () => {
      currentList = listRef.current;
      if (currentList) currentList.addEventListener("scroll", requestSync, { passive: true });
    };

    const onChange = () => {
      detachList();
      applyCompact(query.matches);
      attachList();
      requestSync();
    };

    applyCompact(query.matches);
    attachList();
    requestSync();
    query.addEventListener("change", onChange);
    window.addEventListener("resize", requestSync);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      query.removeEventListener("change", onChange);
      detachList();
      window.removeEventListener("resize", requestSync);
    };
  }, []);

  /* ─────────────────────────────────────────────────────────────────────────
     LAYOUT
     ─────────────────────────────────────────────────────────────────────────

     Mobile (< 1024 px)
     ══════
       The section is split into two fixed panels:

         ┌────────────────────────────────┐  top: 0
         │   site-header  (z 50, sticky)  │  h = 72 px
         ├────────────────────────────────┤  top: 72px
         │   .savings-top-panel (fixed)   │
         │     title + photo + badge      │  h = auto (title + ~28 svh photo)
         ├────────────────────────────────┤
         │   .savings-list-scroll (fixed) │
         │     overflow-y: scroll         │  fills rest of viewport
         │     mask: fade at top 48 px    │  items dissolve behind photo ✓
         └────────────────────────────────┘  bottom: 0

       The page body does NOT scroll — only .savings-list-scroll scrolls.

     Desktop (≥ 1024 px)
     ═══════
       Normal flow, 16:9 card, photo fades in from right, funnel left side.
  ───────────────────────────────────────────────────────────────────────── */
  return (
    <section
      aria-label={plan === "savings" ? "बचत योजना र ब्याजदर" : "कर्जा योजना र ब्याजदर"}
      className="content-section savings-funnel"
    >

      {/* ══ MOBILE: fixed top panel — title + photo (never scrolls) ═══════ */}
      <div className="savings-top-panel lg:hidden" aria-hidden="false">
        <div className="savings-top-panel__header">
          <p className="savings-top-panel__title">
            {plan === "savings" ? "बचत योजना" : "कर्जा योजना"}
          </p>
          <PlanSelector name="savings-plan-mobile" onChange={onPlanChange} selected={plan} />
        </div>

        <div aria-hidden="true" className="savings-photo-mobile__frame">
          {stages.map((stage, i) => (
            <motion.img
              alt=""
              animate={{ opacity: hovered === i ? 1 : 0 }}
              className="absolute inset-0 h-full w-full object-cover"
              decoding="async"
              initial={false}
              key={stage.image}
              src={stage.image}
              transition={{ duration: reduceMotion ? 0 : 0.38, ease: "easeOut" }}
            />
          ))}

          {/* Rate badge — always on the photo, animates per active scheme */}
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="savings-photo__badge"
                exit={{ opacity: 0, y: 4 }}
                initial={{ opacity: 0, y: 4 }}
                key={hovered}
                transition={{ duration: 0.18 }}
              >
                <span className="savings-photo__badge-label">ब्याजदर</span>
                <span className="savings-photo__badge-value">{active.displayValue}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ══ MOBILE: independent scroll container ══════════════════════════ */}
      {/*    Items scroll up and fade out behind the photo via mask-image.   */}
      <div className="savings-list-scroll lg:hidden" ref={listRef}>

        <div className="savings-stage" ref={chartWrapRef}>
          <div className="relative z-10 p-3 sm:p-5">
            <div className="relative h-[880px] pr-[var(--g)] [container-type:inline-size] [--g:96px] sm:h-[704px] sm:[--g:140px]">
              <FunnelChart
                className="h-full"
                color="var(--chart-1)"
                data={stages}
                edges="straight"
                dimInactive={false}
                gap={GAP}
                hoveredIndex={hovered}
                labelAlign="center"
                labelClassName="block max-w-[52cqi] text-balance text-xs sm:text-sm"
                labelLayout="grouped"
                labelOrientation="vertical"
                layers={3}
                onHoverChange={onHoverChange}
                orientation="vertical"
                showPercentage={false}
                showValues={false}
                style={{ aspectRatio: "auto" }}
              />
            </div>
          </div>
        </div>
        
        {/* Trailing spacer ensures last item can scroll to selection point */}
        <div className="h-[40vh]" aria-hidden="true" />
      </div>

      {/* Restores the border-bottom that overflow:hidden clips on mobile */}
      <div className="savings-section-footer lg:hidden" aria-hidden="true" />

      {/* ══ DESKTOP: normal 16:9 flow card ════════════════════════════════ */}
      <div className="content-section__inner hidden lg:block">
        <div className="savings-desktop-header">
          <p className="savings-desktop-header__title">
            {plan === "savings" ? "बचत योजना" : "कर्जा योजना"}
          </p>
          <PlanSelector name="savings-plan-desktop" onChange={onPlanChange} selected={plan} />
        </div>
        <div className="savings-stage relative mx-auto w-full max-w-[1100px] lg:aspect-video">
          {/* Desktop photo — absolute, right-side, masked */}
          <div className="savings-photo">
            <div aria-hidden className="savings-photo__frame">
              {stages.map((stage, i) => (
                <motion.img
                  alt=""
                  animate={{
                    opacity: hovered === i ? 1 : 0,
                    scale: hovered === i || reduceMotion ? 1 : 1.04,
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                  decoding="async"
                  initial={false}
                  key={stage.image}
                  src={stage.image}
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
                />
              ))}
            </div>
          </div>

          {/* Desktop funnel list */}
          <div className="relative z-10 p-4 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[64%]">
            <div
              className="relative h-full pr-[var(--g)] [container-type:inline-size] [--g:150px]"
            >
              <FunnelChart
                className="h-full"
                color="var(--chart-1)"
                data={stages}
                edges="straight"
                dimInactive={true}
                gap={GAP}
                hoveredIndex={hovered}
                labelAlign="center"
                labelClassName="block whitespace-nowrap text-[clamp(11px,1.15vw,15px)]"
                labelLayout="grouped"
                labelOrientation="vertical"
                layers={3}
                onHoverChange={onHoverChange}
                orientation="vertical"
                showPercentage={false}
                showValues={false}
                style={{ aspectRatio: "auto" }}
              />

              {/* Desktop connector + rate badge */}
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
                      className="flex shrink-0 flex-col items-center whitespace-nowrap rounded-2xl bg-[var(--primary-strong)] px-4 py-2 text-center text-white shadow-lg"
                      initial={{ opacity: 0, x: -8 }}
                      transition={{ delay: 0.2, duration: 0.25 }}
                    >
                      <span className="text-sm font-bold tracking-wide text-white/80">ब्याजदर</span>
                      <span className="text-2xl font-extrabold leading-tight">{active.displayValue}</span>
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
