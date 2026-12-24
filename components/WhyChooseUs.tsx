"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { differentiators } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function WhyChooseUs() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="why" className="bg-paper py-24 md:py-36 lg:py-44">
      <div className="container-wide">
        <SectionLabel index="05">Why Oblique</SectionLabel>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className="display-tight text-[clamp(2.7rem,5.2vw,5rem)]">
                <Reveal>Small studio.</Reveal>
                <Reveal delay={0.08}>
                  <span className="serif-italic text-accent">Large footprint.</span>
                </Reveal>
              </h2>
              <Reveal delay={0.16}>
                <p className="mt-7 max-w-[400px] text-[1rem] leading-[1.7] text-ink/65">
                  We keep our roster deliberately small so every client gets the senior attention,
                  original thinking and precision that great brands demand.
                </p>
              </Reveal>
              <div className="mt-10 hidden items-center gap-4 lg:flex">
                <span className="h-px w-12 bg-accent" />
                <span className="label-mono text-muted">Built on craft, not volume</span>
              </div>
            </div>
          </div>

          <div className="border-t border-ink/12 lg:col-span-7">
            {differentiators.map((item, i) => {
              const isOpen = active === i;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-6%" }}
                  transition={{ duration: 0.65, delay: i * 0.06 }}
                  className="border-b border-ink/12"
                >
                  <button
                    onClick={() => setActive(isOpen ? null : i)}
                    className="group flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-9"
                    aria-expanded={isOpen}
                  >
                    <span className="label-mono text-accent">({item.number})</span>
                    <span
                      className={`display-tight flex-1 text-[clamp(1.5rem,3vw,2.4rem)] transition-colors duration-300 ${
                        isOpen ? "text-accent" : "text-ink group-hover:text-accent"
                      }`}
                    >
                      {item.title}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35 }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink"
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.6} />
                    </motion.span>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[560px] pb-8 pl-11 text-[0.98rem] leading-[1.7] text-ink/65 md:pl-[5.2rem]">
                      {item.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
