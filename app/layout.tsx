import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "./_components/contact-footer";
import { Header } from "./_components/header";
import { ScrollEffects } from "./_components/scroll-effects";
import { services } from "./data";
import { firm, jsonLdHtml, siteUrl } from "@/lib/seo";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the real domain so canonical, sitemap and share-card URLs are absolute.
  metadataBase: new URL(siteUrl),
  applicationName: firm.name,
  title: {
    default: firm.homeTitle,
    template: "%s | Ashwini Singh and Associates",
  },
  description:
    "Chartered Accountants in Thane West offering audit, income tax, GST, company law, ROC compliance and Virtual CFO services for startups, MSMEs, corporates, professionals and NRIs.",
  keywords: [
    "Chartered Accountant in Thane",
    "CA firm Thane West",
    "audit firm Thane",
    "income tax filing Thane",
    "GST registration and returns",
    "company incorporation",
    "ROC compliance",
    "Virtual CFO",
    "NRI taxation",
  ],
  authors: [{ name: firm.name }],
  creator: firm.name,
  publisher: firm.name,
  category: "Accounting",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    siteName: firm.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: firm.defaultImage, alt: firm.name }],
  },
  twitter: { card: "summary_large_image" },
};

const firmLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${siteUrl}/#firm`,
  name: firm.name,
  description: "Chartered Accountants offering audit, tax, GST, company law and Virtual CFO services.",
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  image: `${siteUrl}${firm.defaultImage}`,
  telephone: firm.phone,
  email: firm.email,
  priceRange: "₹₹",
  address: { "@type": "PostalAddress", ...firm.address },
  hasMap: firm.mapsUrl,
  areaServed: [
    { "@type": "City", name: "Thane" },
    { "@type": "City", name: "Mumbai" },
    { "@type": "City", name: "Navi Mumbai" },
    { "@type": "Country", name: "India" },
  ],
  founder: { "@type": "Person", name: "Ashwini Santosh Singh", jobTitle: "Founder-Proprietor" },
  knowsAbout: services.map((s) => s.title),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${siteUrl}/services/${s.slug}` },
    })),
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: firm.name,
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#firm` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml([firmLd, websiteLd])} />
        <div className="overflow-x-clip">
          <div id="scroll-progress" aria-hidden="true" />
          <ScrollEffects />
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
