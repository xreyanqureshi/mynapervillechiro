import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { ClipboardList, Stethoscope, Map, Sparkles, ShieldCheck, Wallet, ReceiptText, Check, Shirt, IdCard, FileText, Info } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SITE } from "@/lib/site";
import { FAQS } from "@/lib/faq";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "New Patients — Your First Visit, Insurance & Pricing",
  description:
    "Everything new patients need to know at Foundation Chiropractic in Naperville: what to expect on your first visit, what to bring, insurance & HSA/FSA, and transparent pricing. No referral needed.",
  alternates: { canonical: "/new-patients" },
  openGraph: openGraphFor("/new-patients"),
};

const FIRST_VISIT: { icon: LucideIcon; title: string; body: string; time: string }[] = [
  {
    icon: ClipboardList,
    title: "We get the full picture",
    body: "We start with a real conversation about your history, your symptoms, and — most importantly — what you want to get back to doing.",
    time: "~10 min",
  },
  {
    icon: Stethoscope,
    title: "A thorough assessment",
    body: "Movement screens and orthopedic testing help us pinpoint what's actually driving your pain, not just where it hurts.",
    time: "~15 min",
  },
  {
    icon: Map,
    title: "Your plan, explained",
    body: "We walk you through exactly what we found and lay out a clear, honest plan — including expected cost, before anything starts.",
    time: "~10 min",
  },
  {
    icon: Sparkles,
    title: "Start feeling better",
    body: "In most cases we begin treatment the same day, so you leave your first visit already moving in the right direction.",
    time: "Same day",
  },
];

const PAYMENT: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ShieldCheck,
    title: "Insurance accepted",
    body: "In-network with Blue Cross Blue Shield (BCBS) PPO and Aetna PPO. On another plan? You can still be seen — we'll give you a clear Good Faith Estimate up front.",
  },
  {
    icon: Wallet,
    title: "HSA & FSA welcome",
    body: "Chiropractic care is an eligible expense for most Health Savings and Flexible Spending Accounts. Just bring your card.",
  },
  {
    icon: ReceiptText,
    title: "Transparent pricing",
    body: "You'll get a clear Good Faith Estimate up front. No hidden fees, no surprise bills, no pressure to commit to endless visits.",
  },
];

const BRING: { icon: LucideIcon; text: string }[] = [
  { icon: Shirt, text: "Comfortable clothing you can move in (athletic wear is ideal)" },
  { icon: IdCard, text: "Photo ID and your HSA/FSA or insurance card, if using" },
  { icon: FileText, text: "Any recent imaging or records related to your concern" },
];

export default function NewPatientsPage() {
  const faqItems = FAQS.filter((f) => f.category === "Insurance & Payment" || f.category === "Getting Started");

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(faqItems),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "New Patients", url: "/new-patients" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="New patients"
        title="Your first visit, demystified."
        lede="No referral needed, no runaround, and no surprises. Here's exactly what to expect — from the moment you book to the moment you walk out moving better."
        crumbs={[{ label: "Home", href: "/" }, { label: "New Patients" }]}
      >
        <Button href={SITE.booking.url} size="lg">
          {SITE.booking.label}
        </Button>
      </PageHero>

      {/* First visit timeline */}
      <Section tone="stone">
        <Reveal>
          <SectionHeading
            eyebrow="What to expect"
            title="What your first visit looks like"
            lede="Plan for about 45–60 minutes. Because we see one patient at a time, it never feels rushed."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FIRST_VISIT.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="relative flex h-full flex-col rounded-3xl border border-stone-300/70 bg-stone-50 p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-copper-400">
                    <step.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-copper-700">{step.time}</span>
                </div>
                <h3 className="mt-5 font-display text-lg text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Insurance & payment */}
      <Section tone="cream">
        <Reveal>
          <SectionHeading
            eyebrow="Insurance & payment"
            title="Clear on cost, before you commit"
            lede="We keep the money part simple and honest — exactly like the care."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PAYMENT.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-stone-300/70 bg-stone-50 p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-copper-500/15 text-copper-600">
                  <p.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl text-navy-900">{p.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-navy-600">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Medicare policy */}
        <Reveal delay={0.05}>
          <div className="mt-6 rounded-3xl border border-stone-300/70 bg-stone-100 p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900/5 text-navy-700">
                <Info className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="font-display text-xl text-navy-900">Medicare Policy</h3>
            </div>
            <div className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-navy-600">
              <p>
                At this time, our office is not enrolled as a Medicare provider and is unable to
                provide chiropractic services to Medicare beneficiaries.
              </p>
              <p>
                Federal Medicare regulations require chiropractors who treat Medicare patients to be
                properly enrolled in the Medicare program and to comply with Medicare billing
                requirements. Because our office is not enrolled with Medicare, we are unable to
                schedule or treat Medicare patients.
              </p>
              <p>
                If you are covered by Medicare, we are happy to help direct you to a
                Medicare-enrolled chiropractic provider in the area.
              </p>
            </div>
          </div>
        </Reveal>

        {/* What to bring */}
        <Reveal delay={0.1}>
          <div className="mt-6 rounded-3xl bg-navy-900 p-7 text-stone-100 sm:p-9">
            <h3 className="font-display text-xl text-stone-50">What to bring</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {BRING.map((b) => (
                <li key={b.text} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-copper-400">
                    <b.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-sm leading-snug text-stone-300">{b.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      {/* FAQ */}
      <Section tone="stone">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="Good to know"
              title="New patient questions, answered"
            />
            <ul className="mt-6 space-y-3">
              {["No referral required", "Same-week appointments", "Honest, transparent pricing"].map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-navy-700">
                  <Check className="h-4 w-4 text-copper-600" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={faqItems} />
          </Reveal>
        </div>
      </Section>

      <CTASection
        eyebrow="Ready when you are"
        title="Become a Foundation patient."
        lede="Book your first visit online in under a minute — or call and we'll answer any questions first."
      />
    </>
  );
}
