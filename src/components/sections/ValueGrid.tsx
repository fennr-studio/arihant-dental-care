import { Reveal } from "@/components/ui/ScrollReveal";

export type Value = { title: string; body: string };

/** Three-up supporting points, used on About, Services and Team. */
export function ValueGrid({ items }: { items: readonly Value[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-10 border-t border-[var(--color-line)] pt-10 md:grid-cols-3">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 90}>
          <h3 className="t-h3">{item.title}</h3>
          <p className="mt-3 max-w-[38ch] text-[var(--fs-body)] leading-[1.6] text-[var(--color-muted-strong)]">
            {item.body}
          </p>
        </Reveal>
      ))}
    </ul>
  );
}
