"use client";

import React from "react";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { Timeline } from "@/components/ui/timeline";
import { PROFILE } from "@/data/portfolio";

export function JourneySection() {
  const timelineData = [
    {
      title: "2026",
      content: (
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Award className="h-4 w-4" />
            </span>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                24-Hour Hackathon
              </span>
              <h4 className="text-lg font-semibold text-zinc-100">
                Hack Devengers 2.0 (2026)
              </h4>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300">
            Participated with <strong className="text-zinc-100">ParkX</strong> —
            delivering rapid product prototyping, geospatial system design
            (PostgreSQL + PostGIS, Redis, Celery), and full-stack implementation
            under a tight 24-hour sprint.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "ParkX",
              "Rapid Prototyping",
              "System Design",
              "24-Hour Sprint",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-zinc-950/75 px-2.5 py-1 font-mono text-xs text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "2025 – 2028",
      content: (
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-zinc-950 text-zinc-200">
              <GraduationCap className="h-4 w-4" />
            </span>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Undergraduate Degree
              </span>
              <h4 className="text-lg font-semibold text-zinc-100">
                {PROFILE.degree}
              </h4>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-300">
            <span className="font-medium text-zinc-200">{PROFILE.college}</span>
            <span className="inline-flex items-center gap-1 text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {PROFILE.location}
            </span>
          </div>

          <div className="mt-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Relevant Coursework
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PROFILE.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-md border border-white/10 bg-zinc-950/75 px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="journey" className="border-b border-white/[0.08] py-16 sm:py-20">
      <Timeline
        data={timelineData}
        heading="Hackathons & Education"
        subheading="Academic foundation in Artificial Intelligence at SIES College of Commerce and Economics paired with 24-hour hackathon execution."
      />
    </section>
  );
}
