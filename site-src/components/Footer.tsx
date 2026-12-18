import Link from "next/link";
import { company } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-midnight text-white/80 border-t border-white/10">
      <div className="wrap pt-16 pb-14">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-wide-light.png" alt="Alfema Atlas Ltd" className="h-[46px] w-auto" />
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-white/65">
              Same-day courier and dedicated van delivery from Manchester, covering England, Scotland and Wales.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-gold-2">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li><Link href="/services#same-day" className="hover:text-white transition-colors">Same-day courier</Link></li>
              <li><Link href="/services#planned" className="hover:text-white transition-colors">Planned and multi-drop</Link></li>
              <li><Link href="/services#contract" className="hover:text-white transition-colors">Contract and overflow</Link></li>
              <li><Link href="/services#vans" className="hover:text-white transition-colors">Our five van sizes</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-gold-2">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li><Link href="/business" className="hover:text-white transition-colors">For business</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Driver jobs</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link href="/quote" className="hover:text-white transition-colors">Get a quote</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy notice</Link></li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="eyebrow text-gold-2">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {company.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="font-medium text-white hover:text-gold-2 transition-colors tabular-nums">
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-white transition-colors">
                  {company.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={company.tmsUrl}
                  rel="nofollow"
                  title="Staff login"
                  className="inline-flex items-center rounded-[9px] border-2 border-[#a57820] bg-white px-4 py-1.5 text-[14px] font-extrabold text-[#a57820] transition-colors hover:bg-[#a57820] hover:text-white"
                >
                  Smart TMS
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-7 text-[12.5px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. Registered in {company.registeredIn}, company number {company.number}. Registered office: {company.office}.
          </p>
          <p>Manchester, United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}
