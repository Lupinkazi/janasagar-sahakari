import type { Metadata } from "next";
import { ParallaxBackground } from "../../ParallaxBackground";
import { KYMForm } from "../KYMForm";
import "../kym-form.css";

export const metadata: Metadata = { title: "केवाईएम फाराम | जनसागर सहकारी" };

export default function Page() {
  return (
    <main id="main" className="has-parallax">
      <ParallaxBackground src="/about_us_bg.webp" />
      <section className="content-section">
        <div className="content-section__inner">
          <KYMForm />
        </div>
      </section>
    </main>
  );
}
