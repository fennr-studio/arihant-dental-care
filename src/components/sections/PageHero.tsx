import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/ScrollReveal";

/**
 * Shared interior-page opener: eyebrow, display heading, lead paragraph.
 * Top padding clears the fixed header at every breakpoint.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="pb-[clamp(2.5rem,4vw,4rem)] pt-[clamp(7.5rem,12vw,12rem)]">
      <div className="container-page">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="t-display hard-wrap mt-7 max-w-[18ch]">{title}</h1>
        </Reveal>
        {lead && (
          <Reveal delay={140}>
            <p className="t-lead mt-7 max-w-[62ch]">{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
