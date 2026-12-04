import type { Metadata } from "next";
import { jsonLdHtml, pageMeta } from "@/lib/seo";
import { faqs } from "../data";
import { Contact } from "../_components/contact-footer";
import { PageHero } from "../_components/page-hero";
import { Faqs } from "../_components/resources";

export const metadata: Metadata = pageMeta({
  title: "Contact Us",
  description:
    "Book a consultation with Ashwini Singh and Associates, Chartered Accountants in Thane West. Call +91 90221 10077 or send a request; we respond within one working day.",
  path: "/contact",
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqLd)} />
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your numbers"
        text="Tell us a little about what you need. We'll respond within one working day to set up a conversation."
        crumbs={[{ label: "Contact Us" }]}
      />
      <Contact />
      <Faqs />
    </>
  );
}
