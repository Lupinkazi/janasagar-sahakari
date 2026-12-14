import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { Pagination } from "@/app/Pagination";
import { pageWindow, type PageQuery, getActiveAd, listAds } from "@/lib/server/content";
import { AdsManager } from "./AdsManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "विज्ञापन" };

async function Ads({ searchParams }: PageQuery) {
  await requireAdmin();
  const window = await pageWindow("ads", await searchParams);
  const activeSlots = (await Promise.all([getActiveAd(1), getActiveAd(2)])).flatMap(ad => ad ? [ad.slot] : []);
  return <>
    <AdsManager activeSlots={activeSlots} ads={await listAds(window.offset)} />
    <Pagination {...window} />
  </>;
}

export default function AdminAdsPage(props: PageQuery) {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Ads {...props} />
    </Suspense>
  );
}
