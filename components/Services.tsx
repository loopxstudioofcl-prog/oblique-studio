"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Instagram,
  Layers,
  Package,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { services, type Service } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { scrollToId } from "@/lib/scroll";

const icons: Record<Service["icon"], LucideIcon> = {
  spark: Sparkles,
  globe: Globe,
  layers: Layers,
  instagram: Instagram,
  package: Package,
  target: Target,
};

export function Services() {
  function chooseService(title: string) {
    window.dispatchEvent(new CustomEvent("oblique:project-type", { detail: { type: title } }));
    scrollToId("contact");
  }

  return (
    <section id="services" className="bg-paper py-24 md:py-36 lg:py-44">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-8 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="02">What We Do</SectionLabel>
            <h2 className="display-tight mt-8 text-[clamp(2.7rem,5.6vw,5.6rem)]">
              <Reveal>Capabilities with</Reveal>
              <Reveal delay={0.08}>
                <span className="serif-italic text-accent">intent.</span>
              </Reveal>
            </h2>
          </div>
          <Reveal delay={0.15} className="max-w-[360px]">
            <p className="text-[0.98rem] leading-[1.7] text-ink/65">
              Six disciplines, one unified point of view. Every engagement is tailored, senior-led
              and built around what your brand actually needs to grow.
            </p>
          </Reveal>
        </div>

        <div className="grid border-b border-l border-ink/12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.button
                key={service.number}
                onClick={() => chooseService(service.title)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6%" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex min-h-[310px] flex-col justify-between border-r border-t border-ink/12 p-7 text-left transition-colors duration-500 hover:bg-ink md:p-9"
                data-cursor="link"
              >
                <div className="flex items-start justify-between">
                  <span className="label-mono text-muted transition-colors duration-400 group-hover:text-accent">
                    ({service.number})
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                </div>

                <div className="mt-14">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="display-tight text-[1.65rem] leading-[1.06] text-ink transition-colors duration-400 group-hover:text-paper md:text-[1.9rem]">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ink/40 transition-all duration-400 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                  </div>
                  <p className="mt-4 text-[0.9rem] leading-[1.65] text-ink/62 transition-colors duration-400 group-hover:text-paper/65">
                    {service.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
                    {service.deliverables.map((d) => (
                      <span
                        key={d}
                        className="label-mono text-[10px] text-muted transition-colors duration-400 group-hover:text-paper/40"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
