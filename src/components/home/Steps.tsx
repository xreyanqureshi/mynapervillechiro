import { CalendarCheck, ClipboardList, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SITE } from "@/lib/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: CalendarCheck,
    title: "Request an appointment",
    body: "Book online at a time that works for you — in under a minute. No phone tag, no waiting-room marathons.",
  },
  {
    icon: ClipboardList,
    title: "Fill out the forms",
    body: "Check your email and complete a few quick forms so we're fully ready for you when you walk in for your scheduled time.",
  },
  {
    icon: TrendingUp,
    title: "See lasting results",
    body: "After your consultation and treatment, we'll make honest recommendations — and you decide if we're the right fit. No pressure, ever.",
  },
];

export function Steps() {
  return (
    <Section tone="cream" id="get-started">
      <Reveal>
        <SectionHeading
          eyebrow="Getting started"
          title="3 easy steps to feeling like yourself again"
          lede="No referral needed. No runaround. Here's exactly how it works."
          align="center"
        />
      </Reveal>

      <div className="relative mt-16">
        {/* Connecting line on desktop */}
        <div
          aria-hidden
          className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-navy-900/15 to-transparent md:block"
        />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.12} className="relative text-center">
              <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-stone-50 shadow-card ring-4 ring-stone-100">
                <s.icon className="h-6 w-6 text-copper-400" aria-hidden />
              </div>
              <p className="mt-5 font-display text-sm font-semibold uppercase tracking-label text-copper-700">
                Step {i + 1}
              </p>
              <h3 className="mt-2 font-display text-2xl text-navy-900">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-[0.95rem] leading-relaxed text-navy-600">
                {s.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-14 flex justify-center">
        <Button href={SITE.booking.url} size="lg">
          Start with step one — request an appointment
        </Button>
      </div>
    </Section>
  );
}
