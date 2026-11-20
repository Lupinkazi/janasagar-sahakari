import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { listNotices } from "@/lib/server/content";
import { NoticesManager } from "./NoticesManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "सूचना / स्लाइडर" };

async function Notices() {
  await requireAdmin();
  return <NoticesManager notices={await listNotices()} />;
}

export default function AdminNoticesPage() {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Notices />
    </Suspense>
  );
}
