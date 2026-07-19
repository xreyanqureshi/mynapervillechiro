import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type CardProps = {
  className?: string;
  children: ReactNode;
  /** When set, the whole card becomes a link with hover lift. */
  href?: string;
  interactive?: boolean;
  tone?: "light" | "dark";
};

export function Card({ className, children, href, interactive, tone = "light" }: CardProps) {
  const base = cn(
    "relative overflow-hidden rounded-3xl p-7 sm:p-8",
    tone === "light"
      ? "bg-stone-50 ring-1 ring-stone-300/70"
      : "bg-navy-800 text-stone-100 ring-1 ring-white/10",
    (interactive || href) &&
      "shadow-soft transition-all duration-300 ease-spring hover:-translate-y-1 hover:shadow-lift",
    className,
  );

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cn("block", base)}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cn("block", base)}>
        {children}
      </Link>
    );
  }

  return <div className={base}>{children}</div>;
}
