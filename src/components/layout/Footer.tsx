import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE } from "@/lib/site";
import { NAV, LEGAL_NAV } from "@/lib/nav";
import { SERVICES } from "@/lib/services";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-stone-300">
      <div className="grain absolute inset-0 opacity-40" aria-hidden />

      {/* CTA band */}
      <div className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-5 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-14">
          <div>
            <p className="eyebrow !text-copper-400">Ready when you are</p>
            <h2 className="mt-3 max-w-xl text-display-sm text-stone-50">
              Let&apos;s build a body that holds up.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={SITE.booking.url} size="lg">
              {SITE.booking.label}
            </Button>
            <Button href={SITE.contact.phoneHref} variant="light" size="lg" external>
              <Phone className="h-4 w-4" aria-hidden /> {SITE.contact.phone}
            </Button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative z-10 mx-auto grid max-w-[1240px] gap-12 px-5 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8 lg:py-16">
        <div className="max-w-xs">
          <Logo tone="light" />
          <p className="mt-5 text-sm leading-relaxed text-stone-400">
            One-on-one chiropractic and rehab in Naperville. Slower, smarter, stronger care that
            treats the root cause — not just the symptom.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Facebook — ${SITE.social.facebookHandle}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-copper-500 hover:text-white"
            >
              <Facebook className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram — ${SITE.social.instagramHandle}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-copper-500 hover:text-white"
            >
              <Instagram className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>

        <nav aria-label="Footer — pages">
          <h3 className="text-xs font-semibold uppercase tracking-label text-stone-500">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-stone-300 transition-colors hover:text-copper-400">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/faq" className="text-stone-300 transition-colors hover:text-copper-400">
                FAQ
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer — services">
          <h3 className="text-xs font-semibold uppercase tracking-label text-stone-500">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-stone-300 transition-colors hover:text-copper-400"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-label text-stone-500">Visit</h3>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" aria-hidden />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${SITE.address.mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-300 transition-colors hover:text-copper-400"
              >
                {SITE.address.street}
                <br />
                {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" aria-hidden />
              <a href={SITE.contact.phoneHref} className="text-stone-300 transition-colors hover:text-copper-400">
                {SITE.contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" aria-hidden />
              <a href={SITE.contact.emailHref} className="break-all text-stone-300 transition-colors hover:text-copper-400">
                {SITE.contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" aria-hidden />
              <span className="text-stone-400">
                Mon–Thu 9–6
                <br />
                Sat 8:30–1 · Closed Fri/Sun
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-6 text-xs text-stone-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-copper-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
