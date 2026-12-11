import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { listAds } from "@/lib/server/content";
import { AdsManager } from "./AdsManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "विज्ञापन" };

async function Ads() {
  await requireAdmin();
  return <AdsManager ads={await listAds()} />;
}

export default function AdminAdsPage() {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Ads />
    </Suspense>
  );
}
