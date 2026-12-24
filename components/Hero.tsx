"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { agency } from "@/data/site";
import { HeroArtwork } from "@/components/art/HeroArtwork";
import { Magnetic } from "@/components/ui/Magnetic";
import { MaskLine } from "@/components/ui/Reveal";
import { scrollToId } from "@/lib/scroll";

const marqueeItems = [
  "Brand Identity",
  "Digital Experiences",
  "Art Direction",
  "Packaging",
  "Creative Strategy",
  "UI / UX",
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 46]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-[108px] md:pt-[132px]">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="label-mono flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5 text-muted"
        >
          <span>
            (Independent Creative Studio — Est. {agency.founded})
          </span>
          <span className="flex items-center gap-2.5 text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {agency.availability}
          </span>
        </motion.div>

        <div className="grid items-center gap-10 pb-14 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-16">
          <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-7 xl:col-span-7">
            <h1 className="display-tight text-[clamp(3.1rem,6.2vw,6.6rem)] text-ink">
              <MaskLine delay={0.08}>We Build Brands</MaskLine>
              <MaskLine delay={0.18}>That Make People</MaskLine>
              <MaskLine delay={0.28}>
                <span className="serif-italic relative inline-block pr-2 text-[1.07em] text-accent">
                  Look Twice.
                </span>
              </MaskLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 max-w-[490px] text-[1.0625rem] leading-[1.65] text-ink/70 md:text-[1.15rem]"
            >
              We are an independent design studio shaping identities, digital experiences and
              campaigns for ambitious brands. Strategy-led, obsessively crafted and built to be
              remembered long after the first impression.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic
                as="button"
                onClick={() => scrollToId("work")}
                strength={0.22}
                className="group inline-flex items-center gap-5 rounded-full bg-ink py-3 pl-6 pr-3 text-paper transition-colors duration-400 hover:bg-accent"
                dataCursor="link"
              >
                <span className="label-mono text-[11px]">Explore Our Work</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-400 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </Magnetic>

              <Magnetic
                as="button"
                onClick={() => scrollToId("contact")}
                strength={0.22}
                className="inline-flex items-center gap-3 rounded-full border border-ink/25 px-6 py-[14px] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                dataCursor="link"
              >
                <span className="label-mono text-[11px]">Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </Magnetic>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: artY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[540px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              <HeroArtwork />
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                className="absolute -bottom-5 -left-4 hidden border border-ink/12 bg-paper/95 px-4 py-3 backdrop-blur-md md:block lg:-left-10"
              >
                <span className="label-mono block text-muted">Selected Works</span>
                <span className="display-tight mt-1 block text-lg">2023 — 2026</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom ticker */}
      <div className="border-y border-ink/12 bg-ink text-paper">
        <div className="flex items-center">
          <div className="hidden shrink-0 items-center gap-2 border-r border-paper/15 px-6 py-4 label-mono text-paper/55 md:flex">
            <ArrowDown className="h-3.5 w-3.5 text-accent" />
            Scroll
          </div>
          <div className="overflow-hidden py-4">
            <div className="animate-marquee">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center">
                  {marqueeItems.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="label-mono flex items-center gap-8 px-8 text-paper/80"
                    >
                      {item}
                      <span className="h-1 w-1 rounded-full bg-accent" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
