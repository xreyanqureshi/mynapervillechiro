import type { Metadata, Viewport } from "next";
import { Montserrat, Nunito } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBookingBar } from "@/components/layout/MobileBookingBar";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { AccessibilityWidget } from "@/components/a11y/AccessibilityWidget";
import { ReviewsProvider } from "@/components/ui/ReviewsProvider";
import { resolveReviewStats } from "@/lib/reviews";
import { Analytics } from "@vercel/analytics/react";

// Montserrat — friendly geometric headings (matches the existing FCW brand).
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["500", "600", "700", "800"],
});

// Nunito — warm, rounded, friendly and highly readable body text.
const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Chiropractic & Rehab in Naperville, IL`,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "Naperville chiropractor",
    "chiropractic and rehab Naperville",
    "dry needling Naperville",
    "myofascial release",
    "sciatica treatment Naperville",
    "Dr. Tushar Rawalji",
  ],
  authors: [{ name: SITE.doctor.name }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#1B2E3A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Live Google rating + count (auto-updates as reviews are posted) when
  // GOOGLE_PLACES_API_KEY is set; otherwise a safe fallback with no numbers.
  const reviewStats = await resolveReviewStats();

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${nunito.variable}`}
      // Reserve space for the announcement bar on first paint; the bar keeps it in sync.
      style={{ "--ann-h": SITE.announcement.show ? "2.5rem" : "0px" } as React.CSSProperties}
    >
      <body className="min-h-dvh font-sans antialiased">
        {/* Re-apply saved accessibility preferences before paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var p=JSON.parse(localStorage.getItem('fcw-a11y')||'{}');var e=document.documentElement;if(p.text)e.setAttribute('data-a11y-text',String(p.text));if(p.contrast)e.setAttribute('data-a11y-contrast','on');if(p.font)e.setAttribute('data-a11y-font','on');if(p.links)e.setAttribute('data-a11y-links','on');if(p.cursor)e.setAttribute('data-a11y-cursor','on');if(p.motion)e.setAttribute('data-a11y-motion','off');}catch(e){}})();",
          }}
        />
        <JsonLd data={[localBusinessJsonLd(), websiteJsonLd()]} />

        <ReviewsProvider value={reviewStats}>
          {SITE.announcement.show && <AnnouncementBar />}

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-stone-50"
          >
            Skip to content
          </a>

          <Header />
          <main id="main" className="pb-16 lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileBookingBar />
        </ReviewsProvider>

        <Analytics />

        {/* Self-hosted accessibility widget — floating button + options panel on
            every page. No account, no third-party script. */}
        <AccessibilityWidget />
      </body>
    </html>
  );
}
