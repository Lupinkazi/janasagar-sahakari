import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { getAdminSession } from "@/lib/server/auth";
import { LoginForm } from "./LoginForm";
import "../admin/admin.css";

export const metadata: Metadata = {
  title: "Admin sign in | Janasagar",
  robots: { index: false, follow: false },
};

// Someone who is already signed in goes straight to the panel.
async function RedirectIfSignedIn() {
  if (await getAdminSession()) redirect("/admin");
  return null;
}

export default function LoginPage() {
  return (
    <main lang="en" className="login-page" id="main">
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      <section className="login-card" aria-labelledby="login-heading">
        <header className="login-card__header">
          <div className="login-card__brand">
            <Image alt="" className="login-card__logo" height={64} src="/janasagar_logo.webp" width={64} />
            <span>Janasagar</span>
          </div>
          <Link className="login-page__back" href="/">
            ← Back to website
          </Link>
          <h1 id="login-heading">Admin sign in</h1>
          <p className="login-card__lead">Sign in to manage website content.</p>
        </header>
        <LoginForm />
        <p className="login-card__note">
          <ShieldCheck aria-hidden size={16} />
          Authorized staff only. Repeated failed attempts temporarily lock sign-in.
        </p>
      </section>
    </main>
  );
}
