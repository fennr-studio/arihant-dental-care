import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Rail } from "@/components/ui/Rail";
import { Reveal } from "@/components/ui/ScrollReveal";
import { treatments, type Treatment } from "@/lib/content/services";

export function TreatmentCard({ item }: { item: Treatment }) {
  return (
    <article className="group w-[clamp(15.5rem,23.2vw,22.5rem)] rounded-[var(--radius-card)] bg-[var(--color-surface)] p-3">
      <div className="relative aspect-[13/16] overflow-hidden rounded-[14px] bg-[#eaeaea]">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 810px) 70vw, 24vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="px-1 pb-3 pt-5">
        <h3 className="t-h3">{item.title}</h3>
        <p className="hard-wrap mt-2.5 text-[var(--fs-body)] leading-[1.45] text-[var(--color-muted-strong)]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function Treatments() {
  return (
    <section id="treatments" className="section">
      <div className="container-page flex flex-col items-center text-center">
        <Reveal>
          <Eyebrow>Keep it simple and confident</Eyebrow>
        </Reveal>
        <Reveal delay={90}>
          <h2 className="t-h2 hard-wrap mt-7">
            {"Treatments Designed\nfor Your Smile"}
          </h2>
        </Reveal>
      </div>

      <Reveal delay={140} className="mt-[clamp(2.5rem,4.5vw,4.5rem)]">
        <Rail ariaLabel="Treatments we offer">
          {treatments.map((item) => (
            <TreatmentCard key={item.slug} item={item} />
          ))}
        </Rail>
      </Reveal>
    </section>
  );
}
