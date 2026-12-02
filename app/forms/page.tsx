import type { Metadata } from "next";
import { PageShell } from "../PageShell";
import { KYMForm } from "./KYMForm";
import "./kym-form.css";

export const metadata: Metadata = { title: "केवाईएम  फाराम | जनसागर सहकारी" };

export default function Page() {
  return (
    <PageShell pageId="forms" background="/about_us_bg.webp" hideHero hidePlaceholder>
      <section className="content-section">
        <div className="content-section__inner">
          <KYMForm />
        </div>
      </section>
    </PageShell>
  );
}
