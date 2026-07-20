import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { FAQS, FAQ_CATEGORIES } from "@/lib/faq";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about chiropractic care at Foundation Chiropractic in Naperville — first visits, insurance & HSA/FSA, whether adjustments hurt, how many visits you'll need, and more.",
  alternates: { canonical: "/faq" },
  openGraph: openGraphFor("/faq"),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(FAQS),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "FAQ", url: "/faq" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="FAQ"
        title="Questions? We've got straight answers."
        lede="Everything patients usually want to know before their first visit. If yours isn't here, reach out — we're always happy to talk it through, no pressure."
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <Section tone="stone">
        <div className="space-y-14">
          {FAQ_CATEGORIES.map((category, ci) => {
            const items = FAQS.filter((f) => f.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category} className="grid gap-6 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12">
                <Reveal>
                  <div className="flex items-baseline gap-3 lg:sticky lg:top-28">
                    <span className="font-display text-sm font-semibold uppercase tracking-label text-copper-700">
                      0{ci + 1}
                    </span>
                    <h2 className="font-display text-display-sm text-navy-900">{category}</h2>
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <FaqAccordion items={items} />
                </Reveal>
              </div>
            );
          })}
        </div>
      </Section>

      <CTASection
        eyebrow="Still have questions?"
        title="Ask us anything."
        lede="Call, message, or just book a first visit — we'll give it to you straight and help you figure out the right next step."
      />
    </>
  );
}
