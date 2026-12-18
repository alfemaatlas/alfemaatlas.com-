import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import QuoteFromUrl from "@/components/QuoteFromUrl";

export const metadata: Metadata = { alternates: { canonical: "/quote" },
  title: "Get a quote",
  description: "Check a guide price and request a confirmed fixed quote for same-day or planned UK van delivery.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Quote"
        title="Check a guide price or request a confirmed quote."
        lead="Use the calculator for a quick estimate, then send your collection and delivery postcodes for a fixed price before we book."
      />
      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <QuoteFromUrl />
        </div>
      </section>
    </>
  );
}
