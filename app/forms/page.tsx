import type { Metadata } from "next";
import { PageShell } from "../PageShell";

export const metadata: Metadata = { title: "फाराम | जनसागर सहकारी" };

export default function Page() {
  return (
    <PageShell pageId="forms" background="/about_us_bg.webp" hideHero hidePlaceholder>
      <section className="page-hero">
        <div className="content-section__inner forms-hero">
          <h1>फाराम</h1>
          <a
            className="btn btn--primary"
            href="/forms/janasagar-form.pdf"
            download
          >
            {/* download icon */}
            <svg aria-hidden="true" focusable="false" height="18" viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v13M5 14l7 7 7-7" />
              <path d="M3 21h18" />
            </svg>
            फाराम डाउनलोड
          </a>
        </div>
      </section>
    </PageShell>
  );
}
