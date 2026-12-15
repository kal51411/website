"use client";

import React from "react";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Cpu,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "llm-genai": Cpu,
  "ml-ai": BrainCircuit,
  backend: Server,
  languages: Code2,
  data: BarChart3,
  "systems-tools": Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFade inView>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            02 / Technical Stack
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            Skills &amp; Engineering Matrix
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Core languages, machine learning frameworks, GenAI orchestration
            tooling, and backend infrastructure.
          </p>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <BlurFade
                key={category.id}
                delay={idx * 0.05}
                inView
                className={cn(category.spanClass)}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/45 p-5 transition-colors hover:border-white/20 hover:bg-zinc-900/70 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-950 text-emerald-400">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-zinc-100">
                            {category.title}
                          </h3>
                          <p className="text-xs text-zinc-500">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/10 bg-zinc-950/75 px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/35 hover:text-emerald-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
