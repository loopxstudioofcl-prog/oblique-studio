"use client";

import { motion } from "framer-motion";
import { clients, stats } from "@/data/site";
import { CountUp } from "@/components/ui/CountUp";
import { MaskLine, Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 text-paper md:py-36 lg:py-44">
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f2f0ea 1px, transparent 1px), linear-gradient(to bottom, #f2f0ea 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
        aria-hidden="true"
      />

      <div className="container-wide relative">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <SectionLabel index="01" dark>
            The Studio
          </SectionLabel>
          <span className="label-mono text-paper/40">Est. 2018 / London</span>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <h2 className="display-tight text-[clamp(2.6rem,5.5vw,5.6rem)]">
              <MaskLine>We don&apos;t decorate.</MaskLine>
              <MaskLine delay={0.1}>
                We <span className="serif-italic text-accent">define.</span>
              </MaskLine>
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:pb-3">
            <Reveal delay={0.15}>
              <p className="text-[1.02rem] leading-[1.7] text-paper/68">
                Oblique is a small, senior-led studio built for brands with something real to say.
                We combine sharp commercial thinking with an editor&apos;s eye — stripping away the
                noise until only the most compelling idea remains.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="text-[0.95rem] leading-[1.7] text-paper/48">
                No layers of account managers. No recycled templates. Just direct collaboration,
                considered typography and work that holds up ten years from now.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Animated statistics */}
        <div className="mt-20 grid grid-cols-2 border-t border-paper/15 lg:mt-28 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.75, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-r border-paper/15 px-5 py-9 first:pl-0 lg:border-b-0 lg:px-8 lg:py-12 lg:first:pl-0 lg:last:border-r-0"
            >
              <div className="display-tight text-[clamp(2.8rem,5vw,4.8rem)] leading-none">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="label-mono mt-5 text-paper">{stat.label}</p>
              <p className="mt-1.5 text-[0.82rem] text-paper/45">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Client roster */}
        <div className="mt-16 flex flex-col gap-6 border-t border-paper/15 pt-8 md:flex-row md:items-center md:justify-between">
          <span className="label-mono shrink-0 text-paper/40">Selected collaborators</span>
          <div className="flex flex-wrap items-center gap-x-9 gap-y-4">
            {clients.map((client) => (
              <span
                key={client}
                className="display-tight text-[0.95rem] tracking-[-0.02em] text-paper/45 transition-colors duration-300 hover:text-accent md:text-[1.05rem]"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
