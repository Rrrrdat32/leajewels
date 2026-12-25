import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { BackToTop } from "@/components/BackToTop";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "LEA | Curated Luxury Jewelry & Gift Guide",
    template: "%s | LEA Jewels",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: "LEA Jewels",
    title: "LEA | Curated Luxury Jewelry & Gift Guide",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

const siteLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": site.url + "/#organization",
    name: "LEA Jewels",
    url: site.url,
    logo: site.url + "/icon.svg",
    description: site.description,
    parentOrganization: { "@type": "Organization", name: site.group.name, url: site.group.url },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": site.url + "/#website",
    name: "LEA Jewels",
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": site.url + "/#organization" },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen">
        <JsonLd data={siteLd} />
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
