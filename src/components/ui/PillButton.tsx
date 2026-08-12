import Link from "next/link";
import { PlusIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type Variant = "scrim" | "slate";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Render the trailing square "+" segment. On by default — the reference
   *  uses the split form everywhere except inside the mobile menu. */
  withPlus?: boolean;
  className?: string;
  external?: boolean;
};

const surface: Record<Variant, string> = {
  scrim:
    "bg-[var(--scrim)] text-white backdrop-blur-[14px] hover:bg-[var(--scrim-strong)]",
  slate: "bg-[var(--color-slate-cta)] text-white hover:bg-[var(--color-slate)]",
};

/**
 * The reference's signature CTA: a label pill and a square "+" pill sitting
 * side by side with a hairline gap, sharing one hover state.
 */
export function PillButton({
  href,
  children,
  variant = "scrim",
  withPlus = true,
  className,
  external,
}: Props) {
  const skin = surface[variant];
  const Anchor = external ? "a" : Link;
  const anchorProps = external
    ? { href, target: "_blank", rel: "noreferrer" }
    : { href };

  return (
    <span className={cn("group/pill inline-flex items-stretch gap-[3px]", className)}>
      <Anchor
        {...(anchorProps as { href: string })}
        className={cn(
          "flex items-center rounded-[var(--radius-btn)] px-4 sm:px-5",
          "h-[var(--header-pill-h)] text-[var(--fs-label)] leading-none",
          "transition-colors duration-300 ease-[var(--ease-out-soft)]",
          skin,
        )}
      >
        {children}
      </Anchor>
      {withPlus && (
        <span
          aria-hidden
          className={cn(
            "hidden sm:grid h-[var(--header-pill-h)] w-[var(--header-pill-h)]",
            "place-items-center rounded-[var(--radius-btn)]",
            "transition-colors duration-300 ease-[var(--ease-out-soft)]",
            skin,
          )}
        >
          <PlusIcon className="transition-transform duration-400 ease-[var(--ease-out-soft)] group-hover/pill:rotate-90" />
        </span>
      )}
    </span>
  );
}
