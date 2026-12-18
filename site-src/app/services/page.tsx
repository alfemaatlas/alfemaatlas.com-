import type { Metadata } from "next";
import Link from "next/link";
import { company, priceFactors, services } from "@/lib/site";
import { CtaPanel, PageHero, SectionHead } from "@/components/Blocks";
import VanLineup from "@/components/VanLineup";
import Faq from "@/components/Faq";
import { ArrowRight, Check, Phone } from "@/components/Icons";

export const metadata: Metadata = { alternates: { canonical: "/services" },
  title: "Services and van sizes",
  description:
    "Same-day courier, planned multi-drop, and contract van delivery from Manchester across mainland Britain, with five dedicated van sizes.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Dedicated van delivery across mainland Britain."
        lead="Every job goes straight from collection to delivery in its own van, planned around live traffic with a fixed price confirmed up front."
        image="/images/editorial-motorway.jpg"
        imageAlt="Deep navy commercial delivery van travelling along a British motorway at golden hour"
        actions={
          <>
            <Link href="/quote" className="btn btn-gold">
              Get a firm quote
              <ArrowRight />
            </Link>
            <a href={company.phones[0].href} className="btn btn-ghost-dark">
              <Phone className="text-gold-2" />
              {company.phones[0].label}
            </a>
          </>
        }
      />

      {/* Detailed services with editorial photography */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap space-y-20">
          {services.map((s, i) => (
            <div
              key={s.id}
              id={s.id}
              className="grid gap-10 border-t border-line pt-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:items-center"
            >
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="overflow-hidden rounded-2xl border border-line bg-studio">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.alt} className="aspect-[16/10] w-full object-cover" />
                </div>
              </div>
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="eyebrow text-gold-ink">0{i + 1} · Service</p>
                <h2 className="display mt-2.5 text-[clamp(1.75rem,3vw,2.45rem)] font-bold text-navy">
                  {s.name}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-muted">{s.detail}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15px] text-ink">
                      <Check className="mt-1 shrink-0 text-gold" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Link href="/quote" className="btn btn-navy">
                    Quote this service
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Navy Fleet Lineup */}
      <section id="vans" className="bg-deep py-20 text-white sm:py-28">
        <div className="wrap">
          <SectionHead
            tone="dark"
            eyebrow="Our fleet"
            title="Five van sizes, from small parcels to full loads."
            lead="Compare load length, payload, and per-mile guide rates across our dedicated van classes."
          />
          <div className="mt-10">
            <VanLineup tone="dark" />
          </div>
        </div>
      </section>

      {/* Pricing factors on cool mist */}
      <section className="bg-mist py-20 sm:py-24 border-b border-line">
        <div className="wrap">
          <SectionHead
            eyebrow="Clear pricing"
            title="What goes into a confirmed quote."
            lead="We show every cost up front before you book, with nothing added later unless the job changes."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {priceFactors.map((pf, idx) => (
              <div key={pf.title} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
                <span className="font-display text-[12px] font-bold text-gold-ink tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="display mt-2 text-[19px] font-bold text-navy">{pf.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{pf.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-gold-ink">FAQs</p>
              <h2 className="display mt-2.5 text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-navy">
                Questions about booking.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <Faq />
            </div>
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
