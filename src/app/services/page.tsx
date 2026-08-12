import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { TreatmentCard } from "@/components/sections/Treatments";
import { ValueGrid } from "@/components/sections/ValueGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Faq } from "@/components/sections/Faq";
import { BookingSection } from "@/components/sections/BookingSection";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/ScrollReveal";
import { careCategories, treatments } from "@/lib/content/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Dentora's dental treatments — from routine cleanings to Invisalign, implants, and cosmetic dentistry.",
  alternates: { canonical: "/services" },
  openGraph: { title: `Services – ${site.name}`, url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <div id="services-intro">
        <PageHero
          eyebrow="Our Services"
          title="Complete Care for Every Smile"
          lead="From routine check-ups to advanced cosmetic and surgical treatments, every service at Dentora is delivered with precision, comfort, and a plan tailored to you."
        />
      </div>

      <div className="container-page">
        <ul className="grid gap-[clamp(0.75rem,1.1vw,1.1rem)] sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={(i % 3) * 90}>
              {/* The grid overrides the rail's fixed card width. */}
              <div className="[&>article]:w-full">
                <TreatmentCard item={item} />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <section className="section">
        <div className="container-page">
          <Reveal>
            <Eyebrow>Care Categories</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="t-h2 mt-7 max-w-[18ch]">
              Every stage of care, under one roof
            </h2>
          </Reveal>

          <div className="mt-[clamp(2.5rem,5vw,5rem)]">
            <ValueGrid items={careCategories} />
          </div>

          <div className="mt-[clamp(2.5rem,5vw,5rem)] grid gap-8 border-t border-[var(--color-line)] pt-10 md:grid-cols-2 md:gap-16">
            <Reveal as="p" className="text-[var(--fs-lead)] leading-[1.5] text-[var(--color-ink-70)]">
              We work with most major insurance providers and handle claims for you,
              so the price we quote is the price you pay. Before any treatment
              begins, you&rsquo;ll receive a written plan that itemizes every step
              and cost.
            </Reveal>
            <Reveal
              as="p"
              delay={90}
              className="text-[var(--fs-lead)] leading-[1.5] text-[var(--color-ink-70)]"
            >
              No insurance? Our in-house membership plan covers two cleanings,
              exams, and X-rays per year, plus 15% off all other treatments &mdash;
              with flexible monthly payment options for larger procedures.
            </Reveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Faq />
      <BookingSection />
    </>
  );
}
