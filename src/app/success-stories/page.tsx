import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { TESTIMONIALS, VIDEO_TESTIMONIALS } from "@/lib/testimonials";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";
import { Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Success Stories & Patient Reviews",
  description:
    "Read and watch real patient success stories from Foundation Chiropractic and Wellness in Naperville, IL — people who got their movement, strength, and lives back.",
  alternates: { canonical: "/success-stories" },
  openGraph: openGraphFor("/success-stories"),
};

export default function SuccessStoriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Success Stories", url: "/success-stories" },
        ])}
      />

      <PageHero
        eyebrow="Success stories"
        title="The results speak for themselves."
        lede="Skeptics who became believers. Athletes who got back under the bar. Parents who can pick up their kids again. These are real Foundation patients."
        crumbs={[{ label: "Home", href: "/" }, { label: "Success Stories" }]}
      />

      {/* Video stories */}
      <Section tone="navy" grain>
        <Reveal>
          <SectionHeading
            eyebrow="Watch"
            title="Hear it in their own words"
            lede="A few patients were kind enough to share their stories on camera."
            tone="light"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_TESTIMONIALS.map((v, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <figure>
                <YouTubeEmbed id={v.youtubeId} title={`${v.name} — ${v.result}`} />
                <figcaption className="mt-3 text-sm text-stone-300">
                  <span className="font-semibold text-stone-100">{v.name}</span>
                  <span className="mx-1.5 text-stone-600">·</span>
                  {v.result}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Written reviews */}
      <Section tone="stone">
        <Reveal>
          <SectionHeading
            eyebrow="In writing"
            title="What patients are saying"
            lede="Unedited words from people who walked in hurting and walked out moving better."
          />
        </Reveal>
        <div className="mt-12 columns-1 gap-5 md:columns-2 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={(i % 2) * 0.06}>
              <figure className="rounded-3xl border border-stone-300/70 bg-stone-50 p-7 shadow-soft">
                <div className="flex items-center justify-between">
                  <Stars count={t.rating ?? 5} />
                  <Quote className="h-7 w-7 text-copper-500/30" aria-hidden />
                </div>
                <blockquote className="mt-4 text-pretty text-[1.05rem] leading-relaxed text-navy-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-stone-300/70 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-semibold text-stone-100">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-navy-900">{t.name}</span>
                    <span className="block text-xs text-navy-600">
                      {t.result}
                      {t.location ? ` · ${t.location}` : ""}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Your turn"
        title="Write your own success story."
        lede="Every story here started with a single first visit. Book yours and let's get to work."
      />
    </>
  );
}
