import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ValueProp } from "@/components/home/ValueProp";
import { BenefitCards } from "@/components/home/BenefitCards";
import { MeetDoctor } from "@/components/home/MeetDoctor";
import { Testimonials } from "@/components/home/Testimonials";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Steps } from "@/components/home/Steps";
import { FaqPreview } from "@/components/home/FaqPreview";
import { CTASection } from "@/components/layout/CTASection";

export const metadata: Metadata = {
  title: "Chiropractic & Rehab in Naperville, IL — Slower, Smarter, Stronger",
  description:
    "Foundation Chiropractic and Wellness offers one-on-one chiropractic and rehab in Naperville, IL. We combine adjustments with rehabilitation to fix the root cause — the opposite of crack-and-go care.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProp />
      <BenefitCards />
      <MeetDoctor />
      <Testimonials />
      <ServicesGrid />
      <Steps />
      <FaqPreview />
      <CTASection />
    </>
  );
}
