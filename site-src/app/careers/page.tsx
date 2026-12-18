import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import DriverForm from "@/components/DriverForm";
import { Check } from "@/components/Icons";

export const metadata: Metadata = { alternates: { canonical: "/careers" },
  title: "Driver jobs",
  description: "Drive with Alfema Atlas Ltd as a self-employed courier or owner-driver across the UK.",
};

const requirements = [
  "Full UK driving licence",
  "Clean, well-maintained commercial van (Small, Midi, SWB, MWB or LWB)",
  "Valid Hire and Reward and Goods in Transit insurance",
  "Reliable timekeeping and clear communication on every job",
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Driver jobs"
        title="Drive with Alfema Atlas."
        lead="We work with dependable owner-drivers and self-employed van drivers for same-day and planned UK deliveries."
        image="/images/editorial-driver.jpg"
        imageAlt="Professional British van driver standing beside a clean navy commercial delivery van"
      />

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
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-ink">Driver application</p>
              <h2 className="display mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-navy">
                Tell us about you and your van.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Send your details below and our dispatch team will get back to you when suitable routes match your area and van size.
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
