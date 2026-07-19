import { Check } from "lucide-react";
import { SITE } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";

const POINTS = [
  "What actually happens in a session",
  "How adjustment + rehab work together",
  "Why one-on-one time changes the result",
];

export function Explainer() {
  return (
    <Section tone="cream" id="how-it-works">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">See how it works</span>
          <h2 className="mt-4 text-display-md text-navy-900 text-balance">
            Curious what working with Dr. T actually looks like?
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-navy-600">
            Watch this quick video to see how one-on-one chiropractic care combined with rehab gets
            you moving again — no jargon, no gimmicks.
          </p>
          <ul className="mt-7 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-navy-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copper-500/15 text-copper-700">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href={SITE.booking.url} size="lg">
              {SITE.booking.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-[1.75rem] shadow-card ring-1 ring-navy-900/10">
            <YouTubeEmbed id={SITE.media.explainerVideoId} title={SITE.media.explainerTitle} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
