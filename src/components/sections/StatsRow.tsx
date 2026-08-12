import { Reveal } from "@/components/ui/ScrollReveal";

export const clinicStats = [
  { value: "15+", label: "Years of clinical experience" },
  { value: "12k+", label: "Smiles treated and counting" },
  { value: "98%", label: "Patient satisfaction rating" },
  { value: "9", label: "Specialists across every field" },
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
