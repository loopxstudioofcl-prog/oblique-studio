"use client";

import { ArrowUp } from "lucide-react";
import { agency, navLinks, services } from "@/data/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { scrollToId } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="border-t border-paper/12 bg-ink pt-16 text-paper md:pt-24">
      <div className="container-wide">
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-1.5">
              <span className="display-tight text-[1.6rem]">OBLIQUE</span>
              <span className="text-xs text-accent">{agency.suffix}</span>
            </div>
            <p className="mt-5 max-w-[290px] text-[0.92rem] leading-[1.7] text-paper/50">
              An independent brand &amp; digital design studio making work worth looking twice at.
            </p>
            <div className="mt-7 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="label-mono text-[10px] text-paper/60">
                {agency.availability}
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="label-mono text-paper/35">Navigate</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToId(link.href.slice(1))}
                    className="text-[0.92rem] text-paper/72 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="label-mono text-paper/35">Capabilities</p>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 5).map((s) => (
                <li key={s.number}>
                  <button
                    onClick={() => scrollToId("services")}
                    className="text-left text-[0.92rem] text-paper/72 transition-colors hover:text-accent"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="label-mono text-paper/35">Connect</p>
            <a
              href={`mailto:${agency.email}`}
              className="mt-5 block text-[0.98rem] text-paper transition-colors hover:text-accent"
            >
              {agency.email}
            </a>
            <p className="mt-2 text-[0.86rem] text-paper/45">{agency.location}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {agency.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline label-mono text-[10px] text-paper/60 transition-colors hover:text-accent"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="group relative select-none overflow-hidden border-y border-paper/12 py-4">
          <div className="display-tight flex items-center justify-between text-[clamp(4.5rem,17.5vw,17rem)] leading-[0.82] text-paper/[0.09] transition-colors duration-700 group-hover:text-paper/[0.16]">
            <span>OBLIQUE</span>
            <span className="text-accent/80">®</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="label-mono text-[10px] text-paper/40">
            © {new Date().getFullYear()} Oblique Studio. All rights reserved.
          </p>
          <p className="label-mono hidden text-[10px] text-paper/40 sm:block">
            Crafted with intent — London, UK
          </p>
          <Magnetic
            as="button"
            onClick={() => scrollToId("top")}
            strength={0.2}
            className="flex items-center gap-2 label-mono text-[10px] text-paper/70 transition-colors hover:text-accent"
            dataCursor="link"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
