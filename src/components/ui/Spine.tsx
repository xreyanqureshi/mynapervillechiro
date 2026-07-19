"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The FCW signature: a vertical "vertebrae" column of beads echoing the logo's
 * beaded spine. Sizes taper toward the ends (small → large → small) like a real
 * spinal column, and the lowest beads shift to green — the logo's new-growth
 * leaves. It self-stretches to its parent's height and the beads stack in from
 * the top on load, as if the spine is being built.
 */
const BEADS = [3, 5, 8, 12, 16, 12, 9, 7, 5] as const;

export function Spine({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div
      aria-hidden
      className={cn(
        "relative flex flex-col items-center justify-between self-stretch py-2",
        className,
      )}
    >
      {/* Spinal cord — a hairline backbone the beads sit on. */}
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-navy-500/30 to-copper-500/25" />

      {BEADS.map((size, i) => {
        const growth = i >= BEADS.length - 2; // last two beads = green new growth
        return (
          <motion.span
            key={i}
            initial={reduce ? false : { opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.09, ease }}
            style={{ width: size, height: size }}
            className={cn(
              "relative rounded-full ring-1",
              growth
                ? "bg-copper-500 ring-copper-500/20 shadow-[0_0_12px_-2px_rgba(11,148,68,0.55)]"
                : "bg-navy-500 ring-navy-500/20",
            )}
          />
        );
      })}
    </div>
  );
}
