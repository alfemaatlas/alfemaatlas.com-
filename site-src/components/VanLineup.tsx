"use client";

import Link from "next/link";
import { useState } from "react";
import { money, vans, type VanId } from "@/lib/site";
import { ArrowRight } from "./Icons";

export default function VanLineup({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [id, setId] = useState<VanId>("swb");
  const van = vans.find((v) => v.id === id) ?? vans[2];
  const isDark = tone === "dark";

  return (
    <div>
      {/* Segmented selector bar */}
      <div
        className={`flex flex-wrap items-center gap-2 border-b pb-5 ${
          isDark ? "border-white/12" : "border-line"
        }`}
        role="tablist"
        aria-label="Choose a van size"
      >
        {vans.map((v, idx) => {
          const active = v.id === id;
          return (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setId(v.id)}
              className={`group inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 font-display text-[13.5px] font-semibold transition-all cursor-pointer ${
                active
                  ? isDark
                    ? "bg-white text-navy shadow-sm"
                    : "bg-navy text-white shadow-sm"
                  : isDark
                    ? "border border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                    : "border border-line text-navy/75 hover:border-navy hover:text-navy"
              }`}
            >
              <span
                className={`text-[11px] tabular-nums ${
                  active
                    ? isDark
                      ? "text-gold-ink"
                      : "text-gold-2"
                    : isDark
                      ? "text-white/45"
                      : "text-muted"
                }`}
              >
                0{idx + 1}
              </span>
              <span>{v.name}</span>
            </button>
          );
        })}
      </div>

      {/* Architectural 12-column studio showcase */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Studio photograph stage */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl bg-[#dfe3ea] ring-1 ring-black/5">
            <div className="relative aspect-[16/10] w-full">
              {vans.map((v) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={v.id}
                  src={v.image}
                  alt={v.alt}
                  loading={v.id === "swb" ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 ${
                    v.id === id ? "opacity-100 scale-100" : "opacity-0 scale-[1.02] pointer-events-none"
                  }`}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/8 bg-white/95 px-5 py-3.5 text-[13px]">
              <span className="font-display font-semibold text-navy">{van.examples}</span>
              <span className="text-muted tabular-nums">
                Guide rate <strong className="font-semibold text-navy">{money(van.rate)}</strong> / mile
              </span>
            </div>
          </div>
        </div>

        {/* Specification readout */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className={`eyebrow ${isDark ? "text-gold-2" : "text-gold-ink"}`}>
              Dedicated UK fleet
            </p>
            <h3
              className={`display mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold ${
                isDark ? "text-white" : "text-navy"
              }`}
            >
              {van.name}
            </h3>
            <p className={`mt-3 text-[15.5px] leading-relaxed ${isDark ? "text-white/75" : "text-muted"}`}>
              {van.goodFor}. Collected directly from your door and driven straight to the destination with no depot transfers.
            </p>

            <dl
              className={`mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 ${
                isDark ? "border-white/12" : "border-line"
              }`}
            >
              <div>
                <dt className={`text-[12px] font-medium uppercase tracking-wider ${isDark ? "text-white/50" : "text-muted"}`}>
                  Load length
                </dt>
                <dd className={`mt-1.5 font-display text-[19px] font-bold tabular-nums ${isDark ? "text-white" : "text-navy"}`}>
                  {van.length}
                </dd>
              </div>
              <div>
                <dt className={`text-[12px] font-medium uppercase tracking-wider ${isDark ? "text-white/50" : "text-muted"}`}>
                  Max payload
                </dt>
                <dd className={`mt-1.5 font-display text-[19px] font-bold tabular-nums ${isDark ? "text-white" : "text-navy"}`}>
                  {van.payload}
                </dd>
              </div>
              <div>
                <dt className={`text-[12px] font-medium uppercase tracking-wider ${isDark ? "text-white/50" : "text-muted"}`}>
                  Guide rate
                </dt>
                <dd className={`mt-1.5 font-display text-[19px] font-bold tabular-nums ${isDark ? "text-gold-2" : "text-gold-ink"}`}>
                  {money(van.rate)} / mile
                </dd>
              </div>
              <div>
                <dt className={`text-[12px] font-medium uppercase tracking-wider ${isDark ? "text-white/50" : "text-muted"}`}>
                  Typical models
                </dt>
                <dd className={`mt-1.5 text-[14.5px] font-medium ${isDark ? "text-white/90" : "text-navy"}`}>
                  {van.examples}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/quote?van=${van.id}`}
              className={`btn ${isDark ? "btn-gold" : "btn-navy"}`}
            >
              Quote {van.name}
              <ArrowRight />
            </Link>
            <Link
              href="/services#vans"
              className={`btn ${isDark ? "btn-ghost-dark" : "btn-ghost-light"}`}
            >
              Compare all five
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
