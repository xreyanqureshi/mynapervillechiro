import { HeartHandshake, CalendarRange, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

const BENEFITS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: HeartHandshake,
    title: "Excellent Service",
    body: "Dr. Tushar fields all communication and provides all care directly — no rotating techs, no conveyor belt. Just focused, one-on-one attention that treats you like a person, not a number.",
  },
  {
    icon: CalendarRange,
    title: "Consistent Care",
    body: "Experience lasting results and feel better and stronger for longer. You see the same doctor who knows your history and goals — a steady plan that builds on itself, visit after visit.",
  },
  {
    icon: Sparkles,
    title: "Enjoy Life Again",
    body: "Do what you love again without pain holding you back. The goal isn't endless appointments — it's getting you back to lifting, running, working, and playing.",
  },
];

export function BenefitCards() {
  return (
    <Section tone="stone">
      <Reveal>
        <SectionHeading
          eyebrow="What you can expect"
          title="Care built around three promises"
          lede="The fundamentals every patient gets, every single visit."
          align="center"
        />
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {BENEFITS.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.1}>
            <Card interactive className="h-full">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-copper-400 ring-1 ring-navy-900/10">
                <b.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-6 font-display text-2xl text-navy-900">{b.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-navy-600">{b.body}</p>
              <span
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-6 font-display text-7xl text-navy-900/[0.04]"
              >
                0{i + 1}
              </span>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
