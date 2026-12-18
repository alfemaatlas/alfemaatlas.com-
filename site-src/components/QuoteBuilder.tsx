"use client";

import { useState } from "react";
import { company, guidePrice, money, vans, type VanId } from "@/lib/site";
import GuidePrice from "./GuidePrice";
import Select from "./Select";
import { Area, Consent, Field, SubmitRow, useEnquiry } from "./forms";

export default function QuoteBuilder({
  initial,
}: {
  initial: { miles: number; van: VanId; drops: number };
}) {
  const first = guidePrice(initial.miles, initial.van, initial.drops);
  const [est, setEst] = useState<{ miles: number; van: VanId; drops: number; total: number | null }>({
    ...initial,
    total: first.ok ? first.total : null,
  });
  const [van, setVan] = useState<string>(initial.van);
  const { status, onSubmit } = useEnquiry("quote");

  return (
    <div className="space-y-16">
      <div>
        <p className="eyebrow text-gold-ink mb-3">Step 1 · Optional guide price</p>
        <GuidePrice
          initialMiles={initial.miles}
          initialVan={initial.van}
          initialDrops={initial.drops}
          embedded
          onPick={(picked) => {
            setEst(picked);
            setVan(picked.van);
            document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      <div id="request" className="border-t border-line pt-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold-ink">Step 2 · Confirmed price</p>
            <h2 className="display mt-2.5 text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-navy">
              Request a firm quote.
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-muted">
              Not sure of the road miles? Leave it to us. Send the postcodes and load details, or call{" "}
              <a className="link tabular-nums" href={company.phones[0].href}>
                {company.phones[0].label}
              </a>
              .
            </p>
            {est.total && (
              <div className="mt-6 rounded-xl border border-line bg-mist p-5 text-[14px] text-muted">
                <p className="font-display font-semibold text-navy">Attached guide estimate</p>
                <p className="mt-1 tabular-nums">
                  About <strong className="text-navy">{money(est.total).replace(".00", "")}</strong> excl. VAT for {est.miles} miles ({est.drops} extra {est.drops === 1 ? "drop" : "drops"}).
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            <form noValidate onSubmit={onSubmit} className="grid gap-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
              <input type="hidden" name="miles" value={String(est.miles)} />
              <input type="hidden" name="extraDrops" value={String(est.drops)} />
              <input type="hidden" name="guidePrice" value={est.total ? money(est.total) : ""} />
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="from" label="Collection postcode or town" required />
                <Field id="to" label="Delivery postcode or town" required />
                <Field id="when" label="When" required placeholder="Date and time window" />
                <Select
                  id="van"
                  name="van"
                  label="Van size"
                  value={van}
                  onChange={setVan}
                  options={[
                    { value: "unsure", label: "Not sure" },
                    ...vans.map((v) => ({ value: v.id, label: v.name, hint: v.length })),
                  ]}
                />
              </div>
              <Area
                id="goods"
                label="What's being moved"
                required
                placeholder="Size, weight, number of items or pallets, and anything special such as tail-lift needs"
              />
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="name" label="Your name" required autoComplete="name" />
                <Field id="company" label="Company" optional autoComplete="organization" />
                <Field id="email" label="Email" type="email" required autoComplete="email" />
                <Field id="phone" label="Phone" type="tel" optional autoComplete="tel" />
              </div>
              <Consent id="q-consent" />
              <SubmitRow label="Send quote request" status={status} />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
