import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, LogOut } from "lucide-react";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { AdminNav } from "./AdminNav";
import "./admin.css";

// Every admin page waits for the session check (and redirects without one),
// so instant-navigation validation doesn't apply here.
export const instant = false;

export const metadata: Metadata = {
  title: { template: "%s | प्रशासक", default: "प्रशासक | जनसागर सहकारी" },
  robots: { index: false, follow: false },
};

// The whole panel, navigation included, renders only after the session is verified.
// Each page and Server Action checks the session again on its own.
async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Image alt="" height={40} src="/janasagar_logo.jpeg" width={40} />
          <div>
            <strong>जनसागर सहकारी</strong>
            <span>प्रशासक प्यानल</span>
          </div>
        </div>
        <AdminNav />
        <div className="admin-sidebar__footer">
          <a className="admin-nav__link" href="/" rel="noopener" target="_blank">
            <ExternalLink aria-hidden size={20} />
            <span>वेबसाइट हेर्नुहोस्</span>
          </a>
          <form action="/admin/logout" method="post">
            <button className="admin-nav__link admin-nav__logout" type="submit">
              <LogOut aria-hidden size={20} />
              <span>लगआउट</span>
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
    <div className="admin-loading" role="status">
      <span className="admin-loading__spinner" aria-hidden />
      <span>प्रमाणीकरण गर्दै…</span>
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
