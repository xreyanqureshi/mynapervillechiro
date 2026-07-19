import { Check, X } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const THEM = [
  "Double-booked rooms, 5-minute visits",
  "Mystery cracks, no explanation",
  "Three-times-a-week-forever punch cards",
  "Same adjustment for everyone, no rehab",
  "You leave knowing nothing changed",
];

const US = [
  "One patient at a time, undivided attention",
  "A plan built around your body and goals",
  "Adjustment + rehab so the fix actually holds",
  "Strength work that prevents the next flare-up",
  "You leave understanding your own body",
];

export function ValueProp() {
  return (
    <Section tone="cream" id="why">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Why Foundation"
            title={
              <>
                So many chiropractors in the area, right?
                <span className="text-copper-600"> Let&apos;s do both.</span>
              </>
            }
            lede="Why choose between chiropractic and rehab? No mystery cracks. No loyalty punch cards. Just a no-gimmick plan that evolves with you — and genuine conversations about what's actually best for you."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Them */}
            <div className="rounded-3xl border border-stone-300/70 bg-stone-200/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-label text-navy-600">
                The crack-and-go clinic
              </p>
              <ul className="mt-5 space-y-3.5">
                {THEM.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-snug text-navy-600">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Us */}
            <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-6 text-stone-100 shadow-card">
              <div className="grain absolute inset-0 opacity-40" aria-hidden />
              <p className="relative z-10 text-xs font-semibold uppercase tracking-label text-copper-400">
                Foundation Chiropractic
              </p>
              <ul className="relative z-10 mt-5 space-y-3.5">
                {US.map((t) => (
                  <li key={t} className="flex gap-3 text-sm font-medium leading-snug text-stone-100">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-copper-500">
                      <Check className="h-3 w-3 text-white" aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
