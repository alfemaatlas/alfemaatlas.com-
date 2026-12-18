import type { Metadata } from "next";
import { company, reasons } from "@/lib/site";
import { CtaPanel, PageHero } from "@/components/Blocks";

export const metadata: Metadata = { alternates: { canonical: "/about" },
  title: "About us",
  description: "Alfema Atlas Ltd is a Manchester-based courier and dedicated van delivery company serving England, Scotland and Wales.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Alfema Atlas"
        title="Direct van delivery from Manchester, across mainland Britain."
        lead="Alfema Atlas Ltd is built around a straightforward promise: one dedicated van, realistic live-traffic planning, and a clear fixed price agreed before we book."
        image="/images/hero-van.jpg"
        imageAlt="Navy long-wheelbase delivery van parked outside a logistics building at dawn"
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow text-gold-ink">How we operate</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3vw,2.45rem)] font-bold text-navy">
                No depot transfers. No vague time slots.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Traditional overnight parcel networks sort consignments through multiple hubs. When a delivery is urgent, fragile, awkwardly sized or timed, a dedicated van is faster and safer.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                From our base in Manchester we collect from your door and drive directly to the destination anywhere in England, Scotland and Wales, keeping you updated until the delivery is signed off.
              </p>

              <dl className="mt-8 grid gap-4 border-t border-line pt-6 text-[14px] sm:grid-cols-2">
                <div>
                  <dt className="text-muted">Registered company</dt>
                  <dd className="mt-1 font-display font-semibold text-navy">{company.registeredName}</dd>
                </div>
                <div>
                  <dt className="text-muted">Company number</dt>
                  <dd className="mt-1 font-display font-semibold text-navy tabular-nums">{company.number}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-muted">Registered office</dt>
                  <dd className="mt-1 font-display font-semibold text-navy">{company.office}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-line bg-studio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial-motorway.jpg"
                  alt="Deep navy Alfema Atlas van cruising along a UK motorway at golden hour"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24 border-y border-line/70">
        <div className="wrap">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, idx) => (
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
