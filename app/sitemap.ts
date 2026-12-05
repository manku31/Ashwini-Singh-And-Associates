import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { absUrl } from "@/lib/seo";
import { reviewSummary } from "@/lib/store";
import { services } from "./data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, reviews] = await Promise.all([getAllPosts(), reviewSummary()]);
  const latestPost = posts.map((p) => p.date).sort().at(-1);

  const pages: MetadataRoute.Sitemap = [
    { url: absUrl("/"), lastModified: reviews?.latest, changeFrequency: "weekly", priority: 1 },
    { url: absUrl("/about"), changeFrequency: "monthly", priority: 0.8 },
    { url: absUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: absUrl("/contact"), changeFrequency: "yearly", priority: 0.8 },
    { url: absUrl("/blog"), lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: absUrl("/resources"), changeFrequency: "monthly", priority: 0.7 },
    { url: absUrl("/resources/compliance-calendar"), changeFrequency: "monthly", priority: 0.8 },
    { url: absUrl("/resources/tax-calculator"), changeFrequency: "yearly", priority: 0.8 },
    { url: absUrl("/resources/roc-checklist"), changeFrequency: "yearly", priority: 0.7 },
  ];

  return [
    ...pages,
    ...services.map((s) => ({
      url: absUrl(`/services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: absUrl(`/blog/${p.slug}`),
      lastModified: p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
