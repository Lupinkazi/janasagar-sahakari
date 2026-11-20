import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { listTestimonials } from "@/lib/server/content";
import { TestimonialsManager } from "./TestimonialsManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "अभिव्यक्ति" };

async function Testimonials() {
  await requireAdmin();
  return <TestimonialsManager testimonials={await listTestimonials()} />;
}

export default function AdminTestimonialsPage() {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Testimonials />
    </Suspense>
  );
}
