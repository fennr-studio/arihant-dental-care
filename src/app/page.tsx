import { Hero } from "@/components/sections/Hero";
import { StatementQuote } from "@/components/sections/StatementQuote";
import { Treatments } from "@/components/sections/Treatments";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TeamShowcase } from "@/components/sections/TeamShowcase";
import { Faq } from "@/components/sections/Faq";
import { BookingSection } from "@/components/sections/BookingSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatementQuote />
      <Treatments />
      <WhyChooseUs />
      <ProcessSteps />
      <TeamShowcase />
      <Faq />
      <BookingSection />
    </>
  );
}
