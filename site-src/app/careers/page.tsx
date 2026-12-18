import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import DriverForm from "@/components/DriverForm";
import { Check } from "@/components/Icons";

export const metadata: Metadata = { alternates: { canonical: "/careers" },
  title: "Van driver jobs in Manchester",
  description: "Van driver jobs in Manchester with Alfema Atlas Ltd: employed roles with company-provided vans. Register your interest.",
};

const perks = [
  { title: "Employed roles", body: "We are building a team of directly employed drivers rather than relying only on self-employed couriers." },
  { title: "Company vans", body: "Our drivers use company-provided vans, so you don't need your own vehicle." },
  { title: "Planned work", body: "Jobs are planned with live traffic and realistic timings, so you're not set up to fail." },
];

const requirements = [
  "A full UK driving licence (category B)",
  "The right to work in the UK",
  "Good knowledge of UK roads, and comfortable with long distances",
  "A smartphone, and a careful, reliable approach",
  "Van driving experience is welcome but not essential",
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Driver jobs"
        title="Drive with Alfema Atlas."
        lead="We are growing our team of van drivers in Manchester. Register your interest and we will contact you when a role that suits you comes up."
        image="/images/editorial-driver.jpg"
        imageAlt="Van driver beside a navy delivery van"
      />

      <section className="bg-mist py-16 sm:py-20">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {perks.map((p, i) => (
            <div key={p.title} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
              <p className="font-display text-[13px] font-semibold text-gold-ink">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="display mt-2 text-[1.3rem] font-bold text-navy">{p.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-line bg-studio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/editorial-driver.jpg"
                  alt="Van driver holding a delivery tablet beside a navy van"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>

              <div className="mt-8 rounded-2xl border border-line bg-mist p-6 sm:p-7">
                <p className="eyebrow text-gold-ink">What we look for</p>
                <ul className="mt-4 space-y-3 text-[14.5px] text-ink">
                  {requirements.map((req) => (
                    <li key={req} className="flex items-start gap-3">
                      <Check className="mt-0.5 shrink-0 text-gold" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[13.5px] leading-relaxed text-muted">
                  This is a register of interest. We will contact you when a suitable role is available; it is not an offer of employment.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-ink">Driver jobs</p>
              <h2 className="display mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-navy">
                Register your interest.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Send your details below and we will contact you when a role that suits you comes up.
              </p>
              <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
                <DriverForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
