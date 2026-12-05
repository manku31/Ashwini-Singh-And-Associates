import type { Metadata } from "next";

/** The public site origin, without a trailing slash. Set NEXT_PUBLIC_SITE_URL to the real domain. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const absUrl = (path = "/") => `${siteUrl}${path === "/" ? "" : path}`;

export const firm = {
  name: "Ashwini Singh and Associates",
  homeTitle: "Ashwini Singh and Associates | Chartered Accountants in Thane — Audit, Tax & GST",
  legalType: "Chartered Accountants",
  phone: "+91-90221-10077",
  email: "info@caashwinissingh.com",
  mapsUrl: "https://maps.app.goo.gl/2zCDq7TixMmkmHZ38",
  defaultImage: "/images/about-office.jpg",
  address: {
    streetAddress: "3, Asha Co.Op. Housing Society, Charai, Thane West",
    addressLocality: "Thane",
    addressRegion: "Maharashtra",
    postalCode: "400601",
    addressCountry: "IN",
  },
};

/**
 * Metadata for one page: title, description, canonical URL, and matching
 * Open Graph / Twitter tags (Next.js does not copy the page title into og:title on its own).
 */
export function pageMeta({
  title,
  description,
  path,
  image = firm.defaultImage,
}: {
  title?: string;
  description: string;
  path: string;
  image?: string | null;
}): Metadata {
  const images = image ? [{ url: image, alt: title ?? firm.name }] : undefined;
  const shareTitle = title ?? firm.homeTitle;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: firm.name,
      locale: "en_IN",
      type: "website",
      url: path,
      title: shareTitle,
      description,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
  };
}

/** Renders a JSON-LD block; `<` is escaped so content can't break out of the script tag. */
export function jsonLdHtml(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}
