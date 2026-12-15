"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronRight, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Badge } from "@/components/ui/badge";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type FilterValue = "all" | ProjectItem["category"];

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: "All Systems", value: "all" },
  { label: "GenAI & RAG", value: "genai" },
  { label: "Quant & ML", value: "quant" },
  { label: "Full-Stack AI", value: "fullstack" },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFade inView>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                01 / Featured Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                Selected Engineering Projects
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
                End-to-end systems spanning hybrid document retrieval, calibrated
                quantitative trading, and real-time geospatial marketplaces.
              </p>
            </div>

            {/* Interactive Animated Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-zinc-900/70 p-1"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item.value;
                return (
                  <button
                    key={item.value}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setFilter(item.value)}
                    className={cn(
                      "relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                      isActive
                        ? "text-zinc-950"
                        : "text-zinc-400 hover:text-zinc-200"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-zinc-100"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-6">
          {filteredProjects.map((project, index) => (
            <BlurFade key={project.id} delay={index * 0.06} inView>
              <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/45 p-6 transition-all duration-300 hover:border-white/20 hover:bg-zinc-900/70 sm:p-8">
                {index === 0 && (
                  <BorderBeam
                    size={140}
                    duration={12}
                    colorFrom="#34d399"
                    colorTo="#38bdf8"
                    borderWidth={1}
                  />
                )}

                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-emerald-400">
                        {project.year}
                      </span>
                      <span className="text-zinc-700">/</span>
                      <span className="text-xs font-medium text-zinc-400">
                        {project.categoryLabel}
                      </span>
                      {project.badge && (
                        <Badge
                          variant="outline"
                          className="border-emerald-500/30 bg-emerald-500/10 text-[11px] font-medium text-emerald-300"
                        >
                          {project.badge}
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-zinc-300">
                      {project.subtitle}
                    </p>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-zinc-950/70 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:bg-zinc-900"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub Profile
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                <p className="mt-4 max-w-4xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {project.description}
                </p>

                {/* Architecture Flow Strip */}
                <div className="mt-6 rounded-xl border border-white/[0.07] bg-zinc-950/60 p-3.5">
                  <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    <Layers className="h-3.5 w-3.5 text-emerald-400" />
                    System Architecture
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.architecture.map((node, nodeIdx) => (
                      <React.Fragment key={node}>
                        <span className="rounded-lg border border-white/10 bg-zinc-900/90 px-2.5 py-1 font-mono text-xs text-zinc-200">
                          {node}
                        </span>
                        {nodeIdx < project.architecture.length - 1 && (
                          <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Key Engineering Highlights */}
                <ul className="mt-5 space-y-2 text-sm text-zinc-300">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                      <span className="leading-relaxed text-zinc-300">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
