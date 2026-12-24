"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const scrollTo = (target: string | HTMLElement, offset = -72) => {
      lenis.scrollTo(target, { offset, duration: 1.25 });
    };

    function onAnchorClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      scrollTo(target);
      window.history.pushState(null, "", href);
    }

    function onCustomScroll(e: Event) {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (!id) return;
      const target = document.getElementById(id);
      if (target) scrollTo(target, id === "contact" ? -40 : -72);
    }

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("oblique:scroll", onCustomScroll);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("oblique:scroll", onCustomScroll);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
