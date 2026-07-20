import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services — Chiropractic, Dry Needling, Rehab & Myofascial Release",
  description:
    "Explore our services in Naperville: chiropractic adjustments, dry needling, rehabilitation, and myofascial release — combined into one plan built around your body.",
  alternates: { canonical: "/services" },
  openGraph: openGraphFor("/services"),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ])}
      />

      <PageHero
        eyebrow="What we do"
        title="One integrated plan, drawn from four proven tools."
        lede="We don't pick a single technique and force every patient into it. We combine adjustments, dry needling, rehab, and soft-tissue work — matched to what your body actually needs to heal."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <Section tone="stone">
        <div className="grid gap-6 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-stone-300/70 bg-stone-50 p-8 shadow-soft transition-all duration-300 ease-spring hover:-translate-y-1 hover:shadow-lift sm:p-10"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-copper-400 ring-1 ring-navy-900/10 transition-colors group-hover:bg-copper-500 group-hover:text-white">
                    <s.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-navy-300 transition-all duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper-600" aria-hidden />
                </div>

                <h2 className="mt-6 font-display text-2xl text-navy-900">{s.name}</h2>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-navy-600">{s.intro}</p>

                <ul className="mt-6 grid gap-2.5 border-t border-stone-300/70 pt-6">
                  {s.helpsWith.slice(0, 3).map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm text-navy-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper-600" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>

                <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                  Learn more about {s.name.split(" ")[0].toLowerCase() === "chiropractic" ? "adjustments" : s.name.toLowerCase()}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Not sure what you need?"
        title="That's exactly what your first visit is for."
        lede="You don't have to diagnose yourself. Book a visit and we'll figure out the right combination together."
      />
    </>
  );
}
