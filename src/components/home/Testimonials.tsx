"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, BadgeCheck } from "lucide-react";
import { TESTIMONIALS, VIDEO_TESTIMONIALS } from "@/lib/testimonials";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stars } from "@/components/ui/Stars";
import { ReviewsBadge } from "@/components/ui/ReviewsBadge";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === count - 1 && next === 0) ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count],
  );

  const next = useCallback(() => {
    setDir(1);
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (paused || reduce) return;
    timer.current = setInterval(next, AUTOPLAY_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, reduce, next]);

  const t = TESTIMONIALS[index];

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -40 }),
  };

  return (
    <Section tone="cream" id="testimonials">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <SectionHeading
            eyebrow="Patient stories"
            title="Real people. Real results."
            lede="Hear it from patients across Naperville who came in skeptical and left with their lives back."
          />
          <div className="mt-6">
            <ReviewsBadge variant="pill" />
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-800/25 text-navy-800 transition-colors hover:bg-navy-900 hover:text-stone-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-800/25 text-navy-800 transition-colors hover:bg-navy-900 hover:text-stone-100"
          >
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        className="relative mt-10 overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-stone-100 shadow-card sm:p-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        role="group"
        aria-roledescription="carousel"
        aria-label="Patient testimonials"
      >
        <div className="grain absolute inset-0 opacity-30" aria-hidden />
        <Quote className="relative z-10 h-12 w-12 text-copper-500/40" aria-hidden />

        <div className="relative z-10 mt-4 min-h-[13rem] sm:min-h-[11rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <blockquote className="max-w-3xl font-display text-2xl leading-snug text-stone-50 text-pretty sm:text-[1.7rem]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Stars count={t.rating ?? 5} />
                <span className="font-semibold text-stone-100">{t.name}</span>
                {t.result && (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-stone-300">
                    {t.result}
                  </span>
                )}
                {t.location && <span className="text-sm text-stone-400">· {t.location}</span>}
                {t.source && (
                  <span className="inline-flex items-center gap-1 text-xs text-stone-400">
                    <BadgeCheck className="h-3.5 w-3.5 text-copper-400" aria-hidden />
                    Verified {t.source} review
                  </span>
                )}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="relative z-10 mt-8 flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-copper-500" : "w-1.5 bg-white/25 hover:bg-white/50",
              )}
            />
          ))}
        </div>
      </div>

      {/* Video stories */}
      <div className="mt-12">
        <p className="text-xs font-semibold uppercase tracking-label text-navy-600">
          Watch their stories
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_TESTIMONIALS.map((v, i) => (
            <figure key={i}>
              <YouTubeEmbed id={v.youtubeId} title={`${v.name} — ${v.result}`} />
              <figcaption className="mt-3 text-sm text-navy-600">
                <span className="font-semibold text-navy-900">{v.name}</span> — {v.result}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
