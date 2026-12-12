import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { getAdminSession } from "@/lib/server/auth";
import { orgName } from "../site-data";
import { LoginForm } from "./LoginForm";
import "../admin/admin.css";

export const metadata: Metadata = {
  title: "प्रशासक लगइन | जनसागर सहकारी",
  robots: { index: false, follow: false },
};

// Someone who is already signed in goes straight to the panel.
async function RedirectIfSignedIn() {
  if (await getAdminSession()) redirect("/admin");
  return null;
}

export default function LoginPage() {
  return (
    <main className="login-page" id="main">
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      <section className="login-card" aria-labelledby="login-heading">
        <header className="login-card__header">
          <div className="login-card__brand">
            <Image alt="" className="login-card__logo" height={64} src="/janasagar_logo.webp" width={64} />
            <span>{orgName}</span>
          </div>
          <Link className="login-page__back" href="/">
            ← वेबसाइटमा फर्कनुहोस्
          </Link>
          <h1 id="login-heading">प्रशासक लगइन</h1>
          <p className="login-card__lead">सामग्री व्यवस्थापन गर्न आफ्नो इमेल र पासवर्ड प्रयोग गर्नुहोस्।</p>
        </header>
        <LoginForm />
        <p className="login-card__note">
          <ShieldCheck aria-hidden size={16} />
          अधिकृत व्यक्तिका लागि मात्र। धेरै पटक गलत प्रयास भएमा लगइन केही समय रोकिन्छ।
        </p>
      </section>
    </main>
  );
}
