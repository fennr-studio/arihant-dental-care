"use client";

import { cn } from "@/lib/utils";

/**
 * Square control used by the testimonial and rail navigation. Disabled state
 * matches the reference: same footprint, reduced surface contrast.
 */
export function IconButton({
  label,
  onClick,
  disabled,
  children,
  className,
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "grid h-11 w-11 place-items-center rounded-[var(--radius-btn)]",
        "bg-[var(--color-surface)] text-[var(--color-ink-70)]",
        "transition-all duration-300 ease-[var(--ease-out-soft)]",
        "hover:bg-[#e4e4e4] active:scale-95",
        "disabled:opacity-45 disabled:pointer-events-none",
        className,
      )}
    >
      {children}
    </button>
  );
}
