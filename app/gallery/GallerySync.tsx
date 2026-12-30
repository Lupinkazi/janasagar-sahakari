"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function GallerySync({ revision }: { revision: string }) {
  const router = useRouter();
  useEffect(() => {
    const controller = new AbortController();
    let checking = false;
    async function check() {
      if (document.hidden || checking) return;
      checking = true;
      try {
        const response = await fetch("/api/gallery/revision", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (response.ok && await response.text() !== revision) router.refresh();
      } catch {
        // Keep the current photos while offline. Retry on the next check.
      } finally {
        checking = false;
      }
    }

    const channel = "BroadcastChannel" in window ? new BroadcastChannel("gallery") : null;
    if (channel) channel.onmessage = () => router.refresh();
    const timer = window.setInterval(check, 30000);
    document.addEventListener("visibilitychange", check);
    return () => {
      controller.abort();
      channel?.close();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [revision, router]);
  return null;
}
