"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { processSteps } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="bg-ink py-24 text-paper md:py-36 lg:py-44">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="04" dark>
              How We Work
            </SectionLabel>
            <h2 className="display-tight mt-8 text-[clamp(2.8rem,5.8vw,5.8rem)]">
              <Reveal>A clear path from</Reveal>
              <Reveal delay={0.08}>
                <span className="serif-italic text-accent">idea to impact.</span>
              </Reveal>
            </h2>
          </div>
          <Reveal delay={0.12} className="max-w-[340px]">
            <p className="text-[0.98rem] leading-[1.7] text-paper/55">
              Four deliberate stages. Transparent, collaborative and designed to get the best work
              out of the time we share.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 md:mt-24">
          <div className="relative h-px w-full bg-paper/18">
            <motion.div className="absolute inset-y-0 left-0 bg-accent" style={{ width }} />
          </div>

          <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.75, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                <span className="absolute -top-[49px] left-0 h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
                <span className="display-tight block text-[clamp(3rem,5vw,4.6rem)] leading-none text-paper/15 transition-colors duration-500 group-hover:text-accent">
                  {step.number}
                </span>
                <h3 className="display-tight mt-6 text-[1.8rem] text-paper">{step.title}</h3>
                <p className="mt-4 text-[0.92rem] leading-[1.7] text-paper/55">
                  {step.description}
                </p>
                <ul className="mt-6 space-y-2 border-t border-paper/12 pt-5">
                  {step.outputs.map((o) => (
                    <li key={o} className="label-mono text-[10px] text-paper/40">
                      — {o}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
