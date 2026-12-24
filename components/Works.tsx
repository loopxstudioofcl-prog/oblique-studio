"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "@/data/site";
import { ProjectArtwork } from "@/components/art/ProjectArtwork";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CaseStudyModal } from "@/components/CaseStudyModal";

const filters: ("All" | ProjectCategory)[] = ["All", "Identity", "Digital", "Packaging", "Campaign"];

export function Works() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="bg-paper-2 py-24 md:py-36 lg:py-44">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-8 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="03">Selected Works</SectionLabel>
            <h2 className="display-tight mt-8 text-[clamp(2.8rem,6vw,6rem)]">
              <Reveal>Work that earns</Reveal>
              <Reveal delay={0.08}>
                a <span className="serif-italic text-accent">second look.</span>
              </Reveal>
            </h2>
          </div>
          <Reveal delay={0.15} className="max-w-[340px]">
            <p className="text-[0.98rem] leading-[1.7] text-ink/65">
              A selection of identities, platforms and campaigns built for brands that refuse to
              blend in.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 py-8">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`label-mono relative rounded-full px-4 py-2 transition-colors duration-300 ${
                filter === item ? "text-paper" : "text-ink/60 hover:text-ink"
              }`}
            >
              {filter === item && (
                <motion.span
                  layoutId="work-filter-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          ))}
          <span className="label-mono ml-auto hidden text-muted sm:block">
            ({String(visible.length).padStart(2, "0")}) Projects
          </span>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => {
              const wide = project.size === "wide" && filter === "All";
              return (
                <motion.button
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelected(project)}
                  data-cursor="view"
                  data-cursor-label="VIEW CASE"
                  className={`group block overflow-hidden bg-paper text-left ${
                    wide ? "lg:col-span-12" : "lg:col-span-6"
                  }`}
                >
                  <div className={wide ? "grid lg:grid-cols-12" : ""}>
                    <div
                      className={`relative overflow-hidden bg-paper-2 ${
                        wide ? "aspect-[4/3] lg:col-span-7 lg:aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                        <ProjectArtwork variant={project.artwork} />
                      </div>
                      <span className="pointer-events-none absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-7 md:p-9 ${
                        wide ? "lg:col-span-5 lg:p-12" : ""
                      }`}
                    >
                      <div className="label-mono flex items-center justify-between text-muted">
                        <span className="text-accent">({project.number})</span>
                        <span>
                          {project.category} / {project.year}
                        </span>
                      </div>
                      <div className={wide ? "mt-10 lg:mt-16" : "mt-8"}>
                        <h3
                          className={`display-tight text-ink transition-colors duration-300 group-hover:text-accent ${
                            wide ? "text-[clamp(2.4rem,4vw,4.2rem)]" : "text-[clamp(2rem,3vw,3rem)]"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-3 max-w-[440px] text-[0.95rem] leading-[1.65] text-ink/62">
                          {project.description}
                        </p>
                      </div>
                      <div className="mt-8 flex items-center gap-3 border-t border-ink/12 pt-5 label-mono text-ink/70 transition-colors group-hover:text-accent">
                        View Case Study
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <CaseStudyModal
            project={selected}
            onClose={() => setSelected(null)}
            onNext={() => {
              const idx = projects.findIndex((p) => p.slug === selected.slug);
              setSelected(projects[(idx + 1) % projects.length]);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
