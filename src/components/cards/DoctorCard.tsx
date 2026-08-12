import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/icons";
import type { Doctor } from "@/lib/content/people";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * On hover the media mask opens a concave notch in the bottom-right corner,
 * revealing the arrow badge behind it — the reference's signature card detail.
 */
export function DoctorCard({
  doctor,
  className,
  hidden,
}: {
  doctor: Doctor;
  className?: string;
  hidden?: boolean;
}) {
  return (
    <a
      href={contact.phoneHref}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={cn(
        "notch-card group block w-[clamp(14rem,24vw,23rem)] shrink-0",
        className,
      )}
    >
      <div className="relative">
        <div className="notch-media relative aspect-[17/20] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface)]">
          <Image
            src={doctor.image}
            alt={`${doctor.name}, ${doctor.role}`}
            fill
            sizes="(max-width: 810px) 60vw, 24vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
        </div>
        <span
          aria-hidden
          className={cn(
            "absolute bottom-0 right-0 grid h-[62px] w-[62px] place-items-center",
            "text-[var(--color-ink)] opacity-0 transition-opacity duration-400",
            "ease-[var(--ease-out-soft)] group-hover:opacity-100 group-focus-within:opacity-100",
          )}
        >
          <ArrowUpRightIcon size={22} />
        </span>
      </div>

      <h3 className="t-h3 mt-5">{doctor.name}</h3>
      <p className="mt-1.5 text-[var(--fs-lead)] tracking-[-0.015em] text-[var(--color-muted)]">
        {doctor.role}
      </p>
    </a>
  );
}
