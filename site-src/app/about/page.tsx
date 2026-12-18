import type { Metadata } from "next";
import { company } from "@/lib/site";

const values = [
  { title: "Do what we say", body: "Clear prices, realistic collection and delivery times, and straight answers if anything changes." },
  { title: "People first", body: "We are building an employed driver team with company-provided vans: trained, accountable people on every job." },
  { title: "Long-term relationships", body: "We want to be the van company you call first, whether you send one job a year or one a day." },
];
import { CtaPanel, PageHero } from "@/components/Blocks";

export const metadata: Metadata = { alternates: { canonical: "/about" },
  title: "About us",
  description: "Alfema Atlas Ltd is a Manchester-based courier and dedicated van delivery company serving England, Scotland and Wales.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Manchester delivery company, built for the whole UK."
        lead="Alfema Atlas Ltd moves goods for businesses and people across England, Scotland and Wales, from our base in Manchester."
        image="/images/hero-van.jpg"
        imageAlt="Navy long-wheelbase delivery van parked outside a logistics building at dawn"
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow text-gold-ink">Who we are</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3vw,2.45rem)] font-bold text-navy">
                Who we are.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Alfema Atlas Ltd is a Manchester logistics company registered in England and Wales in 2026. We provide same-day courier work, planned and multi-drop deliveries, and extra van capacity for other courier and logistics companies.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                We plan every job with live traffic data and price it from the real route, so customers get realistic times and a clear price before anything is booked.
              </p>

              <dl className="mt-8 grid gap-4 border-t border-line pt-6 text-[14px] sm:grid-cols-2">
                <div>
                  <dt className="text-muted">Registered name</dt>
                  <dd className="mt-1 font-display font-semibold text-navy">{company.registeredName}</dd>
                </div>
                <div>
                  <dt className="text-muted">Company number</dt>
                  <dd className="mt-1 font-display font-semibold text-navy tabular-nums">{company.number}</dd>
                </div>
                <div>
                  <dt className="text-muted">Registered in</dt>
                  <dd className="mt-1 font-display font-semibold text-navy">{company.registeredIn}</dd>
                </div>
                <div>
                  <dt className="text-muted">Registered office</dt>
                  <dd className="mt-1 font-display font-semibold text-navy">{company.office}</dd>
                </div>
                <div>
                  <dt className="text-muted">Phone</dt>
                  <dd className="mt-1 font-display font-semibold text-navy tabular-nums">
                    {company.phones.map((ph, i) => (
                      <span key={ph.href}>{i > 0 && " · "}<a href={ph.href} className="link">{ph.label}</a></span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Email</dt>
                  <dd className="mt-1 font-display font-semibold text-navy"><a href={`mailto:${company.email}`} className="link">{company.email}</a></dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-line bg-studio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial-motorway.jpg"
                  alt="Navy van on a UK motorway at golden hour"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24 border-y border-line/70">
        <div className="wrap">
          <p className="eyebrow text-gold-ink">How we work</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {values.map((r, idx) => (
              <div key={r.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="font-display text-[12px] font-bold text-gold-ink tabular-nums">0{idx + 1}</span>
                <h3 className="display mt-2 text-[19px] font-bold text-navy">{r.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
