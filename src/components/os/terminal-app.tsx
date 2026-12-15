"use client";

import React, { useEffect, useRef, useState } from "react";
import { findNodeByPath, resolvePath, type FileId } from "@/data/filesystem";
import { PROFILE } from "@/data/portfolio";

interface TerminalLine {
  id: number;
  type: "output" | "command";
  cwd?: string;
  text: string;
}

interface TerminalAppProps {
  onOpenFile: (fileId: FileId) => void;
  onOpenFinder: (path?: string) => void;
  onCloseTerminal: () => void;
}

const INITIAL_LINES: TerminalLine[] = [
  { id: 1, type: "output", text: `Welcome to ${PROFILE.name}'s workspace! 🚀` },
  {
    id: 2,
    type: "output",
    text: `${PROFILE.degree} · ${PROFILE.college} · ${PROFILE.location}`,
  },
  { id: 3, type: "output", text: "Type 'help' to view a list of available commands" },
  { id: 4, type: "output", text: "Feel free to click around, everything's interactive :)" },
];

const QUICK_COMMANDS = [
  "help",
  "ls",
  "cat Desktop/professional-summary/projects.md",
  "cat Desktop/me/about_me.md",
  "open finder",
];

export function TerminalApp({
  onOpenFile,
  onOpenFinder,
  onCloseTerminal,
}: TerminalAppProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [cwd, setCwd] = useState("Desktop");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(10);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const appendOutput = (texts: string[]) => {
    setLines((prev) => [
      ...prev,
      ...texts.map((text) => ({
        id: nextIdRef.current++,
        type: "output" as const,
        text,
      })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const promptLine: TerminalLine = {
      id: nextIdRef.current++,
      type: "command",
      cwd,
      text: trimmed,
    };

    if (!trimmed) {
      setLines((prev) => [...prev, promptLine]);
      return;
    }

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const [cmd, ...args] = trimmed.split(/\s+/);
    const arg = args.join(" ");

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    setLines((prev) => [...prev, promptLine]);

    switch (cmd) {
      case "help": {
        appendOutput([
          "Available commands:",
          "  ls [path]        List files & folders (try: ls, ls me, ls professional-summary)",
          "  cd <dir>         Change directory (cd .. to go up)",
          "  cat <file>       Open a markdown file in the document viewer",
          "  open <target>    Open 'finder' or a file (e.g. open projects.md)",
          "  pwd              Print working directory",
          "  whoami           Display profile summary",
          "  echo <text>      Print text",
          "  clear            Clear terminal output",
          "  exit             Close Terminal window",
        ]);
        break;
      }
      case "pwd": {
        appendOutput([`/Users/${PROFILE.handle}/${cwd}`]);
        break;
      }
      case "whoami": {
        appendOutput([
          `${PROFILE.name} (@${PROFILE.handle}) — ${PROFILE.role}`,
          `${PROFILE.degree} (${PROFILE.period}) @ ${PROFILE.college}`,
          `Location: ${PROFILE.location} | Email: ${PROFILE.email}`,
          `GitHub: ${PROFILE.github}`,
        ]);
        break;
      }
      case "echo": {
        appendOutput([arg]);
        break;
      }
      case "ls": {
        const targetPath = arg ? resolvePath(cwd, arg) : cwd;
        const node = findNodeByPath(targetPath);
        if (!node) {
          appendOutput([`ls: ${arg}: No such file or directory`]);
        } else if (node.type === "file") {
          appendOutput([node.name]);
        } else if (!node.children || node.children.length === 0) {
          appendOutput(["(empty directory)"]);
        } else {
          appendOutput([
            node.children
              .map((c) => (c.type === "dir" ? `${c.name}/` : c.name))
              .join("   "),
          ]);
        }
        break;
      }
      case "cd": {
        const nextPath = resolvePath(cwd, arg || "Desktop");
        const node = findNodeByPath(nextPath);
        if (!node || node.type !== "dir") {
          appendOutput([`cd: no such directory: ${arg}`]);
        } else {
          setCwd(node.path);
        }
        break;
      }
      case "cat":
      case "open": {
        if (!arg) {
          appendOutput([`${cmd}: missing operand`]);
          break;
        }
        if (cmd === "open" && arg.toLowerCase() === "finder") {
          appendOutput(["Opening Finder..."]);
          onOpenFinder(cwd);
          break;
        }

        const resolved = resolvePath(cwd, arg);
        const node = findNodeByPath(resolved);

        // Also allow shorthand like `cat projects.md` from anywhere
        if (!node) {
          const allFiles: Record<string, FileId> = {
            "about_me.md": "about_me.md",
            "projects.md": "projects.md",
            "skills.md": "skills.md",
            "education.md": "education.md",
            "hackathons.md": "hackathons.md",
          };
          const clean = arg.replace(/^.*\//, "");
          if (allFiles[clean]) {
            appendOutput([`Opening ${clean} in viewer...`]);
            onOpenFile(allFiles[clean]);
            break;
          }
        }

        if (!node) {
          appendOutput([`${cmd}: ${arg}: No such file or directory`]);
        } else if (node.type === "dir") {
          if (cmd === "open") {
            appendOutput([`Opening ${node.path} in Finder...`]);
            onOpenFinder(node.path);
          } else {
            appendOutput([`cat: ${arg}: Is a directory`]);
          }
        } else if (node.fileId) {
          appendOutput([`Opening ${node.name} in viewer...`]);
          onOpenFile(node.fileId);
        }
        break;
      }
      case "exit": {
        onCloseTerminal();
        break;
      }
      default: {
        appendOutput([`zsh: command not found: ${cmd}. Type 'help' for commands.`]);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const parts = input.split(" ");
      const last = parts[parts.length - 1];
      const node = findNodeByPath(cwd);
      const match = node?.children?.find((c) => c.name.startsWith(last));
      if (match) {
        parts[parts.length - 1] = match.name;
        setInput(parts.join(" "));
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full flex-col justify-between bg-gray-50 p-3.5 font-mono text-[11px] leading-relaxed text-gray-800 sm:text-xs"
    >
      <div className="space-y-1 overflow-y-auto pr-1">
        {lines.map((line) => (
          <div key={line.id} className="whitespace-pre-wrap break-words">
            {line.type === "command" ? (
              <div>
                <span className="font-semibold text-emerald-700">
                  visitor@{PROFILE.handle}
                </span>{" "}
                <span className="text-gray-500">{line.cwd}</span>{" "}
                <span className="text-gray-700">%</span>{" "}
                <span className="text-black">{line.text}</span>
              </div>
            ) : (
              <div className="text-gray-700">{line.text}</div>
            )}
          </div>
        ))}

        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="shrink-0 font-semibold text-emerald-700">
            visitor@{PROFILE.handle}
          </span>
          <span className="shrink-0 text-gray-500">{cwd}</span>
          <span className="shrink-0 text-gray-700">%</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
            className="min-w-0 flex-1 bg-transparent text-black outline-none caret-emerald-600"
          />
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Subtle clickable quick commands */}
      <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-gray-200 pt-2">
        <span className="text-[10px] text-gray-400">Try:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
            }}
            className="cursor-pointer rounded bg-gray-200/80 px-1.5 py-0.5 text-[10px] text-gray-700 transition hover:bg-gray-300"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
