"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import type { Project } from "@/data/site";
import { ProjectArtwork } from "@/components/art/ProjectArtwork";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Props = {
  project: Project;
  onClose: () => void;
  onNext: () => void;
};

export function CaseStudyModal({ project, onClose, onNext }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    scrollRef.current?.scrollTo({ top: 0 });
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[130] bg-paper text-ink"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <div ref={scrollRef} className="h-full overflow-y-auto">
        {/* Sticky modal bar */}
        <div className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-ink/12 bg-paper/92 px-6 backdrop-blur-xl md:px-12">
          <div className="label-mono flex items-center gap-3">
            <span className="text-accent">CASE ({project.number})</span>
            <span className="hidden text-muted sm:inline">/ {project.title}</span>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 label-mono transition-colors hover:bg-ink hover:text-paper"
            aria-label="Close case study"
          >
            Close <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45 }}
          >
            {/* Hero */}
            <div className="container-wide pt-12 md:pt-20">
              <div className="label-mono flex flex-wrap gap-x-6 gap-y-2 text-muted">
                <span className="text-accent">{project.category}</span>
                <span>{project.industry}</span>
                <span>{project.year}</span>
              </div>
              <h2 className="display-tight mt-6 text-[clamp(3rem,8vw,8rem)]">
                {project.title}
              </h2>
              <p className="mt-6 max-w-2xl text-[1.15rem] leading-[1.6] text-ink/70 md:text-[1.35rem]">
                {project.description}
              </p>
            </div>

            <div className="container-wide mt-12 md:mt-16">
              <div className="aspect-[16/10] w-full overflow-hidden bg-paper-2 md:aspect-[16/8]">
                <ProjectArtwork variant={project.artwork} />
              </div>
            </div>

            {/* Meta grid */}
            <div className="container-wide mt-14 md:mt-20">
              <div className="grid gap-8 border-y border-ink/12 py-8 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <span className="label-mono text-muted">Client</span>
                  <p className="mt-2 text-[1rem] font-medium">{project.client}</p>
                </div>
                <div>
                  <span className="label-mono text-muted">Year</span>
                  <p className="mt-2 text-[1rem] font-medium">{project.year}</p>
                </div>
                <div>
                  <span className="label-mono text-muted">Sector</span>
                  <p className="mt-2 text-[1rem] font-medium">{project.industry}</p>
                </div>
                <div>
                  <span className="label-mono text-muted">Scope</span>
                  <p className="mt-2 text-[0.9rem] leading-[1.5] text-ink/80">
                    {project.services.join(", ")}
                  </p>
                </div>
              </div>
            </div>

            {/* Narrative */}
            <div className="container-wide mt-16 space-y-14 md:mt-24 md:space-y-20">
              {[
                { label: "The Challenge", body: project.challenge },
                { label: "Our Approach", body: project.approach },
                { label: "The Outcome", body: project.outcome },
              ].map((block, i) => (
                <div key={block.label} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <SectionLabel index={`0${i + 1}`}>{block.label}</SectionLabel>
                  </div>
                  <p className="text-[1.1rem] leading-[1.75] text-ink/78 lg:col-span-8 lg:text-[1.3rem]">
                    {block.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Metrics on dark band */}
            <div className="mt-20 bg-ink py-16 text-paper md:mt-28 md:py-24">
              <div className="container-wide">
                <SectionLabel index="04" dark>
                  Measured Impact
                </SectionLabel>
                <div className="mt-10 grid gap-10 sm:grid-cols-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="border-t border-paper/20 pt-6">
                      <div className="display-tight text-[clamp(2.8rem,5vw,4.6rem)] text-accent">
                        {m.value}
                      </div>
                      <p className="label-mono mt-3 text-paper/60">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detail crop */}
            <div className="container-wide py-16 md:py-24">
              <div className="label-mono mb-5 text-muted">Detail Study — {project.title}</div>
              <div className="aspect-[16/9] overflow-hidden bg-paper-2">
                <div className="h-full w-full scale-[1.35]">
                  <ProjectArtwork variant={project.artwork} />
                </div>
              </div>
            </div>

            {/* Next project */}
            <div className="border-t border-ink/12">
              <button
                onClick={onNext}
                className="group flex w-full items-center justify-between gap-6 px-6 py-16 text-left transition-colors hover:bg-ink hover:text-paper md:px-12 md:py-24"
                data-cursor="link"
              >
                <div>
                  <span className="label-mono text-accent">Next Project</span>
                  <div className="display-tight mt-3 text-[clamp(2.4rem,6vw,5.5rem)]">
                    Keep exploring
                  </div>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:border-accent group-hover:text-ink">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
