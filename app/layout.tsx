import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";
import Motion from "@/components/Motion";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE } from "@/lib/site";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";

// Self-hosted at build time (no request to Google from visitors' browsers).
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono", display: "swap" });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}/brand/amsa-mark.png`,
      slogan: SITE.tagline,
      description: SITE.description,
      foundingDate: String(SITE.founded),
      email: SITE.email,
      telephone: SITE.phones[0].href.replace("tel:", ""),
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        addressLocality: `${SITE.address.area}, ${SITE.address.city}`,
        postalCode: SITE.address.postcode,
        addressCountry: "NG",
      },
      areaServed: ["West Africa", "Central Africa"],
      sameAs: SITE.socials.map((s) => s.href),
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#site`, name: SITE.name, url: SITE.url, publisher: { "@id": `${SITE.url}/#org` } },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  alternates: { canonical: "./" },
  title: { default: "AMS Africa · Processing & packaging technology for pharma and food", template: "%s · AMS Africa" },
  description: SITE.description,
  applicationName: SITE.name,
  robots: SITE.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: "AMS Africa · German engineering. African uptime.",
    description: SITE.description,
    type: "website",
    siteName: SITE.name,
    locale: "en_NG",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "AMS Africa" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0a1117",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reduced');",
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        <Motion />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Assistant />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
