import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { BookingSection } from "@/components/sections/BookingSection";
import { Reveal } from "@/components/ui/ScrollReveal";
import { contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book an appointment at Arihant, or get in touch with our team about treatments, insurance and emergencies.",
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact – ${site.name}`, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <div id="contact-intro">
        <PageHero
          eyebrow="Contact Us"
          title="Get In Touch With Us"
          lead="Whether you're scheduling your first appointment or have a question about our services, our friendly team is here to help. Get in touch today and we'll be happy to assist you."
        />
      </div>

      <div className="container-page">
        <Reveal>
          <dl className="grid gap-x-10 gap-y-8 border-y border-[var(--color-line)] py-10 sm:grid-cols-3">
            <div>
              <dt className="text-[var(--fs-label)] text-[var(--color-muted)]">Call the clinic</dt>
              <dd className="t-h4 mt-2">
                <a href={contact.phoneHref} className="hover:opacity-70">
                  {contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[var(--fs-label)] text-[var(--color-muted)]">Visit us</dt>
              <dd className="t-h4 mt-2 leading-[1.35]">
                {contact.addressLine1}
                <br />
                {contact.addressLine2}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--fs-label)] text-[var(--color-muted)]">Opening hours</dt>
              <dd className="t-h4 mt-2 leading-[1.35]">
                {contact.hoursWeekday}
                <br />
                {contact.hoursSunday}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <BookingSection />
    </>
  );
}
