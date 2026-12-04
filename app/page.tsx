import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { About } from "./_components/about";
import { Hero } from "./_components/hero";
import { Pillars } from "./_components/pillars";
import { Process } from "./_components/process";
import { CtaBand, Reviews } from "./_components/reviews";
import { Services, WhyUs } from "./_components/services";

export const metadata: Metadata = pageMeta({
  description:
    "Chartered Accountants in Thane West offering audit, income tax, GST, company law, ROC compliance and Virtual CFO services for startups, MSMEs, corporates, professionals and NRIs.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services limit={3} />
      <WhyUs limit={3} />
      <Pillars limit={3} />
      <Process />
      <Reviews />
      <CtaBand />
    </>
  );
}
