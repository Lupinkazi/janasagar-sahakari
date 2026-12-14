import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { Pagination } from "@/app/Pagination";
import { pageWindow, type PageQuery, listTestimonials } from "@/lib/server/content";
import { TestimonialsManager } from "./TestimonialsManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "अभिव्यक्ति" };

async function Testimonials({ searchParams }: PageQuery) {
  await requireAdmin();
  const window = await pageWindow("testimonials", await searchParams);
  return <>
    <TestimonialsManager testimonials={await listTestimonials(window.offset)} {...window} />
    <Pagination {...window} />
  </>;
}

export default function AdminTestimonialsPage(props: PageQuery) {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Testimonials {...props} />
    </Suspense>
  );
}
