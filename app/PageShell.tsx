import Image from "next/image";
import type { ReactNode } from "react";
import { ParallaxBackground } from "./ParallaxBackground";
import { ObjectivesList, PrinciplesList } from "./ObjectivesList";
import { cooperativePrinciples, getPage, objectivesList } from "./site-data";

export function PageShell({
  pageId,
  children,
  heroAction,
  hideHero = false,
  background,
  hideSubSections = false,
  hidePlaceholder = false,
}: {
  pageId: string;
  children?: ReactNode;
  heroAction?: ReactNode;
  hideHero?: boolean;
  background?: string;
  hideSubSections?: boolean;
  hidePlaceholder?: boolean;
}) {
  const page = getPage(pageId);

  return (
    <main className={background ? "has-parallax" : undefined} id="main">
      {background && <ParallaxBackground src={background} />}
      {!hideHero && (
        <section className={heroAction ? "page-hero page-hero--with-action" : "page-hero"}>
          <div className="content-section__inner page-hero__inner">
            <h1>{page.label}</h1>
            {heroAction && <div className="page-hero__action">{heroAction}</div>}
          </div>
        </section>
      )}

      {children}

      {!hideSubSections && page.subItems?.map((sub) => (
        <section
          aria-labelledby={`${sub.slug}-heading`}
          className="content-section"
          id={sub.slug}
          key={sub.slug}
        >
          <div className="content-section__inner">
            <h2 id={`${sub.slug}-heading`}>{sub.label}</h2>
            {sub.slug === "goal" ? (
              <>
                <p
                  className="type-body-lg"
                  style={{ marginTop: 16, color: "var(--ink)", textAlign: "justify" }}
                >
                  सदस्यहरुलाई संस्थाप्रति जिम्मेवार बनाउँदै सहकारी अभियानमा एक अग्रणी संस्थाको रुपमा स्थापित हुने ।
                </p>
                <Image
                  alt="लक्ष्य"
                  height={941}
                  src="/goals.webp"
                  style={{ width: "100%", height: "auto", marginTop: 24 }}
                  width={1672}
                />
              </>
            ) : sub.slug === "objectives" ? (
              <>
                <ObjectivesList items={objectivesList} />
                <Image
                  alt="उद्देश्य"
                  height={941}
                  src={encodeURI("/उद्देश्य.webp")}
                  style={{ width: "100%", height: "auto", marginTop: 24 }}
                  width={1672}
                />
              </>
            ) : sub.slug === "sahakari-update" ? (
              <PrinciplesList items={cooperativePrinciples} />
            ) : (
              <p className="page-placeholder">विवरण छिट्टै थपिनेछ।</p>
            )}
          </div>
        </section>
      ))}

      {(!page.subItems || hideSubSections) && !children && !hidePlaceholder && (
        <section className="content-section">
          <div className="content-section__inner">
            <p className="page-placeholder">विवरण छिट्टै थपिनेछ।</p>
          </div>
        </section>
      )}
    </main>
  );
}

