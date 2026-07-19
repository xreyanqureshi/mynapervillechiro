"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { ReviewsBadge } from "@/components/ui/ReviewsBadge";
import { Spine } from "@/components/ui/Spine";

const words = ["Slower.", "Smarter.", "Stronger."];

export function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section className="grain relative isolate overflow-hidden bg-stone-200 pt-[calc(var(--ann-h,0px)+4.5rem+2.5rem)] sm:pt-[calc(var(--ann-h,0px)+4.5rem+3.5rem)]">
      {/* Atmospheric gradient wash */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_85%_-10%,rgba(72,120,144,0.16),transparent_60%),radial-gradient(70%_55%_at_-5%_110%,rgba(11,148,68,0.10),transparent_55%)]"
      />
      {/* Oversized ghost glyph for editorial depth */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 select-none font-display text-[26rem] leading-none text-navy-900/[0.03] sm:text-[34rem]"
      >
        F
      </span>

      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-28">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-stone-50/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-label text-navy-700 backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-copper-600" aria-hidden />
              Naperville, IL · Chiropractic + Rehab
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-6 flex items-stretch gap-4 sm:gap-6">
            <Spine className="hidden w-4 shrink-0 sm:flex" />
            <h1 className="font-display text-display-2xl text-navy-900">
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  variants={item}
                  className={`block ${i === 2 ? "text-copper-600" : ""}`}
                >
                  {w}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          <motion.p variants={item} className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-navy-700 sm:text-xl">
            One-on-one chiropractic care that blends precise adjustments with real
            rehabilitation — so we fix the <em className="not-italic font-semibold text-navy-900">root cause</em>,
            not just chase the crack. Built for busy humans who want to move better, age stronger,
            and stay out of the pain cycle.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={SITE.booking.url} size="lg">
              {SITE.booking.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:translate-x-1" aria-hidden />
            </Button>
            <Button href="/about" variant="outline" size="lg">
              Meet Dr. T
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <ReviewsBadge variant="pill" />
            <p className="text-sm text-navy-600">
              Trusted across Naperville &amp; the western suburbs
            </p>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-navy-900/10">
            <SmartImage
              fill
              src="/images/dr-tushar-adjustment.jpg"
              tone="navy"
              alt={`${SITE.doctor.name}, DC performing a hands-on chiropractic adjustment at ${SITE.name}`}
              label="Dr. Tushar · one-on-one care"
              rounded="rounded-[2rem]"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>

          {/* Floating proof card */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.6 }}
            className="absolute -bottom-5 -left-4 w-[15rem] rounded-2xl border border-stone-300/70 bg-stone-50/95 p-4 shadow-card backdrop-blur sm:-left-8"
          >
            <p className="font-display text-3xl font-semibold text-navy-900">1:1</p>
            <p className="mt-1 text-sm leading-snug text-navy-600">
              One patient at a time. Never double-booked, never rushed.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
