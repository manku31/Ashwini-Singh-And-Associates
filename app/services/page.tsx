import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "../_components/page-hero";
import { Pillars } from "../_components/pillars";
import { CtaBand } from "../_components/reviews";
import { Services } from "../_components/services";

export const metadata: Metadata = pageMeta({
  title: "Services",
  description:
    "Audit, income tax, GST, company law, corporate finance, Virtual CFO and outsourced UK accounting services from one Chartered Accountancy firm in Thane.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Expertise across audit, tax and advisory"
        text="End-to-end accounting, assurance and advisory under one roof, so your compliance, tax and growth plans all speak to each other."
        crumbs={[{ label: "Services" }]}
      />
      <Services showAll={false} />
      <Pillars />
      <CtaBand />
    </>
  );
}
