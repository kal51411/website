"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Spotlight } from "@/components/ui/spotlight";
import { CORE_PILLARS, PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/[0.08] pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Atmospheric 21st.dev Spotlight & DotPattern */}
      <Spotlight
        className="-top-40 left-0 md:-top-24 md:left-48"
        fill="rgba(52, 211, 153, 0.45)"
      />
      <DotPattern
        width={24}
        height={24}
        cr={1}
        className="text-zinc-700/45 [mask-image:radial-gradient(ellipse_at_center,white_25%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFade delay={0.05} inView>
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/75 px-3.5 py-1.5 text-xs text-zinc-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PROFILE.degree}</span>
            <span className="text-zinc-600">•</span>
            <span className="inline-flex items-center gap-1 text-zinc-400">
              <MapPin className="h-3 w-3 text-emerald-400" />
              {PROFILE.location}
            </span>
            <span className="text-zinc-600">•</span>
            <span className="font-mono text-zinc-400">@{PROFILE.handle}</span>
          </div>
        </BlurFade>

        <BlurFade delay={0.12} inView>
          <div className="mt-7 max-w-4xl">
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="mt-4 bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400 bg-clip-text text-xl font-medium tracking-tight text-transparent sm:text-2xl lg:text-3xl">
              {PROFILE.headline}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.summary}
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
            >
              Explore Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-zinc-900"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-zinc-900"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-zinc-950/80 px-4 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied {PROFILE.email}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  {PROFILE.email}
                </>
              )}
            </button>
          </div>
        </BlurFade>

        {/* Core Focus Bento Strip */}
        <BlurFade delay={0.28} inView>
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CORE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-5 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-zinc-900/75"
              >
                {idx === 0 && (
                  <BorderBeam
                    size={90}
                    duration={9}
                    colorFrom="#34d399"
                    colorTo="#22d3ee"
                    borderWidth={1}
                  />
                )}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    {pillar.label}
                  </span>
                  <Terminal className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-zinc-400" />
                </div>
                <h2 className="mt-2.5 text-base font-semibold text-zinc-100">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
