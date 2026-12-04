import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "../../_components/page-hero";
import { RocChecklist } from "../../_components/roc-checklist";
import { CtaBand } from "../../_components/reviews";

export const metadata: Metadata = pageMeta({
  title: "ROC Annual Compliance Checklist — Private Limited Company",
  description:
    "Every annual ROC / MCA filing for a private limited company — AOC-4, MGT-7, ADT-1, DPT-3, DIR-3 KYC and more — with due dates worked out from your AGM date.",
  path: "/resources/roc-checklist",
});

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="ROC checklist"
        title="ROC annual compliance checklist & calendar"
        text="For a private limited company. Pick your financial year and AGM date to get exact due dates, tick items off as you file, and see what a late filing costs."
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "ROC checklist" }]}
      />
      <RocChecklist />
      <CtaBand />
    </>
  );
}
