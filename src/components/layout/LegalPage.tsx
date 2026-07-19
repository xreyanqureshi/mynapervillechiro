import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/layout/CTASection";

/**
 * Consistent shell for legal/policy pages.
 * The `[&_...]` selectors give us readable, branded prose without a plugin.
 */
export function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro?: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        lede={intro}
        crumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <Section tone="stone">
        <article
          className="
            mx-auto max-w-prose
            text-navy-700
            [&>h2]:mt-12 [&>h2]:font-display [&>h2]:text-2xl [&>h2]:text-navy-900 first:[&>h2]:mt-0
            [&>h3]:mt-8 [&>h3]:font-display [&>h3]:text-xl [&>h3]:text-navy-900
            [&>p]:mt-4 [&>p]:leading-relaxed
            [&>ul]:mt-4 [&>ul]:space-y-2 [&>ul]:pl-5 [&>ul>li]:list-disc [&>ul>li]:marker:text-copper-500
            [&_a]:font-medium [&_a]:text-copper-700 [&_a]:underline [&_a]:underline-offset-2
            [&_strong]:font-semibold [&_strong]:text-navy-900
          "
        >
          <p className="!mt-0 text-sm text-navy-600">Last updated: {updated}</p>
          {children}
        </article>
      </Section>
      <CTASection />
    </>
  );
}
