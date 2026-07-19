import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ServicesGrid() {
  return (
    <Section tone="stone" id="services">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Four tools, one integrated plan"
            lede="We rarely use just one. The magic is in combining them — matched to what your body actually needs."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Button href="/services" variant="ghost" className="hidden lg:inline-flex">
            All services <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Button>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 2) * 0.08}>
            <Link
              href={`/services/${s.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-stone-300/70 bg-stone-50 p-7 shadow-soft transition-all duration-300 ease-spring hover:-translate-y-1 hover:border-navy-900/15 hover:shadow-lift sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 p-3 text-copper-400 ring-1 ring-navy-900/10 transition-colors group-hover:bg-copper-500 group-hover:text-white">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <ArrowUpRight className="h-5 w-5 text-navy-300 transition-all duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper-600" aria-hidden />
              </div>
              <h3 className="mt-6 font-display text-2xl text-navy-900">{s.name}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-navy-600">{s.tagline}</p>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 lg:hidden">
        <Button href="/services" variant="outline" className="w-full">
          View all services <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
    </Section>
  );
}
