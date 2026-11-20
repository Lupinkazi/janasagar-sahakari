"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Renders the public site header/footer everywhere except the sign-in page and admin panel. */
export function PublicChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminArea = pathname === "/login" || pathname === "/admin" || pathname.startsWith("/admin/");
  return isAdminArea ? null : children;
}
