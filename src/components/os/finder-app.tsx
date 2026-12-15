"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Folder,
  Monitor,
  RotateCw,
} from "lucide-react";
import {
  findNodeByPath,
  type FileId,
  type VfsNode,
} from "@/data/filesystem";
import { cn } from "@/lib/utils";

interface FinderAppProps {
  initialPath?: string;
  onOpenFile: (fileId: FileId) => void;
}

const SIDEBAR_ITEMS = [
  { label: "Desktop", path: "Desktop", icon: Monitor },
  { label: "me", path: "Desktop/me", icon: Folder },
  { label: "professional-summary", path: "Desktop/professional-summary", icon: Folder },
  { label: "Downloads", path: "Downloads", icon: Download },
];

export function FinderApp({
  initialPath = "Desktop",
  onOpenFile,
}: FinderAppProps) {
  const [history, setHistory] = useState<string[]>([initialPath]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const currentPath = history[historyIndex];
  const currentNode = findNodeByPath(currentPath);
  const items: VfsNode[] = currentNode?.children ?? [];

  const navigateTo = (path: string) => {
    if (path === currentPath) return;
    const nextHistory = history.slice(0, historyIndex + 1);
    nextHistory.push(path);
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setSelectedPath(null);
  };

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const handleOpenNode = (node: VfsNode) => {
    if (node.type === "dir") {
      navigateTo(node.path);
    } else if (node.fileId) {
      onOpenFile(node.fileId);
    }
  };

  return (
    <div className="flex h-full flex-col bg-white text-gray-800 select-none">
      {/* Finder Toolbar */}
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-gray-200 bg-gray-100/90 px-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!canGoBack}
            onClick={() => canGoBack && setHistoryIndex((i) => i - 1)}
            aria-label="Back"
            className={cn(
              "rounded p-1 transition",
              canGoBack
                ? "cursor-pointer text-gray-800 hover:bg-gray-200"
                : "cursor-default text-gray-300"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={!canGoForward}
            onClick={() => canGoForward && setHistoryIndex((i) => i + 1)}
            aria-label="Forward"
            className={cn(
              "rounded p-1 transition",
              canGoForward
                ? "cursor-pointer text-gray-800 hover:bg-gray-200"
                : "cursor-default text-gray-300"
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="ml-2 font-mono text-xs font-medium text-gray-600">
            {currentPath}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setRefreshTick((t) => t + 1)}
          aria-label="Refresh file system"
          title="Refresh file system"
          className="cursor-pointer rounded p-1 text-gray-600 transition hover:bg-gray-200 hover:text-gray-900"
        >
          <RotateCw
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-300",
              refreshTick > 0 && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Finder Split View */}
      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="hidden w-44 shrink-0 border-r border-gray-200 bg-gray-100/75 p-2.5 sm:block">
          <p className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
            Favorites
          </p>
          <div className="space-y-0.5">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigateTo(item.path)}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium transition",
                    isActive
                      ? "bg-gray-300/70 text-black"
                      : "text-gray-700 hover:bg-gray-200/60"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-blue-500" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Icon Grid */}
        <div
          onClick={() => setSelectedPath(null)}
          className="flex-1 overflow-auto bg-white p-5"
        >
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-gray-400">
              <Folder className="mb-2 h-10 w-10 text-gray-300" />
              <p className="text-xs font-medium">This folder is empty</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-6">
              {items.map((node) => {
                const isSelected = selectedPath === node.path;
                return (
                  <button
                    key={node.path}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPath(node.path);
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      handleOpenNode(node);
                    }}
                    className="group flex w-24 cursor-pointer flex-col items-center gap-1.5 rounded-lg p-2 text-center focus:outline-none"
                  >
                    <div
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-xl transition",
                        isSelected
                          ? "bg-blue-500/15 ring-2 ring-blue-500/40"
                          : "group-hover:bg-gray-100"
                      )}
                    >
                      {node.type === "dir" ? (
                        <Folder className="h-10 w-10 fill-sky-400 text-sky-500" />
                      ) : (
                        <FileText className="h-9 w-9 text-gray-600" />
                      )}
                    </div>
                    <span
                      className={cn(
                        "line-clamp-2 rounded px-1.5 py-0.5 text-xs font-medium leading-tight",
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "text-gray-800"
                      )}
                    >
                      {node.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Footer status hint */}
      <div className="flex h-6 shrink-0 items-center justify-between border-t border-gray-200 bg-gray-50 px-3 text-[11px] text-gray-500">
        <span>{items.length} items</span>
        <span>Double-click to open</span>
      </div>
    </div>
  );
}
