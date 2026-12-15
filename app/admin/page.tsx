import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GalleryHorizontal, Percent, Images, Megaphone, MessageSquareQuote, RectangleHorizontal } from "lucide-react";
import { Suspense } from "react";
import { GALLERY_CATEGORIES } from "@/lib/content/gallery-categories";
import { ratePlans } from "@/lib/content/rates";
import { requireAdmin } from "@/lib/server/auth";
import { getEnv } from "@/lib/server/env";

export const metadata: Metadata = { title: "Dashboard" };

async function Overview() {
  await requireAdmin();
  const { DB } = await getEnv();
  const [counts, categories] = await DB.batch<Record<string, string | number>>([
    DB.prepare("SELECT (SELECT COUNT(*) FROM notices) AS notices, (SELECT COUNT(*) FROM testimonials) AS testimonials, (SELECT COUNT(*) FROM ads WHERE active=1 AND slot=1) AS activeAds"),
    DB.prepare("SELECT category, COUNT(*) AS n FROM gallery_photos GROUP BY category"),
  ]);
  const { notices, testimonials, activeAds } = counts.results[0] as Record<string, number>;
  const photos = Object.fromEntries(categories.results.map(({ category, n }) => [String(category), Number(n)]));
  return (
    <>
      {/* Skip link for keyboard accessibility */}
      <a href="#main-dashboard-content" className="skip-link">
        Skip to main content
      </a>

      <header className="admin-page-header" id="main-dashboard-content">
        <div>
          <p className="eyebrow">Admin panel</p>
          <h1>Welcome</h1>
          <p>Changes you make here appear immediately on the website.</p>
        </div>
      </header>
      <div className="admin-stats" role="region" aria-label="Dashboard statistics">
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon" aria-hidden="true">
              <Megaphone size={22} />
            </span>
          </header>
          <h2 id="stat-notices">Notices & slideshow</h2>
          <p className="admin-stat__value">
            <span className="sr-only">Notices and slideshow: </span>
            {String(notices)}
          </p>
          <p className="admin-hint">Shown in the homepage slideshow and on the notices page.</p>
          <Link 
            className="btn btn--tint" 
            href="/admin/notices"
            aria-label="Manage notices"
          >
            Manage <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon admin-stat__icon--orange" aria-hidden="true">
              <Images size={22} />
            </span>
          </header>
          <h2 id="stat-gallery">Gallery photos</h2>
          <p className="admin-stat__value">
            <span className="sr-only">Gallery photos: </span>
            {String(Object.values(photos).reduce((a, b) => a + b, 0))}
          </p>
          <ul className="admin-stat__list" aria-label="Photos by category">
            {GALLERY_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <span>{c.adminLabel}</span>
                <b>{String(photos[c.slug] ?? 0)}</b>
              </li>
            ))}
          </ul>
          <Link 
            className="btn btn--tint" 
            href="/admin/gallery"
            aria-label="Manage gallery"
          >
            Manage <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon" aria-hidden="true">
              <MessageSquareQuote size={22} />
            </span>
          </header>
          <h2 id="stat-testimonials">Testimonials</h2>
          <p className="admin-stat__value">
            <span className="sr-only">Testimonials: </span>
            {String(testimonials)}
          </p>
          <p className="admin-hint">Shown on the testimonials page.</p>
          <Link 
            className="btn btn--tint" 
            href="/admin/testimonials"
            aria-label="Manage testimonials"
          >
            Manage <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon admin-stat__icon--orange" aria-hidden="true">
              <RectangleHorizontal size={22} />
            </span>
          </header>
          <h2 id="stat-ads">Ads</h2>
          <p className="admin-stat__value">
            <span className="sr-only">Ads: </span>
            {String(activeAds)}
          </p>
          <p className="admin-hint">
            {activeAds
              ? "One ad is active below the heading."
              : "No active ads."}
          </p>
          <Link 
            className="btn btn--tint" 
            href="/admin/ads"
            aria-label="Manage ads"
          >
            Manage <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon" aria-hidden="true"><GalleryHorizontal size={22} /></span>
          </header>
          <h2>Hero slideshow</h2>
          <p className="admin-hint">Manage the images that rotate every three seconds on the homepage.</p>
          <Link className="btn btn--tint" href="/admin/slideshow" aria-label="Manage hero slideshow">
            Manage <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </article>
        <article className="admin-card admin-stat">
          <header>
            <span className="admin-stat__icon" aria-hidden="true"><Percent size={22} /></span>
          </header>
          <h2>Interest rates</h2>
          <p className="admin-stat__value">{ratePlans.length}</p>
          <p className="admin-hint">Savings and loan plans</p>
          <Link className="btn btn--tint" href="/admin/rates" aria-label="Manage interest rates">
            Manage <ArrowRight aria-hidden="true" size={18} />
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
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="Loading…" />
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="Loading…" />
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="Loading…" />
          <div className="admin-card content-skeleton admin-skeleton" role="status" aria-label="Loading…" />
        </div>
      }
    >
      <Overview />
    </Suspense>
  );
}
