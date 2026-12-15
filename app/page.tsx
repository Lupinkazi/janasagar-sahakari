import { HeroSlideshow } from "./HeroSlideshow";
import { getSlides } from "@/lib/server/slides";
import "./payment.css";
import "./hero-media.css";
import { ShaderArt } from "@/components/ui/shader-art";
import Image from "next/image";
import { navigationPrefetch } from "./navigation-prefetch";
import Link from "next/link";
import { Suspense } from "react";
import { getHomeContent } from "@/lib/server/content";
import { getPage, slogan } from "./site-data";
import { Carousel } from "./Carousel";
import { HeroPrinciples } from "./HeroPrinciples";
import { ParallaxBackground } from "./ParallaxBackground";

// Short descriptions only restate what each page covers; no rates, figures or claims.
const highlights = [
  {
    id: "introduction",
    image: "/home page/hamro parichaya.webp",
    text: "संस्थाको स्थापना, लक्ष्य र उद्देश्यबारे जानकारी।",
  },
  {
    id: "testimonials",
    image: "/home page/ababibekti.webp",
    text: "सदस्य तथा ग्राहकहरूका अभिव्यक्ति र सुझावहरू।",
  },
  {
    id: "management",
    image: "/home page/sanchalak.webp",
    text: "सञ्चालक समिति, उप-समिति र कर्मचारीहरूको परिचय।",
  },
  {
    id: "gallery",
    image: "/home page/gallery.webp",
    text: "संस्थाका गतिविधिका फोटोहरूको ग्यालरी।",
  },
] as const;

// Live content stays below Suspense, outside the prerendered shell.
async function HomeCarousel() {
  const { items: notices } = await getHomeContent();
  if (!notices.length) return null;
  return <Carousel items={notices} />;
}

async function HomeSlides() {
  const slides = await getSlides(0);
  return slides?.items.length ? <HeroSlideshow initial={slides} /> : null;
}

// Stream the active ad into the hero foreground.
async function HomeAd() {
  const { ads } = await getHomeContent();
  const [ad] = ads;
  if (!ad) return null;

  const label = ad.alt || ad.title;
  const external = /^https?:/i.test(ad.href);
  const media =
    ad.mediaType === "video" ? (
      <video
        aria-label={label}
        autoPlay
        className="hero-ad__media"
        loop
        muted
        playsInline
        preload="metadata"
        src={ad.media}
      />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={label} className="hero-ad__media" decoding="async" src={ad.media} />
    );

  return (
    <aside className="hero-ad" aria-label="विज्ञापन">
      {ad.href ? (
        <a
          className="hero-ad__frame"
          href={ad.href}
          rel={external ? "noopener noreferrer" : undefined}
          target={external ? "_blank" : undefined}
        >
          {media}
        </a>
      ) : (
        <div className="hero-ad__frame">{media}</div>
      )}
    </aside>
  );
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
        <div className="hero__field" data-shader-interaction-root>
          <ShaderArt className="hero__background" image="/hero bg.webp" intensity={0.8} scale={1} speed={1} />
          <div className="hero__inner">
            <div className="hero__copy">
              <div className="hero__headline">
                <h1 id="hero-heading">
                  {slogan.split(", ").map((line, index) => (
                    <span key={line}>{index === 0 ? line + ", " : line}</span>
                  ))}
                </h1>
                <div className="hero__actions">
                  <Link className="btn btn--primary" href="/contact">
                    सम्पर्क गर्नुहोस्
                  </Link>
                  <Link className="btn btn--outline btn--slow-transition" href="/savings">
                    बचत योजना हेर्नुहोस्
                  </Link>
                </div>
                <Suspense fallback={null}>
                  <HomeAd />
                </Suspense>
              </div>
            </div>
            <div className="hero__secondary">
              <Suspense fallback={null}>
                <HomeSlides />
              </Suspense>
              <HeroPrinciples />
            </div>
          </div>
        </div>
      </section>

      <div className="has-parallax">
      <ParallaxBackground src="/about_us_bg.webp" />
      <Suspense fallback={<CarouselPlaceholder />}>
        <HomeCarousel />
      </Suspense>

      <section className="home-section" aria-labelledby="highlights-heading">
        <div className="home-section__inner home-highlights">
          <h2 id="highlights-heading">हाम्रो संस्थाबारे जान्नुहोस्</h2>
          <ul className="card-grid">
            {highlights.map(({ id, image, text }) => {
              const page = getPage(id);
              return (
                <li key={id}>
                  <article className="card card--cyan">
                    <Image
                      src={image}
                      alt=""
                      width={1000}
                      height={750}
                      unoptimized
                      className="aspect-video h-auto w-full rounded-[var(--radius-sm)] object-cover"
                    />
                    <h3>
                      <Link className="card-link" prefetch={navigationPrefetch(page.path)} href={page.path}>
                        {page.label}
                      </Link>
                    </h3>
                    <p>{text}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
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
      </section>
      </div>

    </main>
  );
}
