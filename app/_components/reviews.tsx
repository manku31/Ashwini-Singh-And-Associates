import Link from "next/link";
import { SHOW_SAMPLE_LABEL, reviews } from "../data";
import { getGoogleReviews } from "@/lib/google-reviews";
import { firm } from "@/lib/seo";
import { publishedReviews } from "@/lib/store";
import { Marquee } from "./marquee";
import { ReviewCard } from "./review-card";
import { NewsletterForm } from "./newsletter-form";

const toneOrder = ["navy", "gold", "sand"] as const;

export async function Reviews() {
  const [google, own] = await Promise.all([getGoogleReviews(), publishedReviews()]);
  // Reviews added in the admin panel come first, then live Google reviews; samples only if there are neither.
  const real = [
    ...own.map((r) => ({ name: r.name, meta: r.meta, quote: r.text, rating: r.rating })),
    ...(google?.reviews ?? []),
  ];
  const isLive = real.length > 0;
  const items = isLive
    ? real.map((r, i) => ({ ...r, tone: toneOrder[i % 3] }))
    : reviews.map((r) => ({ ...r, rating: 5 }));
  // Headline score: Google's overall rating when available, otherwise the average of our own reviews.
  const score = google
    ? { rating: google.rating, count: google.count, label: "on Google Reviews" }
    : own.length > 0
      ? { rating: own.reduce((n, r) => n + r.rating, 0) / own.length, count: own.length, label: "from our clients" }
      : null;

  return (
    <section aria-labelledby="reviews-h" className="overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-2xl">
          <p className="eyebrow mb-6">Client reviews</p>
          <h2 id="reviews-h" className="h2">
            Trusted by clients <span className="font-medium italic text-gold">across India</span>
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-slate-body">
            What businesses, professionals and NRIs say about working with us.
          </p>
        </div>
        <a href={firm.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-lg border border-navy/10 bg-white px-6 py-4">
          <span className="font-serif text-4xl font-bold leading-none">{score ? score.rating.toFixed(1) : "[4.x]"}</span>
          <span className="flex flex-col gap-1 text-[13px] text-slate-body">
            <span role="img" aria-label={score ? `Rated ${score.rating.toFixed(1)} out of 5` : "Rating"} className="tracking-widest text-gold">★★★★★</span>
            <span>{score ? score.label : "on Google Reviews"} · {score ? score.count : "[n]"} review{score?.count === 1 ? "" : "s"}</span>
          </span>
        </a>
      </div>

      {/* Auto-drifts right → left; drag, swipe, trackpad, arrows and arrow keys also work. */}
      <Marquee label="Client reviews">
        {items.map((r, i) => (
          <ReviewCard key={i} review={r} sample={!isLive && SHOW_SAMPLE_LABEL} />
        ))}
      </Marquee>
    </section>
  );
}

export function CtaBand() {
  return (
    <section aria-labelledby="cta-h" className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="grid-dark absolute inset-0" />
      <div aria-hidden="true" className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full border border-gold/30" />
      <div className="wrap relative grid gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div data-reveal>
          <p className="eyebrow on-dark mb-6">Get started</p>
          <h2 id="cta-h" className="h2">
            Ready to take control of your financial future?
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/75">
            Tailored guidance on cash flow, growth and long-term profitability — from a CA who knows your numbers.
          </p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <Link href="/contact" className="btn btn-gold w-full sm:w-auto">Schedule a Consultation</Link>
            <a href="tel:+919022110077" className="btn btn-outline-light w-full sm:w-auto">Call +91 90221 10077</a>
          </div>
        </div>
        <div data-reveal className="flex flex-col justify-center rounded-xl border border-white/15 bg-white/5 p-7 sm:p-9">
          <h3 className="font-serif text-2xl font-semibold">Stay ahead with expert insights</h3>
          <p className="mb-6 mt-3 text-[15px] leading-relaxed text-white/75">
            A short monthly note on cash flow, tax, compliance and financial planning. No spam.
          </p>
          <NewsletterForm dark />
        </div>
      </div>
    </section>
  );
}
