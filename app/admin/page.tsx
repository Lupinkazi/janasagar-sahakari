import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Images, Megaphone, MessageSquareQuote, RectangleHorizontal } from "lucide-react";
import { Suspense } from "react";
import { GALLERY_CATEGORIES } from "@/lib/content/gallery-categories";
import { requireAdmin } from "@/lib/server/auth";
import { listAds, listGalleryPhotos, listNotices, listTestimonials } from "@/lib/server/content";
import { toNepaliDigits } from "./limits";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "ड्यासबोर्ड" };

async function Overview() {
  await requireAdmin();
  const [notices, photos, testimonials, ads] = await Promise.all([
    listNotices(),
    listGalleryPhotos(),
    listTestimonials(),
    listAds(),
  ]);
  const activeAds = ads.filter((ad) => ad.active).length;
  return (
    <>
      {/* Skip link for keyboard accessibility */}
      <a href="#main-dashboard-content" className="skip-link">
        मुख्य सामग्रीमा जानुहोस्
      </a>

      <header className="admin-page-header" id="main-dashboard-content">
        <div>
          <p className="eyebrow">प्रशासक प्यानल</p>
          <h1>स्वागत छ</h1>
          <p>यहाँबाट गरिएका परिवर्तनहरू वेबसाइटमा तुरुन्तै देखिन्छन्।</p>
        </div>
      </header>
      <div className="admin-stats" role="region" aria-label="ड्यासबोर्ड तथ्याङ्क">
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon" aria-hidden="true">
              <Megaphone size={22} />
            </span>
          </header>
          <h2 id="stat-notices">सूचना / स्लाइडर</h2>
          <p className="admin-stat__value">
            <span className="sr-only">सूचना र स्लाइडर: </span>
            {toNepaliDigits(notices.length)}
          </p>
          <p className="admin-hint">गृहपृष्ठको स्लाइडर र सूचना पृष्ठमा देखिन्छ।</p>
          <Link 
            className="btn btn--tint" 
            href="/admin/notices"
            aria-label="व्यवस्थापन गर्नुहोस् - सूचना व्यवस्थापन पृष्ठमा जानुहोस्"
          >
            व्यवस्थापन गर्नुहोस् <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon admin-stat__icon--orange" aria-hidden="true">
              <Images size={22} />
            </span>
          </header>
          <h2 id="stat-gallery">ग्यालरी फोटो</h2>
          <p className="admin-stat__value">
            <span className="sr-only">ग्यालरी फोटो: </span>
            {toNepaliDigits(photos.length)}
          </p>
          <ul className="admin-stat__list" aria-label="वर्गहरू अनुसार फोटो">
            {GALLERY_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <span>{c.label}</span>
                <b>{toNepaliDigits(photos.filter((p) => p.category === c.slug).length)}</b>
              </li>
            ))}
          </ul>
          <Link 
            className="btn btn--tint" 
            href="/admin/gallery"
            aria-label="व्यवस्थापन गर्नुहोस् - ग्यालरी व्यवस्थापन पृष्ठमा जानुहोस्"
          >
            व्यवस्थापन गर्नुहोस् <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon" aria-hidden="true">
              <MessageSquareQuote size={22} />
            </span>
          </header>
          <h2 id="stat-testimonials">अभिव्यक्ति</h2>
          <p className="admin-stat__value">
            <span className="sr-only">अभिव्यक्ति: </span>
            {toNepaliDigits(testimonials.length)}
          </p>
          <p className="admin-hint">अभिव्यक्ति पृष्ठमा देखिन्छ।</p>
          <Link 
            className="btn btn--tint" 
            href="/admin/testimonials"
            aria-label="व्यवस्थापन गर्नुहोस् - अभिव्यक्ति व्यवस्थापन पृष्ठमा जानुहोस्"
          >
            व्यवस्थापन गर्नुहोस् <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon admin-stat__icon--orange" aria-hidden="true">
              <RectangleHorizontal size={22} />
            </span>
          </header>
          <h2 id="stat-ads">विज्ञापन</h2>
          <p className="admin-stat__value">
            <span className="sr-only">विज्ञापन: </span>
            {toNepaliDigits(activeAds)}
          </p>
          <p className="admin-hint">
            {activeAds
              ? "गृहपृष्ठको हिरो सेक्सनमा सक्रिय विज्ञापन देखिन्छ।"
              : "अहिले कुनै सक्रिय विज्ञापन छैन।"}
          </p>
          <Link 
            className="btn btn--tint" 
            href="/admin/ads"
            aria-label="व्यवस्थापन गर्नुहोस् - विज्ञापन व्यवस्थापन पृष्ठमा जानुहोस्"
          >
            व्यवस्थापन गर्नुहोस् <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
      </div>
    </>
  );
}

export default function AdminHome() {
  return (
    <Suspense 
      fallback={
        <div className="admin-stats">
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="लोड हुँदैछ..." />
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="लोड हुँदैछ..." />
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="लोड हुँदैछ..." />
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="लोड हुँदैछ..." />
        </div>
      }
    >
      <Overview />
    </Suspense>
  );
}
