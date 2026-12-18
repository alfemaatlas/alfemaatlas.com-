import type { Metadata } from "next";
import { company } from "@/lib/site";
import { PageHero } from "@/components/Blocks";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { alternates: { canonical: "/contact" },
  title: "Contact us",
  description: "Call or message Alfema Atlas Ltd in Manchester for same-day courier and UK van delivery.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk."
        lead="Questions, quotes or regular work: call us, or send a message and we will reply by email."
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-line bg-mist p-6 sm:p-7">
                <p className="eyebrow text-gold-ink">Phone</p>
                <div className="mt-3 space-y-2">
                  {company.phones.map((p) => (
                    <p key={p.href}>
                      <a href={p.href} className="font-display text-[19px] font-bold text-navy hover:text-gold-ink transition-colors tabular-nums">
                        {p.label}
                      </a>
                    </p>
                  ))}
                </div>

                <p className="eyebrow text-gold-ink mt-7">Email</p>
                <p className="mt-2">
                  <a href={`mailto:${company.email}`} className="link text-[15px]">
                    {company.email}
                  </a>
                </p>

                <p className="eyebrow text-gold-ink mt-7">Based in</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">Manchester</p>

                <p className="eyebrow text-gold-ink mt-7">Coverage</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">England, Scotland and Wales</p>

                <p className="eyebrow text-gold-ink mt-7">Registered office</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{company.office}</p>

                <p className="eyebrow text-gold-ink mt-7">Company number</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted tabular-nums">{company.number} ({company.registeredIn})</p>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 text-[14.5px] leading-relaxed text-muted">
                For a price, the{" "}
                <a href="/quote" className="link">quote page</a> is quickest: it gives an instant guide price and sends us all the details we need.

              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
