import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES, getService } from "@/lib/services";
import { CONDITIONS } from "@/lib/conditions";
import { SITE } from "@/lib/site";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: `${service.name} in Naperville, IL`,
    description: service.intro.slice(0, 155),
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: "website",
      url: `/services/${service.slug}`,
      siteName: SITE.name,
      title: `${service.name} — ${SITE.shortName}`,
      description: service.tagline,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: service.name }],
    },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const related = CONDITIONS.filter((c) => service.relatedConditions.includes(c.slug));
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: service.name, url: `/services/${service.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={service.tagline}
        title={service.name}
        lede={service.intro}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      >
        <Button href={SITE.booking.url} size="lg">
          {SITE.booking.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:translate-x-1" aria-hidden />
        </Button>
      </PageHero>

      {/* Helps with + image */}
      <Section tone="stone">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow">Is this for you?</span>
            <h2 className="mt-4 text-display-md text-navy-900">What it helps with</h2>
            <ul className="mt-7 space-y-4">
              {service.helpsWith.map((h) => (
                <li key={h} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copper-500/15 text-copper-600">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="text-lg text-navy-700">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-card ring-1 ring-navy-900/10">
              <SmartImage
                fill
                src={service.image}
                tone="navy"
                alt={service.image ? `${SITE.doctor.name}, DC performing ${service.name.toLowerCase()} at ${SITE.name}` : `${service.name} at ${SITE.name}`}
                label={service.name}
                rounded="rounded-[2rem]"
                className="object-[50%_32%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* What to expect */}
      <Section tone="cream">
        <Reveal>
          <SectionHeading
            eyebrow="What to expect"
            title="How a visit actually goes"
            lede="No surprises, no pressure. Here's the rhythm of this part of your care."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {service.whatToExpect.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="relative h-full rounded-3xl border border-stone-300/70 bg-stone-50 p-7">
                <span className="font-display text-5xl text-navy-900/10">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl text-navy-900">{step.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-navy-600">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Related conditions */}
      {related.length > 0 && (
        <Section tone="stone">
          <Reveal>
            <SectionHeading
              eyebrow="Related conditions"
              title="Commonly used to treat"
              lede="A few of the issues this approach is especially well-suited for."
            />
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {related.map((c) => (
              <Link
                key={c.slug}
                href="/conditions"
                className="rounded-full border border-navy-800/20 bg-stone-50 px-5 py-2.5 text-sm font-medium text-navy-800 transition-colors hover:border-navy-800 hover:bg-navy-900 hover:text-stone-100"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* Other services */}
      <Section tone="navy" grain>
        <Reveal>
          <SectionHeading
            eyebrow="Explore more"
            title="Other ways we help"
            tone="light"
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {others.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 transition-all duration-300 ease-spring hover:-translate-y-1 hover:bg-white/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-copper-500/15 text-copper-400">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl text-stone-50">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-copper-400">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
