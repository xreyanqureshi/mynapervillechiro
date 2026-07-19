"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger index — multiplies the base delay for sequential reveals. */
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span";
  once?: boolean;
};

/**
 * Subtle scroll-triggered fade-up. Honors prefers-reduced-motion by
 * rendering the content statically with no transform.
 */
export function Reveal({ children, delay = 0, y = 18, className, as = "div", once = true }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
