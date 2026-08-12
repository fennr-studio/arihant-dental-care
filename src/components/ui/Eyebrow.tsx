import { DotGridIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Section label: a 3x3 dot grid followed by lowercase-cased copy.
 * Appears above every major heading in the reference.
 */
export function Eyebrow({
  children,
  className,
  tone = "muted",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "muted" | "light";
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[var(--fs-label)] leading-none",
        tone === "light" ? "text-white/85" : "text-[var(--color-muted)]",
        className,
      )}
    >
      <DotGridIcon className="shrink-0 opacity-70" />
      {children}
    </p>
  );
}
