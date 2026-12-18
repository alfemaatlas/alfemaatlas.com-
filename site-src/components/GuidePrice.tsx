"use client";

import Link from "next/link";
import { useState } from "react";
import { EXTRA_DROP, guidePrice, MIN_CHARGE, money, vans, type VanId } from "@/lib/site";
import Select from "./Select";
import { ArrowRight } from "./Icons";

export default function GuidePrice({
  initialMiles = 80,
  initialVan = "swb",
  initialDrops = 0,
  embedded = false,
  onPick,
}: {
  initialMiles?: number;
  initialVan?: VanId;
  initialDrops?: number;
  embedded?: boolean;
  onPick?: (v: { miles: number; van: VanId; drops: number; total: number }) => void;
}) {
  const [milesText, setMilesText] = useState(String(initialMiles));
  const [van, setVan] = useState<VanId>(initialVan);
  const [drops, setDrops] = useState(initialDrops);

  const miles = Number(milesText);
  const calc = guidePrice(miles, van, drops);

  return (
    <div
      className={`relative rounded-2xl border border-line bg-white ${
        embedded ? "" : "shadow-[0_18px_48px_-24px_rgba(16,32,64,0.14)]"
      }`}
    >
      <div className="grid md:grid-cols-12">
        {/* Inputs */}
        <div className="rounded-t-[15px] p-6 sm:p-8 md:col-span-7 md:rounded-l-[15px] md:rounded-tr-none">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="eyebrow text-gold-ink">Instant estimate</p>
              <h3 className="display mt-1 text-[20px] font-bold text-navy">Guide price calculator</h3>
            </div>
            <span className="text-[12px] font-medium text-muted">Excl. VAT</span>
          </div>

          <div className="mt-6 grid gap-5">
            <div>
              <label htmlFor="gp-miles" className="field-label">
                Road miles, collection to delivery
              </label>
              <div className="relative">
                <input
                  id="gp-miles"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={1500}
                  value={milesText}
                  onChange={(e) => setMilesText(e.target.value)}
                  className="field pr-16 tabular-nums"
                  placeholder="80"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-muted">
                  miles
                </span>
              </div>
            </div>

            <Select
              id="gp-van"
              label="Van size"
              value={van}
              onChange={(v) => setVan(v as VanId)}
              options={vans.map((v) => ({
                value: v.id,
                label: `${v.name} (${v.length})`,
                hint: `${money(v.rate)}/mi`,
              }))}
            />

            <div>
              <span className="field-label">Extra drops (after the first delivery)</span>
              <div className="flex flex-wrap items-center gap-2">
                {[0, 1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDrops(n)}
                    className={`h-10 min-w-[44px] rounded-lg border px-3 font-display text-[14px] font-semibold tabular-nums transition-colors cursor-pointer ${
                      drops === n
                        ? "border-navy bg-navy text-white"
                        : "border-line bg-white text-navy hover:border-navy"
                    }`}
                    aria-pressed={drops === n}
                  >
                    {n}
                  </button>
                ))}
                <span className="ml-1 text-[13px] text-muted">{money(EXTRA_DROP)} each</span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural dark-navy readout panel */}
        <div className="flex flex-col justify-between rounded-b-[15px] bg-deep p-6 text-white sm:p-8 md:col-span-5 md:rounded-b-none md:rounded-r-[15px]">
          <div>
            <p className="eyebrow text-gold-2">Guide price</p>
            {calc.ok ? (
              <>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="display text-[clamp(2.25rem,4vw,3.1rem)] font-bold text-white tabular-nums">
                    {money(calc.total)}
                  </span>
                  <span className="text-[13px] text-white/60">excl. VAT</span>
                </div>

                <dl className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-[13.5px]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/65">Vehicle</dt>
                    <dd className="font-medium text-white">{calc.van.name}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/65">
                      {miles} miles at {money(calc.van.rate)}/mi{miles * calc.van.rate < MIN_CHARGE ? ` (minimum ${money(MIN_CHARGE)})` : ""}
                    </dt>
                    <dd className="font-medium text-white tabular-nums">{money(calc.transport)}</dd>
                  </div>
                  {drops > 0 && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-white/65">
                        {drops} extra {drops === 1 ? "drop" : "drops"}
                      </dt>
                      <dd className="font-medium text-white tabular-nums">{money(drops * EXTRA_DROP)}</dd>
                    </div>
                  )}
                  {calc.total - (calc.transport + drops * EXTRA_DROP) > 0.004 && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-white/65">Rounded up to the nearest £5</dt>
                      <dd className="font-medium text-white tabular-nums">+{money(calc.total - (calc.transport + drops * EXTRA_DROP))}</dd>
                    </div>
                  )}
                </dl>
              </>
            ) : (
              <p className="mt-4 text-[14.5px] text-white/75">
                Enter a distance between 1 and 1,500 miles to see a guide price.
              </p>
            )}
          </div>

          <div className="mt-8">
            {calc.ok && (
              onPick ? (
                <button
                  type="button"
                  onClick={() => onPick({ miles, van, drops, total: calc.total })}
                  className="btn btn-gold w-full"
                >
                  Use this in the quote form
                  <ArrowRight />
                </button>
              ) : (
                <Link
                  href={`/quote?miles=${miles}&van=${van}&drops=${drops}`}
                  className="btn btn-gold w-full"
                >
                  Request firm quote
                  <ArrowRight />
                </Link>
              )
            )}
            <p className="mt-3.5 text-[12px] leading-relaxed text-white/55">
              A guide only, for a standard daytime job, excl. VAT (minimum {money(MIN_CHARGE)}). The confirmed price can change for the distance to your collection, waiting time, loading help, road charges and out-of-hours or urgent timing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
