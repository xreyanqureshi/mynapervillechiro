import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const BASE =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-spring focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<Variant, string> = {
  // Leaf-green CTA — the primary conversion action (AA-contrast green).
  primary:
    "bg-copper-600 text-white shadow-soft hover:bg-copper-700 hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0",
  // Deep navy — strong secondary.
  secondary:
    "bg-navy-800 text-stone-100 shadow-soft hover:bg-navy-900 hover:-translate-y-0.5 active:translate-y-0",
  // Outline on light surfaces.
  outline:
    "border border-navy-800/30 text-navy-800 hover:border-navy-800 hover:bg-navy-800 hover:text-stone-100",
  // Quiet text button.
  ghost: "text-navy-800 hover:bg-navy-900/5",
  // For use on dark backgrounds.
  light:
    "bg-stone-100 text-navy-900 shadow-soft hover:bg-white hover:-translate-y-0.5 active:translate-y-0",
};

const SIZES: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[0.95rem]",
  lg: "px-8 py-4 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps & ComponentProps<"button"> & { href?: never };
type ButtonAsLink = CommonProps & {
  href: string;
  /** Force external anchor (target/rel) — auto-detected for http(s) links. */
  external?: boolean;
} & Omit<ComponentProps<"a">, "href">;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

  if ("href" in props && props.href) {
    const { href, external, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    const isExternal = external ?? /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
