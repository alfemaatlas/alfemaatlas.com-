import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import QuoteFromUrl from "@/components/QuoteFromUrl";

export const metadata: Metadata = { alternates: { canonical: "/quote" },
  title: "Get a delivery quote",
  description: "Check a guide price and request a confirmed fixed quote for same-day or planned UK van delivery.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Quote"
        title="Price your delivery."
        lead="Get an instant guide price, then send us the details and we will confirm a fixed price."
      />
      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <QuoteFromUrl />
        </div>
      </section>
    </>
  );
}
