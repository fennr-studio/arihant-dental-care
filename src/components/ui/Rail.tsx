"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type Props = {
  ariaLabel: string;
  children: React.ReactNode;
  /** Gap between items, in pixels. */
  gap?: number;
  className?: string;
  itemClassName?: string;
};

/**
 * Native horizontal scrolling (so touch, trackpad and keyboard all work for
 * free) with pointer-drag and edge arrows layered on top for desktop mice.
 */
export function Rail({ ariaLabel, children, gap = 12, className }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const distance = first ? first.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: distance * direction, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: 0,
    };
    el.setPointerCapture(e.pointerId);
    el.dataset.dragging = "true";
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el || !drag.current.active) return;
    const delta = e.clientX - drag.current.startX;
    drag.current.moved = Math.abs(delta);
    el.scrollLeft = drag.current.startScroll - delta;
  };

  const endDrag = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el || !drag.current.active) return;
    drag.current.active = false;
    delete el.dataset.dragging;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };

  // Suppress the click that ends a drag so cards don't navigate accidentally.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved > 6) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className={cn("rail px-[var(--gutter)]", className)}
        style={{ gap: `${gap}px` }}
      >
        {children}
      </div>

      <RailArrow side="left" hidden={atStart} onClick={() => step(-1)} />
      <RailArrow side="right" hidden={atEnd} onClick={() => step(1)} />
    </div>
  );
}

function RailArrow({
  side,
  hidden,
  onClick,
}: {
  side: "left" | "right";
  hidden: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Scroll left" : "Scroll right"}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : 0}
      className={cn(
        "absolute top-1/2 z-10 hidden h-12 w-10 -translate-y-1/2 place-items-center md:grid",
        "rounded-[var(--radius-btn)] bg-white/70 text-[var(--color-ink)] backdrop-blur-[10px]",
        "shadow-[0_2px_18px_rgba(0,0,0,0.10)]",
        "transition-all duration-300 ease-[var(--ease-out-soft)] hover:bg-white",
        side === "left" ? "left-2" : "right-2",
        hidden && "pointer-events-none opacity-0",
      )}
    >
      {side === "left" ? <ChevronLeftIcon /> : <ChevronRightIcon />}
    </button>
  );
}
