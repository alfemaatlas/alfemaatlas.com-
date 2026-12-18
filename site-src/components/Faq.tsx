"use client";

import { useState } from "react";
import { faqs as defaultFaqs } from "@/lib/site";

export default function Faq({ items = defaultFaqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer group"
            >
              <span className="font-display text-[16.5px] font-semibold text-navy group-hover:text-gold-ink transition-colors">
                {item.q}
              </span>
              <span
                className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen ? "border-navy bg-navy text-white" : "border-line text-navy group-hover:border-navy"
                }`}
                aria-hidden="true"
              >
                <span className="block h-[1.5px] w-3 bg-current" />
                <span
                  className={`absolute block h-3 w-[1.5px] bg-current transition-transform duration-200 ${
                    isOpen ? "scale-y-0" : "scale-y-100"
                  }`}
                />
              </span>
            </button>
            {/* Answers stay in the page (just hidden) so search engines and Ctrl+F can still find them. */}
            <p hidden={!isOpen} className="pb-6 pr-10 text-[15px] leading-relaxed text-muted">{item.a}</p>
          </div>
        );
      })}
    </div>
  );
}
