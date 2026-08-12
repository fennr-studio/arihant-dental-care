import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ValueGrid } from "@/components/sections/ValueGrid";
import { BookingSection } from "@/components/sections/BookingSection";
import { DoctorCard } from "@/components/cards/DoctorCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/ScrollReveal";
import { doctors } from "@/lib/content/people";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the experienced dentists and specialists behind every healthy, confident smile at Arihant.",
  alternates: { canonical: "/team" },
  openGraph: { title: `Our Team – ${site.name}`, url: "/team" },
};

const philosophy = [
  {
    title: "Qualified across disciplines",
    body: "Orthodontics, gum care, root canal treatment, and oral surgery — handled in-house, and referred on when a case genuinely calls for it.",
  },
  {
    title: "Always learning",
    body: "We keep up with continuing education so treatment plans reflect current evidence, not habit.",
  },
  {
    title: "Gentle by training",
    body: "Our whole team is trained in anxiety-aware care, from first phone call to final follow-up.",
  },
] as const;

export default function TeamPage() {
  return (
    <>
      <div id="team-intro">
        <PageHero
          eyebrow="Our Team"
          title="The People Behind Your Smile"
          lead="Our dedicated team of dentists, hygienists, and specialists is committed to providing personalized care with compassion, expertise, and the latest dental technology."
        />
      </div>

      <div className="container-page">
        <ul className="grid gap-x-[clamp(0.75rem,1.1vw,1.1rem)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, i) => (
            <Reveal as="li" key={doctor.name} delay={(i % 3) * 90}>
              <div className="[&>a]:w-full">
                <DoctorCard doctor={doctor} />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <section className="section">
        <div className="container-page grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Our Philosophy</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="t-h2 mt-7 max-w-[16ch]">
                One team, one plan for your smile
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140} className="flex flex-col gap-6">
            <p className="text-[var(--fs-lead)] leading-[1.5] text-[var(--color-ink-70)]">
              Most dental problems don&rsquo;t belong to a single specialty &mdash;
              and neither does our care. Your case is reviewed collaboratively, so an
              implant, an alignment issue, and a cosmetic goal become one coordinated
              plan instead of three separate referrals.
            </p>
            <p className="text-[var(--fs-body)] leading-[1.65] text-[var(--color-muted-strong)]">
              Our clinicians keep their training current, and our assistants learn
              alongside them. When techniques improve, our patients feel it first.
            </p>
          </Reveal>
        </div>

        <div className="container-page mt-[clamp(3rem,6vw,6rem)]">
          <ValueGrid items={philosophy} />
        </div>
      </section>

      <BookingSection />
    </>
  );
}
