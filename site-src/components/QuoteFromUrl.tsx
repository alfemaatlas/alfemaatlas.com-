"use client";

import { useEffect, useState } from "react";
import { vans, type VanId } from "@/lib/site";
import QuoteBuilder from "@/components/QuoteBuilder";

// The site is exported as plain pages, so the ?miles=&van=&drops= values from the home-page calculator
// are read in the browser and the quote builder is re-mounted with them.
const DEFAULT = { miles: 80, van: "swb" as VanId, drops: 0 };

export default function QuoteFromUrl() {
  const [state, setState] = useState({ key: 0, initial: DEFAULT });
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (!sp.has("miles") && !sp.has("van") && !sp.has("drops")) return;
    const miles = Math.min(1500, Math.max(1, Number(sp.get("miles")) || DEFAULT.miles));
    const v = sp.get("van");
    const van: VanId = vans.some((x) => x.id === v) ? (v as VanId) : DEFAULT.van;
    const drops = Math.min(20, Math.max(0, Math.round(Number(sp.get("drops")) || 0)));
    setState({ key: 1, initial: { miles, van, drops } });
  }, []);
  return <QuoteBuilder key={state.key} initial={state.initial} />;
}
