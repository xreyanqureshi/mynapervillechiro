import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { SITE } from "@/lib/site";

export function MeetDoctor() {
  return (
    <Section tone="navy" grain id="meet">
      <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Portrait */}
        <Reveal>
          <div className="relative mx-auto max-w-sm lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-white/10">
              <SmartImage
                fill
                src="/images/dr-tushar.jpg"
                tone="duo"
                alt={`Portrait of ${SITE.doctor.name}`}
                label="Dr. Tushar Rawalji"
                rounded="rounded-[2rem]"
                sizes="(max-width: 1024px) 80vw, 36vw"
              />
            </div>
            <div className="absolute -right-3 -top-3 rounded-2xl bg-copper-600 px-4 py-3 text-white shadow-glow sm:-right-6">
              <p className="font-display text-lg leading-none">{SITE.doctor.credentials}</p>
              <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-label opacity-90">
                Chiropractic Physician
              </p>
            </div>
          </div>
        </Reveal>

        {/* Story */}
        <Reveal delay={0.1}>
          <span className="eyebrow !text-copper-400">Meet Dr. T</span>
          <h2 className="mt-4 text-display-md text-stone-50 text-balance">
            I used to adjust 70&ndash;100 people a day.
          </h2>

          <div className="mt-6 space-y-4 text-pretty text-stone-300/90 [&_strong]:font-semibold [&_strong]:text-stone-100">
            <p>
              It was fast, flashy, and totally unsustainable &mdash; for them and for me. Eventually,
              my own back sent me to the ER&hellip; <strong>twice</strong>. So yeah &mdash; I changed
              everything.
            </p>
            <p>
              Now, when you work with me, you get the version of chiropractic I wish I&apos;d had
              years ago: <strong>slower, smarter, stronger</strong>. Chiropractic + rehab. Strength
              and skill-building. Actual time spent, actual problem-solving, and results that last
              longer than your drive home.
            </p>
            <p>
              No conveyor belts. No &ldquo;three times a week forever.&rdquo; Just focused,
              one-on-one care designed for busy humans who want to move better, age stronger, and
              stay out of the pain cycle.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-copper-500 pl-5">
            <p className="font-display text-xl text-stone-100">
              &ldquo;If you&apos;re ready for chiropractic that doesn&apos;t just treat you &mdash; but
              actually changes you &mdash; welcome in.&rdquo;
            </p>
            <footer className="mt-2 text-sm text-stone-400">&mdash; {SITE.doctor.name}, {SITE.doctor.credentials}</footer>
          </blockquote>

          <div className="mt-8">
            <Button href="/about" variant="light" size="lg">
              Read the full story
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:translate-x-1" aria-hidden />
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
