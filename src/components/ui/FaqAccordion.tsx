"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/faq";
import { cn } from "@/lib/utils";

/**
 * Accessible single-open accordion. Uses button + aria-expanded and an
 * animated panel that collapses for reduced-motion users.
 */
export function FaqAccordion({ items, tone = "light" }: { items: FaqItem[]; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "divide-y rounded-3xl border",
        dark ? "divide-white/10 border-white/10 bg-white/5" : "divide-stone-300/70 border-stone-300/70 bg-stone-50",
      )}
    >
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7"
              >
                <span className={cn("font-display text-lg", dark ? "text-stone-50" : "text-navy-900")}>
                  {item.q}
                </span>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-spring",
                    isOpen ? "rotate-45 bg-copper-500 text-white" : dark ? "bg-white/10 text-stone-200" : "bg-navy-900/5 text-navy-700",
                  )}
                >
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reduce ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "px-6 pb-6 text-[0.95rem] leading-relaxed sm:px-7",
                      dark ? "text-stone-300" : "text-navy-600",
                    )}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
