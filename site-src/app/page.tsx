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
            <p className="eyebrow text-gold-2">Manchester · UK-wide</p>
            <h1 className="display mt-4 text-[clamp(2.55rem,5.4vw,4.35rem)] font-extrabold text-white">
              Same-day and dedicated van delivery across the UK.
            </h1>
            <p className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-white/82 sm:text-[18px]">
              Alfema Atlas Ltd collects from your door and delivers direct in a dedicated van. Based in Manchester, delivering anywhere in England, Scotland and Wales.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/quote" className="btn btn-gold">
                Get a quote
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
              <p className="eyebrow text-gold-ink">Guide price</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3.2vw,2.55rem)] font-bold text-navy">
                Get a guide price in seconds.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Enter the miles and van size for an instant guide price, then send us the details to confirm.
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
            eyebrow="Services"
            title="What we do."
            lead="Based in Manchester, delivering anywhere in England, Scotland and Wales."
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
            eyebrow="Our vans"
            title="Five van sizes, matched to your load."
            lead="From a small van for a few boxes to an LWB for loads up to about 4 metres long. Every van model is different, so tell us the size and weight of your load and we will confirm the right van."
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
                  alt="Wrapped pallets and parcels at a loading bay beside a navy van"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex items-center justify-between px-5 py-3.5 text-[12.5px] text-muted">
                  <span>Delivered direct</span>
                  <span className="font-display font-semibold text-navy">England, Scotland and Wales</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-ink">Booking</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3.3vw,2.65rem)] font-bold text-navy">
                How it works.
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
                    Reliable van capacity when you need it.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    Regular routes for your business, and extra vans for courier and logistics companies when their own fleet is full. Account terms can be agreed for regular customers.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/business" className="btn btn-navy">
                    For business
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
                    Drive with Alfema Atlas.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    We are growing our team of directly employed van drivers in Manchester, using company-provided vans. Register your interest and we will contact you when a role that suits you comes up.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/careers" className="btn btn-navy">
                    Register your interest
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
              <p className="eyebrow text-gold-ink">Questions</p>
              <h2 className="display mt-2.5 text-[clamp(1.85rem,3vw,2.4rem)] font-bold text-navy">
                Common questions.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-muted">
                Anything else? Call us on{" "}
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
