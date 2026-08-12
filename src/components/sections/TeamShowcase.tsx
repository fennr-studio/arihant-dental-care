import { DoctorCard } from "@/components/cards/DoctorCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/ScrollReveal";
import { doctors } from "@/lib/content/people";

export function TeamShowcase() {
  return (
    <section id="team" className="section">
      <div className="container-page">
        <Reveal>
          <Eyebrow>See who&apos;s behind our success</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="t-h2 hard-wrap mt-7">
            {"Meet Our Experienced\nProfessionals Behind Every\nHealthy, Confident Smile"}
          </h2>
        </Reveal>

        <Reveal
          delay={140}
          className="mt-[clamp(2.5rem,6vw,7.5rem)] flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="t-lead hard-wrap">
            {"Our dedicated team of dentists, hygienists, and specialists is\ncommitted to providing personalized care with compassion, expertise,\nand the latest dental technology. Together, we create a welcoming\nexperience focused on your comfort and long-term oral health."}
          </p>
          <PillButton href="/team" variant="slate" className="shrink-0">
            Meet Our Doctors
          </PillButton>
        </Reveal>
      </div>

      {/* Full-bleed marquee — bleeds past both gutters exactly as in the design.
          Each set carries its own trailing gap so a -50% translate loops
          seamlessly. */}
      <div className="marquee mt-[clamp(2.5rem,4vw,4.5rem)] overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((set) => (
            <ul
              key={set}
              aria-hidden={set === 1}
              className="flex gap-[var(--marquee-gap)] pr-[var(--marquee-gap)]"
              style={{ ["--marquee-gap" as string]: "clamp(0.75rem, 1.1vw, 1.1rem)" }}
            >
              {doctors.map((doctor) => (
                <li key={doctor.name}>
                  <DoctorCard doctor={doctor} hidden={set === 1} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
