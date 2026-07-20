import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { CONDITION_CATEGORIES, conditionsByCategory } from "@/lib/conditions";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Conditions We Treat in Naperville",
  description:
    "From low back pain and sciatica to headaches, sports injuries, and pinched nerves — see the conditions Foundation Chiropractic treats with combined adjustment and rehab care.",
  alternates: { canonical: "/conditions" },
  openGraph: openGraphFor("/conditions"),
};

export default function ConditionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Conditions", url: "/conditions" },
        ])}
      />

      <PageHero
        eyebrow="Conditions we treat"
        title="If it's keeping you from your life, let's look at it."
        lede="From everyday aches to stubborn injuries that haven't responded to anything else — here's where our combined adjustment-and-rehab approach makes the biggest difference. Don't see yours? Just ask."
        crumbs={[{ label: "Home", href: "/" }, { label: "Conditions" }]}
      />

      <Section tone="stone">
        <div className="space-y-16">
          {CONDITION_CATEGORIES.map((category, ci) => {
            const items = conditionsByCategory(category);
            if (items.length === 0) return null;
            return (
              <div key={category}>
                <Reveal>
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm font-semibold uppercase tracking-label text-copper-700">
                      0{ci + 1}
                    </span>
                    <h2 className="font-display text-display-sm text-navy-900">{category}</h2>
                  </div>
                  <div className="mt-5 hairline" />
                </Reveal>

                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((c, i) => (
                    <Reveal key={c.slug} delay={(i % 3) * 0.06}>
                      <div className="group h-full rounded-2xl border border-stone-300/70 bg-stone-50 p-6 transition-colors hover:border-navy-900/15">
                        <h3 className="font-display text-lg text-navy-900">{c.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy-600">{c.blurb}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 rounded-3xl border border-dashed border-navy-900/20 bg-stone-100 p-8 text-center">
            <p className="text-lg text-navy-700">
              <span className="font-semibold text-navy-900">Don&apos;t see your condition?</span>{" "}
              That doesn&apos;t mean we can&apos;t help. Reach out and we&apos;ll tell you honestly
              whether we&apos;re the right fit.
            </p>
          </div>
        </Reveal>
      </Section>

      <CTASection
        eyebrow="Get answers"
        title="Let's get to the bottom of it."
        lede="Book a first visit and we'll assess what's really going on — and build a plan to fix it."
      />
    </>
  );
}
