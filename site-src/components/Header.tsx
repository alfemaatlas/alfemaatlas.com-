"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, nav } from "@/lib/site";
import { Chevron, Phone } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [mobileFor, setMobileFor] = useState<string | null>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  const menuOpen = menuFor === pathname;
  const mobileOpen = mobileFor === pathname;
  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !menuOpen && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setMenuFor(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuFor(null);
        setMobileFor(null);
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeAll = () => {
    setMenuFor(null);
    setMobileFor(null);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        overHero
          ? "bg-gradient-to-b from-[#071024]/80 to-transparent border-b border-white/10"
          : "bg-white/95 backdrop-blur-md border-b border-line/90 shadow-[0_1px_18px_rgba(16,32,64,0.06)]"
      }`}
    >
      <div className="wrap flex h-[78px] items-center justify-between gap-6">
        <Link href="/" onClick={closeAll} className="shrink-0" aria-label="Alfema Atlas Ltd home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={overHero ? "/logo-wide-light.png" : "/logo-wide.png"}
            alt="Alfema Atlas Ltd"
            className="h-[44px] w-auto sm:h-[48px] transition-opacity duration-200"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            if ("children" in item) {
              return (
                <div
                  key={item.href}
                  ref={dropRef}
                  className="relative"
                  onMouseEnter={() => setMenuFor(pathname)}
                  onMouseLeave={() => setMenuFor(null)}
                >
                  <button
                    type="button"
                    className={`navlink ${
                      overHero ? "text-white/90 hover:text-white" : "text-navy/85 hover:text-navy"
                    }`}
                    data-active={active}
                    aria-expanded={menuOpen}
                    aria-haspopup="true"
                    onClick={() => setMenuFor(menuOpen ? null : pathname)}
                  >
                    {item.label}
                    <Chevron className={`transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`} />
                  </button>

                  {menuOpen && (
                    <div className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[360px]">
                      <div className="rounded-2xl border border-line bg-white p-2.5 shadow-[0_24px_56px_-16px_rgba(11,24,56,0.22)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={closeAll}
                            className="group block rounded-xl px-4 py-3 transition-colors hover:bg-mist"
                          >
                            <span className="block font-display text-[14px] font-semibold text-navy group-hover:text-gold-ink transition-colors">
                              {child.label}
                            </span>
                            <span className="mt-0.5 block text-[13px] text-muted leading-snug">{child.note}</span>
                          </Link>
                        ))}
                        <div className="mt-1.5 border-t border-line px-4 pt-2.5 pb-1.5">
                          <Link href="/services" onClick={closeAll} className="link text-[13px]">
                            View all services and van sizes
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                data-active={active}
                className={`navlink ${
                  overHero ? "text-white/90 hover:text-white" : "text-navy/85 hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={company.phones[0].href}
            className={`inline-flex items-center gap-2 text-[14px] font-medium tabular-nums transition-colors ${
              overHero ? "text-white/85 hover:text-white" : "text-navy/80 hover:text-navy"
            }`}
          >
            <Phone className={overHero ? "text-gold-2" : "text-gold"} />
            {company.phones[0].label}
          </a>
          <Link href="/quote" onClick={closeAll} className="btn btn-gold !py-2.5 !px-5 text-[13.5px]">
            Get a quote
          </Link>
        </div>

        <button
          type="button"
          className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
            overHero
              ? "border-white/25 text-white hover:border-white/60"
              : "border-line text-navy hover:border-navy"
          }`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileFor(mobileOpen ? null : pathname)}
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 block h-[1.75px] w-4 bg-current transition-transform duration-200 ${
                mobileOpen ? "top-[6px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] block h-[1.75px] w-4 bg-current transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-[1.75px] w-4 bg-current transition-transform duration-200 ${
                mobileOpen ? "top-[6px] -rotate-45" : "top-[12px]"
              }`}
            />
          </span>
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-white px-5 pb-6 pt-4 shadow-xl">
          <nav className="flex flex-col divide-y divide-line/80" aria-label="Mobile">
            {nav.map((item) => (
              <div key={item.href} className="py-3">
                <Link
                  href={item.href}
                  onClick={closeAll}
                  className="block font-display text-[16px] font-semibold text-navy"
                >
                  {item.label}
                </Link>
                {"children" in item && (
                  <div className="mt-2 ml-3 flex flex-col gap-1.5 border-l border-line pl-3">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={closeAll}
                        className="py-1 text-[14px] text-muted hover:text-navy"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/quote" onClick={closeAll} className="btn btn-gold flex-1 min-w-[160px]">
              Get a quote
            </Link>
            <a href={company.phones[0].href} onClick={closeAll} className="btn btn-ghost-light flex-1 min-w-[160px]">
              <Phone className="text-gold" />
              {company.phones[0].label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
