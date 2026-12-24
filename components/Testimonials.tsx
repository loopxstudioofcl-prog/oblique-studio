"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/site";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef<HTMLDivElement>(null);

  function go(next: number) {
    setDirection(next > index ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  }

  const current = testimonials[index];

  return (
    <section id="testimonials" className="border-t border-ink/12 bg-paper-2 py-24 md:py-36 lg:py-44">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel index="06">Client Voices</SectionLabel>
            <h2 className="display-tight mt-8 text-[clamp(2.6rem,5.4vw,5.2rem)]">
              In their <span className="serif-italic text-accent">words.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="label-mono mr-3 text-muted">
              {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-paper"
              data-cursor="link"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-colors hover:bg-accent hover:border-accent hover:text-ink"
              data-cursor="link"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={ref} className="relative mt-14 md:mt-20">
          <div className="grid gap-6 lg:grid-cols-12">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={current.name}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[380px] flex-col justify-between border border-ink/12 bg-paper p-8 md:min-h-[420px] md:p-14 lg:col-span-9"
              >
                <Quote className="h-9 w-9 text-accent" strokeWidth={1.4} />
                <p className="display-tight mt-10 text-[clamp(1.5rem,3vw,2.65rem)] leading-[1.28] tracking-[-0.03em] text-ink">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <footer className="mt-12 flex items-center gap-4 border-t border-ink/12 pt-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-[0.8rem] font-semibold tracking-wide text-paper">
                    {current.initials}
                  </span>
                  <div>
                    <p className="text-[0.98rem] font-semibold text-ink">{current.name}</p>
                    <p className="label-mono mt-0.5 text-[10px] text-muted">
                      {current.role} — {current.company}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {/* Thumbnail selectors */}
            <div className="flex gap-3 overflow-x-auto lg:col-span-3 lg:flex-col">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => go(i)}
                  className={`flex shrink-0 items-center gap-3 border px-4 py-3 text-left transition-all duration-300 lg:w-full lg:flex-1 ${
                    i === index
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/12 bg-paper/60 text-ink/60 hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  <span className="label-mono text-[10px] text-accent">0{i + 1}</span>
                  <span className="text-[0.9rem] font-medium">{t.company}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
