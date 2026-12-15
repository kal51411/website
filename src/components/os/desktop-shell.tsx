"use client";

import React, { useState } from "react";
import {
  FileText,
  Folder,
  Mail,
  Terminal as TerminalIcon,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { FinderApp } from "@/components/os/finder-app";
import { MarkdownViewer } from "@/components/os/markdown-viewer";
import { OsWindow } from "@/components/os/os-window";
import { TerminalApp } from "@/components/os/terminal-app";
import type { FileId } from "@/data/filesystem";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type AppKind = "terminal" | "finder" | "viewer";

interface WindowInstance {
  id: string;
  kind: AppKind;
  title: string;
  fileId?: FileId;
  finderPath?: string;
  zIndex: number;
  minimized: boolean;
  initialX: number;
  initialY: number;
  initialWidth: number;
  initialHeight: number;
}

export function DesktopShell() {
  const [topZ, setTopZ] = useState(20);
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<string | null>(
    null
  );

  const [windows, setWindows] = useState<WindowInstance[]>(() => [
    {
      id: "terminal",
      kind: "terminal",
      title: `${PROFILE.name} — zsh`,
      zIndex: 15,
      minimized: false,
      initialX: 280,
      initialY: 110,
      initialWidth: 580,
      initialHeight: 360,
    },
  ]);

  const focusWindow = (id: string) => {
    setTopZ((prev) => {
      const next = prev + 1;
      setWindows((ws) =>
        ws.map((w) =>
          w.id === id ? { ...w, zIndex: next, minimized: false } : w
        )
      );
      return next;
    });
  };

  const closeWindow = (id: string) => {
    setWindows((ws) => ws.filter((w) => w.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows((ws) =>
      ws.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  };

  const openTerminal = () => {
    const existing = windows.find((w) => w.id === "terminal");
    if (existing) {
      focusWindow("terminal");
      return;
    }
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((ws) => [
      ...ws,
      {
        id: "terminal",
        kind: "terminal",
        title: `${PROFILE.name} — zsh`,
        zIndex: nextZ,
        minimized: false,
        initialX: 220,
        initialY: 96,
        initialWidth: 580,
        initialHeight: 360,
      },
    ]);
  };

  const openFinder = (path = "Desktop") => {
    const existing = windows.find((w) => w.id === "finder");
    if (existing) {
      focusWindow("finder");
      return;
    }
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((ws) => [
      ...ws,
      {
        id: "finder",
        kind: "finder",
        title: "Finder",
        finderPath: path,
        zIndex: nextZ,
        minimized: false,
        initialX: 160,
        initialY: 72,
        initialWidth: 680,
        initialHeight: 430,
      },
    ]);
  };

  const openFile = (fileId: FileId) => {
    const winId = `file:${fileId}`;
    const existing = windows.find((w) => w.id === winId);
    if (existing) {
      focusWindow(winId);
      return;
    }

    const nextZ = topZ + 1;
    setTopZ(nextZ);
    const cascade = (windows.length % 6) * 28;
    setWindows((ws) => [
      ...ws,
      {
        id: winId,
        kind: "viewer",
        title: fileId,
        fileId,
        zIndex: nextZ,
        minimized: false,
        initialX: 200 + cascade,
        initialY: 64 + cascade,
        initialWidth: 740,
        initialHeight: 520,
      },
    ]);
  };

  const isTerminalOpen = windows.some((w) => w.id === "terminal");
  const isFinderOpen = windows.some((w) => w.id === "finder");
  const isProjectsOpen = windows.some((w) => w.id === "file:projects.md");
  const isAboutOpen = windows.some((w) => w.id === "file:about_me.md");

  return (
    <div
      onClick={() => setSelectedDesktopIcon(null)}
      className="relative h-screen w-screen overflow-hidden bg-slate-900 select-none"
      style={{
        backgroundImage: "url('/wallpaper.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Subtle readability vignette */}
      <div className="pointer-events-none absolute inset-0 bg-black/15" />

      {/* Top-Left Desktop Icons */}
      <div className="relative z-10 flex w-fit flex-col gap-5 p-6">
        {[
          {
            id: "desktop-terminal",
            label: "Terminal",
            icon: (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900/90 text-emerald-400 shadow-lg ring-1 ring-white/20">
                <TerminalIcon className="h-6 w-6" />
              </div>
            ),
            onOpen: openTerminal,
          },
          {
            id: "desktop-finder",
            label: "Finder",
            icon: (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/95 text-white shadow-lg ring-1 ring-white/30">
                <Folder className="h-6 w-6 fill-white/20" />
              </div>
            ),
            onOpen: () => openFinder("Desktop"),
          },
          {
            id: "desktop-projects",
            label: "projects.md",
            icon: (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 text-gray-700 shadow-lg ring-1 ring-black/10">
                <FileText className="h-6 w-6" />
              </div>
            ),
            onOpen: () => openFile("projects.md"),
          },
          {
            id: "desktop-about",
            label: "about_me.md",
            icon: (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 text-gray-700 shadow-lg ring-1 ring-black/10">
                <FileText className="h-6 w-6" />
              </div>
            ),
            onOpen: () => openFile("about_me.md"),
          },
        ].map((item) => {
          const isSelected = selectedDesktopIcon === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedDesktopIcon(item.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                item.onOpen();
              }}
              className="group flex w-20 cursor-pointer flex-col items-center gap-1.5 text-center focus:outline-none"
            >
              <div
                className={cn(
                  "rounded-xl p-1 transition",
                  isSelected && "bg-white/20 ring-2 ring-blue-400/70"
                )}
              >
                {item.icon}
              </div>
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-xs font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]",
                  isSelected && "bg-blue-600"
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Open OS Windows */}
      {windows
        .filter((w) => !w.minimized)
        .map((win) => (
          <OsWindow
            key={win.id}
            id={win.id}
            title={win.title}
            zIndex={win.zIndex}
            initialX={win.initialX}
            initialY={win.initialY}
            initialWidth={win.initialWidth}
            initialHeight={win.initialHeight}
            titlebarClassName={
              win.kind === "terminal" ? "bg-gray-300" : "bg-gray-200"
            }
            bodyClassName={
              win.kind === "terminal" ? "bg-gray-50" : "bg-white"
            }
            onFocus={() => focusWindow(win.id)}
            onClose={() => closeWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
          >
            {win.kind === "terminal" && (
              <TerminalApp
                onOpenFile={openFile}
                onOpenFinder={openFinder}
                onCloseTerminal={() => closeWindow(win.id)}
              />
            )}
            {win.kind === "finder" && (
              <FinderApp
                initialPath={win.finderPath}
                onOpenFile={openFile}
              />
            )}
            {win.kind === "viewer" && win.fileId && (
              <MarkdownViewer fileId={win.fileId} />
            )}
          </OsWindow>
        ))}

      {/* Bottom macOS Frosted Dock */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed bottom-2.5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/40 bg-gray-50/75 px-3 py-2 shadow-2xl backdrop-blur-xl sm:gap-3 sm:px-4"
      >
        <DockButton
          label="Terminal"
          active={isTerminalOpen}
          onClick={openTerminal}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-emerald-400 shadow-sm">
            <TerminalIcon className="h-5 w-5" />
          </div>
        </DockButton>

        <DockButton
          label="Finder"
          active={isFinderOpen}
          onClick={() => openFinder("Desktop")}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white shadow-sm">
            <Folder className="h-5 w-5 fill-white/20" />
          </div>
        </DockButton>

        <DockButton
          label="projects.md"
          active={isProjectsOpen}
          onClick={() => openFile("projects.md")}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-gray-800 shadow-sm ring-1 ring-black/10">
            <FileText className="h-5 w-5" />
          </div>
        </DockButton>

        <DockButton
          label="about_me.md"
          active={isAboutOpen}
          onClick={() => openFile("about_me.md")}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm ring-1 ring-black/10">
            <FileText className="h-5 w-5" />
          </div>
        </DockButton>

        <div className="mx-0.5 h-8 w-px bg-black/15" />

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          title="GitHub"
          aria-label="GitHub"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm transition hover:-translate-y-1 hover:scale-105"
        >
          <GitHubIcon className="h-5 w-5" />
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
          aria-label="LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a66c2] text-white shadow-sm transition hover:-translate-y-1 hover:scale-105"
        >
          <LinkedInIcon className="h-5 w-5" />
        </a>

        <a
          href={`mailto:${PROFILE.email}`}
          title={PROFILE.email}
          aria-label="Email"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition hover:-translate-y-1 hover:scale-105"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}

function DockButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className="relative flex cursor-pointer flex-col items-center transition hover:-translate-y-1 hover:scale-105"
    >
      {children}
      {active && (
        <span className="mt-1 h-1 w-1 rounded-full bg-black/75" />
      )}
    </button>
  );
}
