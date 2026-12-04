import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "../../_components/page-hero";
import { ComplianceCalendar } from "../../_components/compliance-calendar";
import { CtaBand } from "../../_components/reviews";

export const metadata: Metadata = pageMeta({
  title: "Compliance Calendar FY 2026-27",
  description:
    "GST, TDS, income tax, PF, ESIC, ROC and professional tax due dates for FY 2026-27 — filter by category and month, add to your calendar.",
  path: "/resources/compliance-calendar",
});

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Compliance calendar"
        title="Your compliance calendar, month by month"
        text="Every statutory due date for FY 2026-27 in one place. Filter by category or month, add the dates to your own calendar with a 3-day reminder, or share them on WhatsApp."
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "Compliance calendar" }]}
      />
      <ComplianceCalendar />
      <CtaBand />
    </>
  );
}
