import type { Metadata } from "next";
import { PageShell } from "../PageShell";

export const metadata: Metadata = { title: "फाराम | जनसागर सहकारी" };

export default function Page() {
  return (
    <PageShell pageId="forms" background="/about_us_bg.webp" hideHero hidePlaceholder>
      <section className="page-hero">
        <div className="content-section__inner forms-hero">
          <h1>फाराम</h1>
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-soft text-primary mb-4">
              <svg aria-hidden="true" focusable="false" height="32" viewBox="0 0 24 24" width="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
            </div>
            <p className="text-body-lg text-ink-secondary max-w-md mx-auto">
              फाराम डाउनलोड सुविधा चाँडै नै उपलब्ध हुनेछ। हामी यस सुविधामा काम गरिरहेका छौं।
            </p>
            <p className="text-body text-ink-secondary">
              थप जानकारीको लागि कृपया कार्यालयमा सम्पर्क गर्नुहोस्।
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
