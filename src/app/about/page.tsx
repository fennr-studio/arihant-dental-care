import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { StatsRow } from "@/components/sections/StatsRow";
import { ValueGrid } from "@/components/sections/ValueGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { BookingSection } from "@/components/sections/BookingSection";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/ScrollReveal";
import { media, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Dentora was built around one idea: dentistry should feel calm, personal and precise. Meet the clinic behind healthier, more confident smiles.",
  alternates: { canonical: "/about" },
  openGraph: { title: `About – ${site.name}`, url: "/about" },
};

const values = [
  {
    title: "Honesty first",
    body: "We only recommend treatment you actually need, explained in plain language with clear pricing before we begin.",
  },
  {
    title: "Comfort by design",
    body: "Noise-cancelling headphones, warm blankets, and sedation options make every visit as calm as possible.",
  },
  {
    title: "Technology that helps",
    body: "3D imaging, digital scans, and same-day crowns mean fewer visits, faster healing, and better outcomes.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <div id="about-intro">
        <PageHero
          eyebrow="About Dentora"
          title="Dedicated to Healthier, More Confident Smiles"
          lead="Since opening our doors, Dentora has been built around one simple idea: dentistry should feel calm, personal, and precise. Our team combines advanced technology with a comfort-first approach so every visit leaves you smiling."
        />
      </div>

      <div className="container-page">
        <Reveal className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface)]">
          <Image
            src={media.aboutHero}
            alt="Modern, calm dental treatment room at Dentora"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </Reveal>

        <div className="mt-[clamp(3rem,6vw,6rem)]">
          <StatsRow />
        </div>
      </div>

      <section className="section">
        <div className="container-page grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Our Story</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="t-h2 mt-7 max-w-[16ch]">
                Care that started with a simple promise
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140} className="flex flex-col gap-6">
            <p className="text-[var(--fs-lead)] leading-[1.5] text-[var(--color-ink-70)]">
              Dentora began with a single treatment room and one belief: going to
              the dentist shouldn&rsquo;t feel like something to endure. From our
              first patient onward, we designed every detail &mdash; from the light
              in our waiting area to the way we explain each procedure &mdash;
              around calm, clarity, and trust.
            </p>
            <p className="text-[var(--fs-body)] leading-[1.65] text-[var(--color-muted-strong)]">
              Today, our team of nine specialists covers everything from preventive
              care to full-mouth restoration, supported by 3D imaging, same-day
              crowns, and digital treatment planning. But the promise hasn&rsquo;t
              changed: honest advice, gentle hands, and a plan that fits your life
              &mdash; not the other way around.
            </p>
            <p className="text-[var(--fs-body)] leading-[1.65] text-[var(--color-muted-strong)]">
              We measure success in quiet moments: a nervous patient who falls
              asleep in the chair, a teenager smiling freely in photos again, a
              family that&rsquo;s been with us for a decade. That&rsquo;s the work
              we&rsquo;re proudest of.
            </p>
          </Reveal>
        </div>

        <div className="container-page mt-[clamp(3rem,6vw,6rem)]">
          <ValueGrid items={values} />
        </div>
      </section>

      <WhyChooseUs />
      <BookingSection />
    </>
  );
}
