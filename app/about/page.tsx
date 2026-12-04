import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { About } from "../_components/about";
import { PageHero } from "../_components/page-hero";
import { Process } from "../_components/process";
import { CtaBand } from "../_components/reviews";
import { WhyUs } from "../_components/services";
import { Team } from "../_components/team";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description:
    "Meet Ashwini Singh and Associates, a partner-led Chartered Accountancy practice in Thane West built on diligence, clarity and long-term client relationships.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="A practice built on diligence and trust"
        crumbs={[{ label: "About Us" }]}
      />
      <About showMore={false} />
      <Team />
      <WhyUs />
      <Process />
      <CtaBand />
    </>
  );
}
