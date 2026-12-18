import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/site";
import { CtaPanel, PageHero, SectionHead } from "@/components/Blocks";
import { ArrowRight, Check } from "@/components/Icons";

export const metadata: Metadata = { alternates: { canonical: "/business" },
  title: "For business",
  description:
    "Contract routes, overflow van capacity and account terms for businesses, courier companies and logistics firms.",
};

const bizPoints = [
  {
    title: "Daily and weekly contract routes",
    body: "Set collection windows, familiar drivers and consistent delivery times for regular branches, depots or customers.",
  },
  {
    title: "Overflow and subcontract capacity",
    body: "Extra dedicated vans when your own fleet is at capacity, a vehicle is off the road or seasonal volume spikes.",
  },
  {
    title: "Direct communication",
    body: "Speak straight to the team planning your route, with clear collection ETAs and confirmation on delivery.",
  },
  {
    title: "Account invoicing",
    body: "Regular customers can work on agreed account terms, with job updates and delivery confirmation by phone or email.",
  },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="For business"
        title="Reliable dedicated vans for regular routes and overflow work."
        lead="We support manufacturers, wholesalers, trade suppliers, courier firms and logistics operators across mainland Britain."
        image="/images/editorial-business.jpg"
        imageAlt="Navy delivery vans at warehouse loading bays"
        actions={
          <>
            <Link href="/quote" className="btn btn-gold">
              Request a business quote
              <ArrowRight />
            </Link>
            <Link href="/contact?topic=regular" className="btn btn-ghost-dark">
              Talk to us about regular work
            </Link>
          </>
        }
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-line bg-studio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial-dispatch.jpg"
                  alt="Wrapped pallets and boxes ready for loading into a navy van"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="eyebrow text-gold-ink">How we work with businesses</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-navy">
                Built around realistic schedules and straight pricing.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Every route is planned using live traffic data so your warehouse team and end customers get realistic collection and arrival times, not guesswork.
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[15px] text-ink">
                <li className="flex items-start gap-3">
                  <Check className="mt-1 shrink-0 text-gold" />
                  <span>Five dedicated van sizes from Small Van up to 4.0 m LWB</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 shrink-0 text-gold" />
                  <span>Agreed fixed rates for regular runs and multi-drop schedules</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 shrink-0 text-gold" />
                  <span>Account terms and invoicing for regular customers</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24 border-y border-line/70">
        <div className="wrap">
          <SectionHead
            eyebrow="What to expect"
            title="Consistent service on every run."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {bizPoints.map((p, idx) => (
              <div key={p.title} className="rounded-2xl border border-line bg-white p-7">
                <span className="font-display text-[12px] font-bold text-gold-ink tabular-nums">0{idx + 1}</span>
                <h3 className="display mt-2 text-[20px] font-bold text-navy">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel
        eyebrow="Trade and contract enquiries"
        title="Talk to us about regular routes or overflow support."
        body="Tell us your usual lanes, van sizes and volumes, and we will come back with clear account rates."
      />
    </>
  );
}
