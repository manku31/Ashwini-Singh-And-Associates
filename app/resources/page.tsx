import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "../_components/page-hero";
import { Articles, Faqs } from "../_components/resources";
import { CtaBand } from "../_components/reviews";

export const metadata: Metadata = pageMeta({
  title: "Resources",
  description:
    "Free tools and guides on tax, GST and company compliance: a compliance calendar, an income tax calculator and an ROC checklist.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Insights and guides, made readable"
        text="Practical notes on tax, GST and compliance — plus answers to the questions clients ask us most."
        crumbs={[{ label: "Resources" }]}
      />
      <Articles heading={false} />
      <Faqs />
      <CtaBand />
    </>
  );
}
