"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Briefcase,
  Cpu,
  GraduationCap,
  Home,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { name: "Overview", url: "#hero", icon: Home },
  { name: "Projects", url: "#projects", icon: Briefcase },
  { name: "Skills", url: "#skills", icon: Cpu },
  { name: "Journey", url: "#journey", icon: GraduationCap },
  { name: "Contact", url: "#contact", icon: Mail },
];

export function TubelightNavbar({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState<string>(NAV_ITEMS[0].name);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => ({
      name: item.name,
      el: document.querySelector(item.url),
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = sections.find((s) => s.el === entry.target);
            if (found) setActiveTab(found.name);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((s) => {
      if (s.el) observer.observe(s.el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-4 left-1/2 z-50 -translate-x-1/2 px-3",
        className
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/75 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "relative flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm",
                isActive
                  ? "text-zinc-50"
                  : "text-zinc-400 hover:text-zinc-100"
              )}
            >
              <Icon className="h-4 w-4 sm:hidden" aria-hidden="true" />
              <span className="hidden sm:inline">{item.name}</span>
              <span className="sr-only sm:hidden">{item.name}</span>
              {isActive && (
                <motion.span
                  layoutId="tubelight-pill"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                  }}
                  className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]"
                >
                  <span className="absolute -top-1.5 left-1/2 h-0.5 w-7 -translate-x-1/2 rounded-full bg-emerald-400">
                    <span className="absolute -top-1 -left-2 h-4 w-11 rounded-full bg-emerald-400/25 blur-md" />
                  </span>
                </motion.span>
              )}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
