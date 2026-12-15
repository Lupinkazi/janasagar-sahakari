import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, LogOut } from "lucide-react";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { AdminNav } from "./AdminNav";
import "./admin.css";

export const metadata: Metadata = {
  title: { template: "%s | Admin", default: "Admin | Janasagar" },
  robots: { index: false, follow: false },
};

// The whole panel, navigation included, renders only after the session is verified.
// Each page and Server Action checks the session again on its own.
async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div lang="en" className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Image alt="" height={40} src="/janasagar_logo.webp" width={40} />
          <div>
            <strong>Janasagar</strong>
            <span>Admin panel</span>
          </div>
        </div>
        <AdminNav />
        <div className="admin-sidebar__footer">
          <a className="admin-nav__link" href="/" rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={20} />
            <span>View website</span>
          </a>
          <form action="/admin/logout" method="post">
            <button className="admin-nav__link admin-nav__logout" type="submit">
              <LogOut aria-hidden size={20} />
              <span>Sign out</span>
            </button>
          </form>
        </div>
      </aside>
      <main className="admin-main" id="main">
        {children}
      </main>
    </div>
  );
}

function AdminLoading() {
  return (
    <div lang="en" className="admin-loading" role="status">
      <span className="admin-loading__spinner" aria-hidden />
      <span>Verifying session…</span>
    </div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}
