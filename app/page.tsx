import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ShaderArt } from "@/components/ui/shader-art";
import { listNotices, toHomeItem } from "@/lib/server/content";
import { getPage, slogan } from "./site-data";
import { Carousel } from "./Carousel";
import { HeroPrinciples } from "./HeroPrinciples";
import { ParallaxBackground } from "./ParallaxBackground";
import { CalendarButton } from "@/components/CalendarButton";

// Short descriptions only restate what each page covers; no rates, figures or claims.
const highlights = [
  {
    id: "introduction",
    text: "संस्थाको स्थापना, लक्ष्य र उद्देश्यबारे जानकारी।",
  },
  {
    id: "testimonials",
    text: "सदस्य तथा ग्राहकहरूका अभिव्यक्ति र सुझावहरू।",
  },
  {
    id: "management",
    text: "सञ्चालक समिति, उप-समिति र कर्मचारीहरूको परिचय।",
  },
  {
    id: "gallery",
    text: "संस्थाका गतिविधिका फोटोहरूको ग्यालरी।",
  },
] as const;

// Notices are edited in the admin panel, so they're read on every request
// while the rest of the page stays in the prerendered shell.
async function HomeCarousel() {
  await connection();
  const notices = await listNotices();
  if (!notices.length) return null;
  return <Carousel items={notices.map(toHomeItem)} />;
}

function CarouselPlaceholder() {
  return (
    <section className="carousel-section" aria-hidden="true">
      <div className="carousel-container">
        <div className="carousel-card__image content-skeleton" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="landing" id="main">
      <section className="hero" aria-labelledby="hero-heading">
        <ShaderArt
          className="hero__field"
          image="/hero bg.webp"
          intensity={0.8}
          scale={1}
          speed={1}
        >
          <div className="hero__inner">
            <div className="hero__copy">
              <h1 id="hero-heading">{slogan}</h1>
              <p className="hero__lead">
                बचत भविष्य हो भने आम्दानी वर्तमान हो। वर्तमानको उचित कार्यले
                भविष्य उज्ज्वल बनाउँछ।
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" href="/contact">
                  सम्पर्क गर्नुहोस्
                </Link>
                <Link className="btn btn--outline" href="/savings">
                  बचत योजना हेर्नुहोस्
                </Link>
              </div>
            </div>
            <HeroPrinciples />
          </div>
        </ShaderArt>
      </section>

      <div className="has-parallax">
      <ParallaxBackground src="/about_us_bg.webp" />
      <Suspense fallback={<CarouselPlaceholder />}>
        <HomeCarousel />
      </Suspense>

      <section className="home-section" aria-labelledby="highlights-heading">
        <div className="home-section__inner">
          <h2 id="highlights-heading">हाम्रो संस्थाबारे जान्नुहोस्</h2>
          <ul className="card-grid">
            {highlights.map(({ id, text }) => {
              const page = getPage(id);
              return (
                <li key={id}>
                  <article className="card card--cyan">
                    <h3>
                      <Link className="card-link" href={page.path}>
                        {page.label}
                      </Link>
                    </h3>
                    <p>{text}</p>
                  </article>
                </li>
              );
            })}
          </ul>
          <article
            aria-labelledby="payment-heading"
            className="payment-card"
          >
            <div className="payment-card__layout">
              <figure className="payment-card__figure">
                <Image
                  alt="जनसागर सहकारीको फोनेपे भुक्तानी QR कोड"
                  height={727}
                  src="/payment-qr.webp"
                  unoptimized
                  width={727}
                />
              </figure>
              <div className="payment-card__info">
                <h2 id="payment-heading">फोनपेबाट भुक्तानी</h2>
                <dl className="payment-card__details">
                  <div>
                    <dt>संस्था</dt>
                    <dd>जनसागर बचत तथा ऋण सहकारी संस्था लि.</dd>
                  </div>
                  <div>
                    <dt>टर्मिनल नं.</dt>
                    <dd>2222050003970962</dd>
                  </div>
                  <div>
                    <dt>शाखा</dt>
                    <dd>धापासी</dd>
                  </div>
                </dl>
                <p className="payment-card__instruction">
                  QR स्क्यान गरी भुक्तानी विवरण पुष्टि गर्नुहोस्।
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
      </div>

      <CalendarButton />
    </main>
  );
}
