"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Guarantees that forward client-side navigations land at the top of the new page.
 * Next.js decides whether to scroll based on the new segment position, and with a
 * fixed header plus global smooth scrolling that decision can leave the viewport
 * part-way down. Hash links (for example /services#vans) and back/forward
 * navigation are left to the browser and Next.js.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const previous = previousPath.current;
    previousPath.current = pathname;

    // Initial load: keep the browser's own position (including #hash deep links).
    if (previous === null || previous === pathname) {
      popped.current = false;
      return;
    }

    const wasPop = popped.current;
    popped.current = false;
    if (wasPop) return;

    // Hash navigation: let the target section be scrolled into view.
    if (window.location.hash) return;

    const html = document.documentElement;
    const previousBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    html.style.scrollBehavior = previousBehavior;
  }, [pathname]);

  return null;
}
