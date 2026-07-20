import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { Smile, Compass, Sprout, HeartHandshake, GraduationCap, HeartPulse } from "lucide-react";
import { SITE } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";

export const metadata: Metadata = {
  title: "About Dr. Tushar “Dr. T” Rawalji",
  description:
    "Meet Dr. Tushar “Dr. T” Rawalji — National University of Health Sciences grad with 20 years of experience. Why he left high-volume care to build one-on-one chiropractic + rehab in Naperville.",
  alternates: { canonical: "/about" },
  openGraph: openGraphFor("/about"),
};

// Dr. T's "Our Promise" — the values he runs the practice by (from his site).
const PROMISE = [
  {
    icon: Smile,
    title: "Find Comfort",
    body: "We like to think our office is where people hang out and get better. Let's build a positive, easygoing relationship.",
  },
  {
    icon: Compass,
    title: "Lead By Example",
    body: "The care and advice you receive is because we lead from the front and set the standard in our office.",
  },
  {
    icon: Sprout,
    title: "Stay Humble",
    body: "We're all in this together. It took time to get to the state of health you're in, and it will take time to get it better.",
  },
  {
    icon: HeartHandshake,
    title: "Seek Support",
    body: "We're 100% committed to your goals — and if that means finding other professionals to help, we'll do exactly that.",
  },
  {
    icon: GraduationCap,
    title: "Always Learning",
    body: "The world is changing, and we keep finding the best practices to get you better, faster.",
  },
  {
    icon: HeartPulse,
    title: "Consistent Care",
    body: "We strive to give you the care you need to do what you love again — and keep doing it for the long haul.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ])}
      />

      <PageHero
        eyebrow="Our story"
        title={<>Built on a simple belief: people deserve better than crack-and-go.</>}
        lede="Foundation Chiropractic and Wellness exists because Dr. T lived the high-volume grind firsthand — and knew there had to be a better way to actually help people. This is it."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Story */}
      <Section tone="stone">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-pretty text-lg leading-relaxed text-navy-700 [&_strong]:font-semibold [&_strong]:text-navy-900">
              <span className="eyebrow">Meet Dr. T</span>
              <h2 className="!mt-4 text-display-md text-navy-900">From 70&ndash;100 adjustments a day to one patient at a time.</h2>
              <p>
                Dr. Tushar Rawalji &mdash; &ldquo;Dr. T&rdquo; to his patients &mdash; spent years as
                a high-volume chiropractor, adjusting <strong>70 to 100 people a day</strong>. It was
                fast and flashy, but totally unsustainable &mdash; for his patients and for him.
              </p>
              <p>
                Eventually, his own back sent him to the ER. <strong>Twice.</strong> That was the
                wake-up call. The assembly-line model wasn&apos;t actually fixing anyone &mdash; it
                was just keeping them coming back.
              </p>
              <p>
                So he changed everything and built the practice he wished existed: chiropractic
                paired with real rehab, <strong>one patient at a time</strong>, with the time to
                actually solve the problem. Slower, smarter, stronger &mdash; not as a slogan, but as
                the whole point.
              </p>
              <p>
                Dr. T graduated from the <strong>National University of Health Sciences</strong> in
                Lombard, IL in 2005 and has served the Chicagoland area &mdash; with two years in
                Dallas, TX &mdash; for <strong>20 years and counting</strong>. He treats children,
                adults, and athletes, welcomes whole families, and keeps care affordable so people
                can stay well for the long haul.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card ring-1 ring-navy-900/10">
                <SmartImage
                  fill
                  src="/images/dr-tushar.jpg"
                  tone="duo"
                  alt={`Portrait of ${SITE.doctor.name}, DC`}
                  label="Dr. Tushar Rawalji, DC"
                  rounded="rounded-[2rem]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-stone-300/70 bg-stone-50 p-5">
                  <dt className="text-xs font-semibold uppercase tracking-label text-navy-600">Experience</dt>
                  <dd className="mt-1 font-display text-xl text-navy-900">20+ years</dd>
                </div>
                <div className="rounded-2xl border border-stone-300/70 bg-stone-50 p-5">
                  <dt className="text-xs font-semibold uppercase tracking-label text-navy-600">Every visit</dt>
                  <dd className="mt-1 font-display text-xl text-navy-900">1:1 with Dr. T</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Our Promise */}
      <Section tone="cream">
        <Reveal>
          <SectionHeading
            eyebrow="Our promise"
            title="Six promises we make to every patient"
            lede="These aren't wall art — they're the values Dr. T actually runs the practice by."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROMISE.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <div className="flex h-full gap-5 rounded-3xl border border-stone-300/70 bg-stone-50 p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-copper-400">
                  <p.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl text-navy-900">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-600">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Let's talk"
        title="Think we might be a fit?"
        lede="The best way to know is a first visit. Book online, or call and ask us anything first — no pressure, ever."
      />
    </>
  );
}
