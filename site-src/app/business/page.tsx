import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/site";
import { CtaPanel, PageHero, SectionHead } from "@/components/Blocks";
import { ArrowRight, Check } from "@/components/Icons";

export const metadata: Metadata = { alternates: { canonical: "/business" },
  title: "Business delivery, contract routes and overflow capacity",
  description:
    "Regular routes for your business, and extra vans for courier and logistics companies when their own fleet is full.",
};

const ways = [
  { title: "Regular routes", body: "Daily or weekly collections and deliveries on agreed routes, with the same standards every time." },
  { title: "Overflow and subcontract", body: "We take on jobs for courier companies and logistics firms, including through Courier Exchange, when you need another van." },
  { title: "Retail and e-commerce", body: "Store transfers, stock moves, timed deliveries and returns, planned around your opening hours." },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="For business"
        title="Reliable van capacity when you need it."
        lead="Regular routes for your business, and extra vans for courier and logistics companies when their own fleet is full."
        image="/images/editorial-business.jpg"
        imageAlt="Navy delivery vans at warehouse loading bays"
        actions={
          <>
            <Link href="/contact?topic=regular" className="btn btn-gold">
              Discuss your requirements
              <ArrowRight />
            </Link>
            <Link href="/quote" className="btn btn-ghost-dark">
              Get a quote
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
              <p className="eyebrow text-gold-ink">What you can expect</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-navy">
                Our driver and van model.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                We are building a team of directly employed drivers using company-provided vans, rather than relying only on self-employed couriers. That means trained, accountable people and well-maintained vans on your work.
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[15px] text-ink">
                <li className="flex items-start gap-3">
                  <Check className="mt-1 shrink-0 text-gold" />
                  <span><strong className="font-semibold text-navy">Clear quotes</strong> worked out from the actual route, with extras listed.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 shrink-0 text-gold" />
                  <span><strong className="font-semibold text-navy">Realistic timings</strong> from live-traffic planning, including the drive to your collection.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 shrink-0 text-gold" />
                  <span><strong className="font-semibold text-navy">One point of contact:</strong> call{" "}
                    <a href={company.phones[0].href} className="link tabular-nums">{company.phones[0].label}</a> or email{" "}
                    <a href={`mailto:${company.email}`} className="link">{company.email}</a>.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-1 shrink-0 text-gold" />
                  <span><strong className="font-semibold text-navy">Account terms</strong> can be agreed for regular customers.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24 border-y border-line/70">
        <div className="wrap">
          <SectionHead
            eyebrow="Ways we work together"
            title="How we work with businesses."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ways.map((p, idx) => (
              <div key={p.title} className="rounded-2xl border border-line bg-white p-7">
                <span className="font-display text-[12px] font-bold text-gold-ink tabular-nums">0{idx + 1}</span>
                <h3 className="display mt-2 text-[20px] font-bold text-navy">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
