import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "../../_components/page-hero";
import { TaxCalculator } from "../../_components/tax-calculator";
import { CtaBand } from "../../_components/reviews";

export const metadata: Metadata = pageMeta({
  title: "Income Tax Calculator — Old vs New Regime",
  description:
    "Compare your income tax under the old and new regimes for FY 2026-27 and see which one saves you more.",
  path: "/resources/tax-calculator",
});

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Income tax calculator"
        title="Old vs new tax regime: see which saves you more"
        text="Enter your income and deductions. We calculate your tax under both regimes and tell you which one to choose."
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "Income tax calculator" }]}
      />
      <TaxCalculator />
      <CtaBand />
    </>
  );
}
