"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { agency, navLinks } from "@/data/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { scrollToId } from "@/lib/scroll";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 36));

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  function handleNav(href: string) {
    setMenuOpen(false);
    scrollToId(href.slice(1));
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled
            ? "border-b border-ink/10 bg-paper/88 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-wide flex h-[72px] items-center justify-between md:h-[84px]">
          <Magnetic as="a" href="#top" strength={0.14} className="group flex items-center gap-1.5" dataCursor="link">
            <span className="display-tight text-[1.45rem] leading-none">OBLIQUE</span>
            <span className="text-[0.7rem] font-semibold text-accent transition-transform duration-300 group-hover:rotate-90">
              {agency.suffix}
            </span>
          </Magnetic>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`link-underline label-mono relative transition-colors duration-300 ${
                  active === link.href ? "text-accent" : "text-ink/75 hover:text-ink"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic
              as="button"
              onClick={() => handleNav("#contact")}
              strength={0.24}
              className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-paper transition-colors duration-300 hover:bg-accent md:inline-flex"
              dataCursor="link"
            >
              <span className="label-mono">Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Magnetic>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="relative z-[110] flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="block h-[1.5px] w-6 bg-ink"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="block h-[1.5px] w-6 bg-ink"
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-paper md:px-12"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 + i * 0.06, duration: 0.55 }}
                  onClick={() => handleNav(link.href)}
                  className="group flex items-baseline gap-4 border-b border-paper/12 py-3 text-left"
                >
                  <span className="label-mono text-accent">0{i + 1}</span>
                  <span className="display-tight text-[clamp(2.8rem,10vw,5rem)] transition-colors group-hover:text-accent">
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-wrap items-end justify-between gap-6 pt-8">
              <div>
                <p className="label-mono text-paper/45">Start a conversation</p>
                <a
                  href={`mailto:${agency.email}`}
                  className="mt-1 block text-lg text-paper hover:text-accent"
                >
                  {agency.email}
                </a>
              </div>
              <p className="label-mono text-paper/45">{agency.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
