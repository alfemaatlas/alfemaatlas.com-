import Link from "next/link";
import { company } from "@/lib/site";
import { ArrowRight, Phone } from "./Icons";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt = "",
  actions,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image?: string;
  imageAlt?: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-deep pt-[128px] pb-16 sm:pt-[144px] sm:pb-20 text-white">
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071024]/95 via-[#0b1838]/85 to-[#0b1838]/60" />
        </>
      )}
      <div className="wrap relative">
        <p className="eyebrow text-gold-2">{eyebrow}</p>
        <h1 className="display mt-3 max-w-3xl text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold text-white">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-white/78">{lead}</p>
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  tone = "light",
  action,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  action?: React.ReactNode;
}) {
  const isDark = tone === "dark";
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className={`eyebrow ${isDark ? "text-gold-2" : "text-gold-ink"}`}>{eyebrow}</p>
        <h2
          className={`display mt-2.5 text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold ${
            isDark ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
        {lead && (
          <p className={`mt-3.5 text-[16px] leading-relaxed ${isDark ? "text-white/72" : "text-muted"}`}>
            {lead}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CtaPanel({
  eyebrow = "Ready to move",
  title = "Need a dedicated van today or this week?",
  body = "Send the collection and delivery postcodes and we will come back with a clear fixed price before you book.",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-navy py-20 text-white sm:py-24">
      <div className="wrap">
        <div className="grid gap-10 border-t border-white/15 pt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold-2">{eyebrow}</p>
            <h2 className="display mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold text-white">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/75">{body}</p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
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
    </section>
  );
}
