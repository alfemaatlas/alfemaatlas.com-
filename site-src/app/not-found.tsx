import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="wrap py-32">
        <h1 className="display text-[clamp(2.4rem,5vw,4rem)] text-navy">This page took a wrong turn.</h1>
        <p className="mt-6 max-w-[46ch] text-lg text-muted">The page you asked for is not here. Head back home or get a price for your delivery.</p>
        <div className="btn-row mt-10"><Link href="/" className="btn btn-navy">Back to home</Link><Link href="/quote" className="btn btn-ghost">Get a quote</Link></div>
      </div>
    </section>
  );
}
