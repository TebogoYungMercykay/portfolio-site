import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, BRAND, SOCIAL, CONTACT, PAGE_SEO, buildKeywords } from "@/lib/seo";
import { themeBootScript } from "@/lib/theme";
import { poppins, montserrat, mono } from "./fonts";
import SiteBackdrop from "@/components/ui/SiteBackdrop";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import "boxicons/css/boxicons.min.css";
import "./globals.css";

const homeSEO = PAGE_SEO.home;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: BRAND.title,
    template: `%s | ${BRAND.name}`,
  },
  description: homeSEO.description,
  keywords: buildKeywords(homeSEO),
  authors: [{ name: BRAND.name, url: SITE_URL }],
  creator: BRAND.name,
  publisher: BRAND.name,
  alternates: {
    canonical: "/",
    languages: { "en-ZA": "/", en: "/" },
  },
  openGraph: {
    type: "profile",
    locale: "en_ZA",
    alternateLocale: ["en_US", "en_GB"],
    url: "/",
    siteName: BRAND.name,
    title: homeSEO.ogTitle,
    description: homeSEO.ogDescription,
    firstName: "Sello",
    lastName: "Selepe",
    username: BRAND.shortName,
  },
  twitter: {
    card: "summary_large_image",
    site: SOCIAL.twitter,
    creator: SOCIAL.twitter,
    title: homeSEO.ogTitle,
    description: homeSEO.ogDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: BRAND.faviconUrl, type: "image/png" }],
    apple: [{ url: BRAND.faviconUrl, sizes: "180x180", type: "image/png" }],
    shortcut: BRAND.faviconUrl,
  },
  manifest: "/site.webmanifest",
  formatDetection: { telephone: false, email: false, address: false },
  category: "technology",
  other: {
    "application-name": BRAND.name,
    "apple-mobile-web-app-title": BRAND.name,
    "geo.region": `${CONTACT.location.country}-GP`,
    "geo.placename": CONTACT.location.display,
    "geo.position": `${CONTACT.location.latitude};${CONTACT.location.longitude}`,
    ICBM: `${CONTACT.location.latitude}, ${CONTACT.location.longitude}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06090d" },
    { media: "(prefers-color-scheme: light)", color: "#eef2f5" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-ZA"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${montserrat.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body id="top">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteBackdrop />
        <Header />
        {children}
        <Footer />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
