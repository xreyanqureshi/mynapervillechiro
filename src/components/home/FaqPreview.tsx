import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredFaqs } from "@/lib/faq";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function FaqPreview() {
  const items = featuredFaqs().slice(0, 6);

  return (
    <Section tone="stone" id="faq">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Common questions"
            title="The things people ask before booking"
            lede="Straight answers — no fine print. Still wondering about something? Just reach out."
          />
          <Link
            href="/faq"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 link-underline"
          >
            See all FAQs
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <FaqAccordion items={items} />
        </Reveal>
      </div>
    </Section>
  );
}
