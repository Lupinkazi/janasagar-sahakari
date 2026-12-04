import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PublicChrome } from "./PublicChrome";
import Link from "next/link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "जनसागर सहकारी",
  description: "सहकारीसम्बन्धी जानकारी",
  // Lets supporting browsers apply the OS text-size setting (iOS/Android) to rem sizes.
  other: { "text-scale": "scale" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ne"
      className={`${inter.variable} ${devanagari.variable} h-full antialiased`}
    >
      <head>
        {/* Preconnect to external domains if any */}
      </head>
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main">
          मुख्य सामग्रीमा जानुहोस्
        </a>
        <PublicChrome>
          <SiteHeader />
        </PublicChrome>
        <div className="flex-1">{children}</div>
        <PublicChrome>
          <section className="kym-invite" aria-labelledby="kym-invite-title">
            <div className="content-section__inner kym-invite__row">
              <h2 id="kym-invite-title">केवाईएम फाराम</h2>
              <Link className="kym-invite__link" href="/forms/kym">फाराम खोल्नुहोस्</Link>
            </div>
          </section>
          <SiteFooter />
        </PublicChrome>
      </body>
    </html>
  );
}
