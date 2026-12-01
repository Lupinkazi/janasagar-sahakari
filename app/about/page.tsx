import type { Metadata } from "next";
import { PageShell } from "../PageShell";
import { IntroText } from "../IntroText";
import { introParagraphs } from "../site-data";

export const metadata: Metadata = { title: "हाम्रो परिचय | जनसागर सहकारी" };

export default function Page() {
  return (
    <PageShell pageId="introduction" background="/about_us_bg.webp">
      <section className="content-section content-section--intro">
        <div className="content-section__inner">
          <IntroText paragraphs={introParagraphs} />
        </div>
      </section>
    </PageShell>
  );
}

