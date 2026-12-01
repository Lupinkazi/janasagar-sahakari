import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PublicChrome } from "./PublicChrome";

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
        {/* Preload critical images for better LCP */}
        <link rel="preload" as="image" href="/hero bg.webp" />
        <link rel="preload" as="image" href="/about_us_bg.webp" />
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
          <SiteFooter />
        </PublicChrome>
      </body>
    </html>
  );
}
