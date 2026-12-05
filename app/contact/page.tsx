import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageShell } from "../PageShell";
import { ContactForm } from "./ContactForm";
import { OfficeMap } from "./OfficeMap";
import { officeAddress, officeEmail, officePhones } from "./details";

export const metadata: Metadata = { title: "सम्पर्क | जनसागर सहकारी" };

const svgProps = {
  "aria-hidden": true,
  fill: "none",
  height: 24,
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 1.8,
  viewBox: "0 0 24 24",
  width: 24,
} as const;

const details: { label: string; lines: string[]; icon: ReactNode }[] = [
  {
    label: "कार्यालय ठेगाना",
    lines: ["जनसागर सहकारी संस्था लि.", officeAddress],
    icon: (
      <svg {...svgProps}>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
  {
    label: "सम्पर्क नम्बर",
    lines: officePhones.map((phone) => phone.label),
    icon: (
      <svg {...svgProps}>
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
  {
    label: "इमेल ठेगाना",
    lines: [officeEmail],
    icon: (
      <svg {...svgProps}>
        <rect height="14" rx="2" width="18" x="3" y="5" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: "कार्यालय समय",
    lines: [
      "वैशाख – कात्तिक: बिहान ९:०० बजे – साँझ ५:०० बजे",
      "मंसिर – फागुन: बिहान ९:०० बजे – दिउँसो ४:०० बजे",
      "शनिबार र आइतबार: बिदा",
    ],
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

export default function Page() {
  return (
    <PageShell background="/about_us_bg.webp" hideHero pageId="contact">
      <section aria-labelledby="org-details-heading" className="content-section">
        <div className="content-section__inner">
          <h2 id="org-details-heading">संस्थागत विवरण</h2>
          <dl className="org-details">
            {details.map((d) => (
              <div className="org-details__item" key={d.label}>
                <span className="org-details__icon">{d.icon}</span>
                <div>
                  <dt>{d.label}</dt>
                  {d.lines.map((line) => (
                    <dd key={line}>{line}</dd>
                  ))}
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactForm />
      <section aria-labelledby="office-map-heading" className="content-section content-section--map">
        <div className="content-section__inner">
          <h2 id="office-map-heading">कार्यालयको नक्सा</h2>
        </div>
        <OfficeMap />
      </section>
    </PageShell>
  );
}
