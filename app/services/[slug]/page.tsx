import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ComingSoonBadge } from "../../_components/coming-soon-badge";
import { PageHero } from "../../_components/page-hero";
import { Process } from "../../_components/process";
import { CtaBand } from "../../_components/reviews";
import { serviceDetails, services } from "../../data";
import { absUrl, breadcrumbLd, jsonLdHtml, pageMeta, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({
    title: s.title.endsWith("Services") ? s.title : `${s.title} Services in Thane`,
    description: `${s.text} ${s.points.join(", ")} — by Ashwini Singh and Associates, Chartered Accountants.`,
    path: `/services/${s.slug}`,
  });
}

type Params = PageProps<"/services/[slug]">["params"];

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <>
      <Suspense fallback={<ServiceFallback />}>
        <ServiceContent params={params} />
      </Suspense>
      <Process />
      <CtaBand />
    </>
  );
}

function ServiceFallback() {
  return (
    <div aria-busy="true">
      <section className="border-b border-navy/10 bg-sand">
        <div className="wrap py-14 sm:py-20 lg:py-24">
          <p className="eyebrow mb-6">Service</p>
          <div className="h-12 max-w-xl animate-pulse rounded-md bg-navy/10 sm:h-14" />
          <div className="mt-6 h-5 max-w-2xl animate-pulse rounded bg-navy/10" />
        </div>
      </section>
      <section className="wrap py-16 sm:py-24 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="h-8 w-40 animate-pulse rounded bg-navy/10" />
            <div className="h-4 w-full animate-pulse rounded bg-navy/10" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-navy/10" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-navy/10" />
          </div>
          <div className="h-56 animate-pulse rounded-xl bg-navy/10 lg:col-span-4 lg:col-start-9" />
        </div>
      </section>
    </div>
  );
}

async function ServiceContent({ params }: { params: Params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();

  const others = services.filter((s) => s.slug !== slug);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: detail.intro,
      url: absUrl(`/services/${service.slug}`),
      provider: { "@id": `${siteUrl}/#firm` },
      areaServed: { "@type": "Country", name: detail.areaServed ?? "India" },
      audience: detail.whoFor.map((a) => ({ "@type": "Audience", audienceType: a })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.title,
        itemListElement: detail.includes.map((i) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: i },
        })),
      },
    },
    breadcrumbLd([
      { name: "Services", path: "/services" },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(ld)} />
      <PageHero
        eyebrow="Service"
        title={service.title}
        text={service.text}
        badge={service.comingSoon ? <ComingSoonBadge /> : undefined}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      />

      <section className="wrap py-16 sm:py-24 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className="lg:col-span-7">
            {service.comingSoon && (
              <div className="mb-12 flex flex-col gap-4 rounded-xl border border-gold/50 bg-gold/10 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold-light">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 19c1.5-4.5 4.5-9 9-12.5 2-1.5 4-2.5 6-3-.5 2-1.5 4-3 6C13.5 14 9 17 5 19z" />
                    <path d="M9 15l-3-3M5 19l-1.5 1.5" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-lg font-bold">Launching very soon</h2>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-body">
                    We are building our UK accounting team now. Register your interest and we will contact you as soon as we start taking on work.
                  </p>
                </div>
              </div>
            )}
            <h2 className="h2">Overview</h2>
            <p className="mt-6 text-lg leading-[1.7] text-slate-body">{detail.intro}</p>

            <h3 className="mt-12 text-xl font-bold">What is included</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {detail.includes.map((i) => (
                <li key={i} className="flex gap-3 border-t border-navy/10 pt-3 text-[15px] leading-relaxed">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {i}
                </li>
              ))}
            </ul>

            {detail.highlights?.map((h) => (
              <div key={h.title} className="mt-12">
                <h3 className="text-xl font-bold">{h.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-body">{h.text}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 rounded-xl border-2 border-gold/60 bg-white px-6 py-5">
                  {h.items.map((i) => (
                    <li key={i} className="text-[15px] font-semibold">{i}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h3 className="mt-12 text-xl font-bold">Who it is for</h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {detail.whoFor.map((w) => (
                <li key={w} className="rounded-full border border-gold/50 bg-white px-4 py-2 text-sm font-medium text-gold-ink">
                  {w}
                </li>
              ))}
            </ul>
          </div>

          <aside data-reveal className="lg:col-span-4 lg:col-start-9">
            <div className="sticky top-28 flex flex-col gap-6">
              <div className="rounded-xl bg-navy p-8 text-white">
                {service.comingSoon ? (
                  <>
                    <ComingSoonBadge onDark className="mb-4" />
                    <h3 className="font-serif text-2xl font-semibold">Be first in line for {service.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/75">Register your interest and we will reach out the moment we launch.</p>
                    <Link href="/contact" className="btn btn-gold mt-6 w-full">Register your interest</Link>
                  </>
                ) : (
                  <>
                    <h3 className="font-serif text-2xl font-semibold">Talk to a CA about {service.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/75">Free first call. We reply within one working day.</p>
                    <Link href="/contact" className="btn btn-gold mt-6 w-full">Book a Consultation</Link>
                  </>
                )}
              </div>
              <div className="rounded-xl border border-navy/10 bg-white p-6">
                <h3 className="text-sm font-bold tracking-[0.16em] text-slate-body">OTHER SERVICES</h3>
                <ul className="mt-4 flex flex-col">
                  {others.map((o) => (
                    <li key={o.slug} className="border-t border-navy/10 first:border-0">
                      <Link href={`/services/${o.slug}`} className="flex items-center justify-between gap-3 py-3 text-[15px] font-medium hover:text-gold-ink">
                        <span className="flex flex-wrap items-center gap-2">
                          {o.title}
                          {o.comingSoon && <ComingSoonBadge size="sm" />}
                        </span>
                        <span aria-hidden="true" className="text-gold-mid">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
