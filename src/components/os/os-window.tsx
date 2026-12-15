"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface OsWindowProps {
  id: string;
  title: string;
  zIndex: number;
  initialX: number;
  initialY: number;
  initialWidth: number;
  initialHeight: number;
  minWidth?: number;
  minHeight?: number;
  titlebarClassName?: string;
  bodyClassName?: string;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  children: React.ReactNode;
}

export function OsWindow({
  title,
  zIndex,
  initialX,
  initialY,
  initialWidth,
  initialHeight,
  minWidth = 300,
  minHeight = 220,
  titlebarClassName,
  bodyClassName,
  onFocus,
  onClose,
  onMinimize,
  children,
}: OsWindowProps) {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const [size, setSize] = useState({
    width: initialWidth,
    height: initialHeight,
  });
  const [isMaximized, setIsMaximized] = useState(false);

  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeRef = useRef<{
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  // Clamp initial dimensions to viewport on mobile/small screens
  useEffect(() => {
    const clampToViewport = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxW = Math.max(280, vw - 16);
      const maxH = Math.max(220, vh - 96);

      setSize((prev) => ({
        width: Math.min(prev.width, maxW),
        height: Math.min(prev.height, maxH),
      }));

      setPos((prev) => ({
        x: Math.max(8, Math.min(prev.x, vw - Math.min(initialWidth, maxW) - 8)),
        y: Math.max(8, Math.min(prev.y, vh - Math.min(initialHeight, maxH) - 80)),
      }));
    };

    clampToViewport();
    window.addEventListener("resize", clampToViewport);
    return () => window.removeEventListener("resize", clampToViewport);
  }, [initialWidth, initialHeight]);

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (dragRef.current) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        const maxX = Math.max(0, window.innerWidth - 120);
        const maxY = Math.max(0, window.innerHeight - 100);
        setPos({
          x: Math.max(-size.width + 120, Math.min(maxX, dragRef.current.origX + dx)),
          y: Math.max(0, Math.min(maxY, dragRef.current.origY + dy)),
        });
      } else if (resizeRef.current) {
        const dx = e.clientX - resizeRef.current.startX;
        const dy = e.clientY - resizeRef.current.startY;
        setSize({
          width: Math.max(
            minWidth,
            Math.min(window.innerWidth - pos.x - 8, resizeRef.current.origW + dx)
          ),
          height: Math.max(
            minHeight,
            Math.min(window.innerHeight - pos.y - 72, resizeRef.current.origH + dy)
          ),
        });
      }
    },
    [minHeight, minWidth, pos.x, pos.y, size.width]
  );

  const handlePointerUpRef = useRef<() => void>(() => {});

  const handlePointerUp = useCallback(() => {
    dragRef.current = null;
    resizeRef.current = null;
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerup", handlePointerUpRef.current);
  }, [handlePointerMove]);

  useEffect(() => {
    handlePointerUpRef.current = handlePointerUp;
  }, [handlePointerUp]);

  useEffect(() => {
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized) return;
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const startResize = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized) return;
    e.stopPropagation();
    onFocus();
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origW: size.width,
      origH: size.height,
    };
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const style: React.CSSProperties = isMaximized
    ? {
        left: 8,
        top: 8,
        width: "calc(100vw - 16px)",
        height: "calc(100vh - 82px)",
        zIndex,
      }
    : {
        left: pos.x,
        top: pos.y,
        width: size.width,
        height: size.height,
        zIndex,
      };

  return (
    <div
      onMouseDown={onFocus}
      style={style}
      className="fixed flex flex-col overflow-hidden rounded-xl border border-gray-300/90 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition-[box-shadow] duration-150"
    >
      {/* macOS Titlebar */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={() => setIsMaximized((prev) => !prev)}
        className={cn(
          "flex h-9 shrink-0 cursor-grab items-center justify-between border-b border-gray-300/80 bg-gray-200 px-3 select-none active:cursor-grabbing",
          titlebarClassName
        )}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="group flex h-3 w-3 cursor-pointer items-center justify-center rounded-full bg-[#ff5f57] ring-1 ring-black/10 transition hover:brightness-95"
          >
            <span className="hidden text-[9px] font-bold leading-none text-black/60 group-hover:block">
              ×
            </span>
          </button>
          <button
            type="button"
            onClick={onMinimize}
            aria-label={`Minimize ${title}`}
            className="group flex h-3 w-3 cursor-pointer items-center justify-center rounded-full bg-[#febc2e] ring-1 ring-black/10 transition hover:brightness-95"
          >
            <span className="hidden text-[9px] font-bold leading-none text-black/60 group-hover:block">
              −
            </span>
          </button>
          <button
            type="button"
            onClick={() => setIsMaximized((prev) => !prev)}
            aria-label={`Maximize ${title}`}
            className="group flex h-3 w-3 cursor-pointer items-center justify-center rounded-full bg-[#28c840] ring-1 ring-black/10 transition hover:brightness-95"
          >
            <span className="hidden text-[9px] font-bold leading-none text-black/60 group-hover:block">
              +
            </span>
          </button>
        </div>

        <span className="truncate px-3 text-xs font-semibold text-black/75 sm:text-sm">
          {title}
        </span>

        <div className="w-12" />
      </div>

      {/* Window Body */}
      <div className={cn("relative min-h-0 flex-1 overflow-auto", bodyClassName)}>
        {children}
      </div>

      {/* SE Resize Handle */}
      {!isMaximized && (
        <div
          onPointerDown={startResize}
          aria-hidden="true"
          className="absolute right-0 bottom-0 h-4 w-4 cursor-nwse-resize"
        >
          <svg
            viewBox="0 0 12 12"
            className="h-full w-full p-0.5 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.3}
          >
            <path d="M10 3L3 10M10 7L7 10" />
          </svg>
        </div>
      )}
    </div>
  );
}
