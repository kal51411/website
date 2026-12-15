"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { BlurFade } from "@/components/ui/blur-fade";
import { Dock, DockIcon } from "@/components/ui/dock";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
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
    <footer id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFade inView>
          <div className="rounded-3xl border border-white/10 bg-zinc-900/45 p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                  04 / Contact
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                  Let&apos;s build something meaningful.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Open to AI/ML engineering internships, research collaborations,
                  and full-stack GenAI product builds. Based in {PROFILE.location}.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-left transition hover:border-emerald-500/40"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                        Email
                      </p>
                      <p className="font-mono text-xs text-zinc-200">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  {copied ? (
                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-zinc-500" />
                  )}
                </button>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 transition hover:border-white/25"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                        Phone
                      </p>
                      <p className="font-mono text-xs text-zinc-200">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 transition hover:border-white/25"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 shrink-0 text-zinc-200" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                        GitHub
                      </p>
                      <p className="font-mono text-xs text-zinc-200">
                        github.com/{PROFILE.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 transition hover:border-white/25"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-zinc-200" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                        LinkedIn
                      </p>
                      <p className="font-mono text-xs text-zinc-200">
                        in/kal7413323
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" />
                </a>
              </div>
            </div>

            {/* MagicUI Floating Dock */}
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                <span>
                  {PROFILE.name} ({PROFILE.handle}) · {PROFILE.location}
                </span>
              </div>

              <Dock
                iconSize={36}
                iconMagnification={48}
                className="mt-0 h-[50px] border-white/10 bg-zinc-950/80"
              >
                <DockIcon>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-full w-full items-center justify-center text-zinc-300 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                </DockIcon>
                <DockIcon>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-full w-full items-center justify-center text-zinc-300 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                </DockIcon>
                <DockIcon>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Email"
                    className="flex h-full w-full items-center justify-center text-zinc-300 hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </DockIcon>
                <DockIcon>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    aria-label="Phone"
                    className="flex h-full w-full items-center justify-center text-zinc-300 hover:text-white"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </DockIcon>
              </Dock>
            </div>
          </div>
        </BlurFade>
      </div>
    </footer>
  );
}
