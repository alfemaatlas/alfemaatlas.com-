import Link from "next/link";
import { company, reasons, services, steps } from "@/lib/site";
import GuidePrice from "@/components/GuidePrice";
import VanLineup from "@/components/VanLineup";
import Faq from "@/components/Faq";
import { CtaPanel, SectionHead } from "@/components/Blocks";
import { ArrowRight, Check, Phone } from "@/components/Icons";

export default function HomePage() {
  return (
    <>
      {/* 1. Full-bleed Photographic Hero */}
      <section className="relative flex min-h-[90vh] min-h-[680px] flex-col justify-between overflow-hidden bg-midnight text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-van.jpg"
          alt="Navy long-wheelbase delivery van parked outside a logistics building at dawn"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
        />
        {/* Refined directional scrim: dark on left for crisp type, clear on right for the van */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071024]/92 via-[#0b1838]/74 to-[#0b1838]/18"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#071024]/90 to-transparent"
          aria-hidden="true"
        />

        {/* Hero main copy */}
        <div className="wrap relative flex flex-1 items-center pt-[130px] pb-16 sm:pt-[152px] sm:pb-20">
          <div className="max-w-[620px]">
            <p className="eyebrow text-gold-2">Manchester hub · Mainland UK delivery</p>
            <h1 className="display mt-4 text-[clamp(2.55rem,5.4vw,4.35rem)] font-extrabold text-white">
              Dedicated UK vans. Delivered direct.
            </h1>
            <p className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-white/82 sm:text-[18px]">
              Alfema Atlas Ltd collects from your door and drives straight to the destination in a dedicated van. No depot stops, no transfers, and a fixed price agreed before we book.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/quote" className="btn btn-gold">
                Get a firm quote
                <ArrowRight />
              </Link>
              <a href={company.phones[0].href} className="btn btn-ghost-dark">
                <Phone className="text-gold-2" />
                {company.phones[0].label}
              </a>
            </div>
          </div>
        </div>

        {/* Architectural bottom hairline strip */}
        <div className="relative border-t border-white/12 bg-[#071024]/55 backdrop-blur-sm">
          <div className="wrap grid grid-cols-2 gap-x-6 gap-y-4 py-5 lg:grid-cols-4">
            {reasons.map((r, idx) => (
              <div key={r.title} className="flex items-start gap-3">
                <span className="mt-0.5 font-display text-[11px] font-bold text-gold-2 tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <p className="font-display text-[13.5px] font-semibold text-white">{r.title}</p>
                  <p className="mt-0.5 hidden text-[12.5px] leading-snug text-white/65 sm:block">{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. White Band: Interactive Guide Price Calculator */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:pt-2">
              <p className="eyebrow text-gold-ink">Transparent rates</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3.2vw,2.55rem)] font-bold text-navy">
                Check a guide price in seconds.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Every job is priced on road miles and the size of van your load needs, rounded to the nearest £5. Send us the postcodes and we confirm the exact fixed price before anything is booked.
              </p>
              <div className="mt-6 border-t border-line pt-5 text-[14px] text-muted space-y-2">
                <p>
                  <strong className="font-semibold text-navy">Minimum charge:</strong> £50 excl. VAT
                </p>
                <p>
                  <strong className="font-semibold text-navy">Extra drops:</strong> £20 per additional stop
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <GuidePrice />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Cool Mist Band: Photographic Services Editorial Grid */}
      <section className="bg-mist py-20 sm:py-24 border-y border-line/70">
        <div className="wrap">
          <SectionHead
            eyebrow="Courier services"
            title="One dedicated van for every kind of job."
            lead="From urgent same-day consignments to planned multi-drop routes and regular contract work across England, Scotland and Wales."
            action={
              <Link href="/services" className="btn btn-ghost-light">
                Explore all services
                <ArrowRight />
              </Link>
            }
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {services.map((s, idx) => (
              <article
                key={s.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_20px_44px_-22px_rgba(16,32,64,0.18)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-studio">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={s.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-deep/85 px-3 py-1 font-display text-[11px] font-bold tracking-wider text-gold-2 backdrop-blur-sm tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="display text-[21px] font-bold text-navy">{s.name}</h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{s.summary}</p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-4">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-[13.5px] text-ink">
                          <Check className="mt-0.5 shrink-0 text-gold" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-2">
                    <Link href={`/services#${s.id}`} className="link text-[14px]">
                      Service details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Deep Navy Band: Interactive Photorealistic Fleet Showcase */}
      <section id="fleet" className="bg-deep py-20 text-white sm:py-28">
        <div className="wrap">
          <SectionHead
            tone="dark"
            eyebrow="Fleet line-up"
            title="Five van sizes, matched to your load."
            lead="Choose a vehicle below to inspect load length, payload capacity, and guide rate per mile."
          />
          <div className="mt-10">
            <VanLineup tone="dark" />
          </div>
        </div>
      </section>

      {/* 5. White Band: How It Works + Editorial Dispatch Photograph */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-line bg-mist">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial-dispatch.jpg"
                  alt="Neatly wrapped pallets and parcels staged at a clean UK loading bay beside a dark navy delivery van"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex items-center justify-between px-5 py-3.5 text-[12.5px] text-muted">
                  <span>Direct door-to-door dispatch</span>
                  <span className="font-display font-semibold text-navy">Mainland GB</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-ink">How a booking works</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3.3vw,2.65rem)] font-bold text-navy">
                Simple from first message to signed delivery.
              </h2>
              <ol className="mt-8 divide-y divide-line border-y border-line">
                {steps.map((step, i) => (
                  <li key={step.title} className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                    <span className="font-display text-[13px] font-bold text-gold-ink tabular-nums sm:col-span-2">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-[17px] font-bold text-navy sm:col-span-4">
                      {step.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-muted sm:col-span-6">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Cool Mist Band: For Business & Driver Careers Photographic Split */}
      <section className="bg-mist py-20 sm:py-24 border-y border-line/70">
        <div className="wrap">
          <div className="grid gap-7 lg:grid-cols-2">
            {/* For Business */}
            <article className="overflow-hidden rounded-2xl border border-line bg-white flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-studio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial-business.jpg"
                  alt="Navy delivery vans at warehouse loading bays"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="eyebrow text-gold-ink">For business</p>
                  <h3 className="display mt-2 text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-navy">
                    Contract routes, overflow capacity and account terms.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    Whether you need a daily van or occasional overflow support for your own fleet, we keep booking, communication and invoicing straightforward.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/business" className="btn btn-navy">
                    Business accounts
                    <ArrowRight />
                  </Link>
                  <Link href="/contact?topic=regular" className="btn btn-ghost-light">
                    Talk to us
                  </Link>
                </div>
              </div>
            </article>

            {/* Driver Jobs */}
            <article className="overflow-hidden rounded-2xl border border-line bg-white flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-studio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial-driver.jpg"
                  alt="Van driver holding a delivery tablet beside a navy van"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="eyebrow text-gold-ink">Driver jobs</p>
                  <h3 className="display mt-2 text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-navy">
                    Drive with Alfema Atlas across the UK.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    We work with reliable owner-drivers and self-employed courier drivers with clean vans, valid insurance and a professional approach at every collection and drop.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/careers" className="btn btn-navy">
                    Apply as a driver
                    <ArrowRight />
                  </Link>
                  <Link href="/contact" className="btn btn-ghost-light">
                    Ask a question
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. White Band: FAQs */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-gold-ink">Common questions</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3vw,2.4rem)] font-bold text-navy">
                Straight answers before you book.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-muted">
                Need something specific such as timed access, tail-lift requirements or multi-site collections? Call us directly on{" "}
                <a href={company.phones[0].href} className="link tabular-nums">
                  {company.phones[0].label}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <Faq />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Navy CTA Band */}
      <CtaPanel />
    </>
  );
}
