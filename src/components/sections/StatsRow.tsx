import { Reveal } from "@/components/ui/ScrollReveal";

/**
 * UNVERIFIED — confirm with the clinic before launch.
 *
 * The previous values ("12k+ smiles treated", "98% patient satisfaction",
 * "9 specialists") were template invention and have been removed: they are
 * unfalsifiable performance claims attached to a real medical practice, and
 * the specialist count contradicted the actual roster.
 *
 * What remains is either sourced from public listings or derived from this
 * site's own content. The years figure comes from a directory aggregator,
 * so it still needs the clinic's confirmation.
 */
export const clinicStats = [
  { value: "14+", label: "Years of clinical experience" },
  { value: "6", label: "Days a week, Monday to Saturday" },
  { value: "6", label: "Core treatments under one roof" },
  { value: "All ages", label: "From children to seniors" },
] as const;

export function StatsRow() {
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-10 border-y border-[var(--color-line)] py-[clamp(2.5rem,4vw,4rem)] md:grid-cols-4">
      {clinicStats.map((stat, i) => (
        <Reveal as="li" key={stat.value} delay={i * 80}>
          <p className="t-display-sm">{stat.value}</p>
          <p className="mt-3 max-w-[22ch] text-[var(--fs-body)] text-[var(--color-muted-strong)]">
            {stat.label}
          </p>
        </Reveal>
      ))}
    </ul>
  );
}
