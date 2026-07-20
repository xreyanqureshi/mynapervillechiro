import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { MapPin, Phone, Mail, CalendarCheck, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/contact/ContactForm";
import { OfficeHours } from "@/components/contact/OfficeHours";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Location in Naperville, IL",
  description:
    "Visit Foundation Chiropractic and Wellness at 1601 Bond St, Suite 107, Naperville, IL 60563. Call (630) 216-4944, view hours and our map, or send us a message.",
  alternates: { canonical: "/contact" },
  openGraph: openGraphFor("/contact"),
};

const mapSrc = `https://www.google.com/maps?q=${SITE.address.mapsQuery}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ])}
      />

      <PageHero
        eyebrow="Get in touch"
        title="Come see us in Naperville."
        lede="Questions before you book? Want to know if we treat your condition? Reach out — a real person reads every message. Or just book online and we'll take it from there."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={SITE.booking.url} size="lg">
            <CalendarCheck className="h-4 w-4" aria-hidden /> {SITE.booking.label}
          </Button>
          <Button href={SITE.contact.phoneHref} variant="light" size="lg" external>
            <Phone className="h-4 w-4" aria-hidden /> {SITE.contact.phone}
          </Button>
        </div>
      </PageHero>

      <Section tone="stone">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          {/* Info column */}
          <div className="space-y-5">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard icon={MapPin} label="Visit us" href={`https://www.google.com/maps/search/?api=1&query=${SITE.address.mapsQuery}`}>
                  {SITE.address.street}
                  <br />
                  {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
                </InfoCard>
                <InfoCard icon={Phone} label="Call us" href={SITE.contact.phoneHref}>
                  {SITE.contact.phone}
                </InfoCard>
                <InfoCard icon={Mail} label="Email us" href={SITE.contact.emailHref}>
                  <span className="break-all">{SITE.contact.email}</span>
                </InfoCard>
                <InfoCard icon={CalendarCheck} label="Book online" href={SITE.booking.url}>
                  Reserve your spot in under a minute
                </InfoCard>
                <InfoCard
                  icon={MessageCircle}
                  label="Text us"
                  href={SITE.contact.smsHref}
                  className="sm:col-span-2"
                >
                  {SITE.contact.sms} · the fastest way to reach us
                </InfoCard>
              </div>
            </Reveal>

            {/* Hours */}
            <Reveal delay={0.08}>
              <OfficeHours />
            </Reveal>

          </div>

          {/* Form column */}
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] border border-stone-300/70 bg-stone-100 p-7 shadow-card sm:p-9">
              {/* Prefer to text — the practice's fastest channel */}
              <div className="mb-7 flex flex-col gap-3 rounded-2xl bg-copper-600/[0.07] p-5 ring-1 ring-copper-600/15 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-lg text-navy-900">Prefer to text?</p>
                  <p className="mt-0.5 text-sm text-navy-600">
                    Text us at{" "}
                    <a
                      href={SITE.contact.smsHref}
                      className="font-semibold text-copper-700 underline underline-offset-2"
                    >
                      {SITE.contact.sms}
                    </a>{" "}
                    for the quickest reply.
                  </p>
                </div>
                <a
                  href={SITE.contact.smsHref}
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-copper-600 px-6 py-3 font-semibold text-white shadow-soft transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-copper-700 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> Text us
                </a>
              </div>

              <h2 className="font-display text-display-sm text-navy-900">Send us a message</h2>
              <p className="mt-2 text-navy-600">We typically reply within one business day.</p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-width location map */}
        <Reveal delay={0.05}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-stone-300/70 shadow-soft">
            <iframe
              title={`Map to ${SITE.name}`}
              src={mapSrc}
              className="h-80 w-full lg:h-[26rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </Section>
    </>
  );
}

function InfoCard({
  icon: Icon,
  label,
  href,
  children,
  className,
}: {
  icon: typeof MapPin;
  label: string;
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group flex flex-col gap-3 rounded-3xl border border-stone-300/70 bg-stone-50 p-6 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:shadow-soft",
        className,
      )}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-copper-400 transition-colors group-hover:bg-copper-500 group-hover:text-white">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-label text-navy-600">{label}</span>
        <span className="mt-1 block text-[0.95rem] font-medium leading-snug text-navy-900">{children}</span>
      </span>
    </a>
  );
}
