import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Tone = "stone" | "navy" | "cream" | "transparent";

const TONE: Record<Tone, string> = {
  stone: "bg-stone-50 text-navy-900",
  cream: "bg-stone-100 text-navy-900",
  navy: "section-dark bg-navy-900 text-stone-100",
  transparent: "",
};

type SectionProps = {
  as?: ElementType;
  tone?: Tone;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Adds the subtle grain texture overlay. */
  grain?: boolean;
  /** Set false to render edge-to-edge without the inner container. */
  contained?: boolean;
  children: ReactNode;
};

export function Section({
  as: Tag = "section",
  tone = "stone",
  id,
  className,
  containerClassName,
  grain,
  contained = true,
  children,
}: SectionProps) {
  const content = contained ? (
    <Container className={containerClassName}>{children}</Container>
  ) : (
    children
  );

  return (
    <Tag
      id={id}
      className={cn(
        "relative isolate py-20 sm:py-24 lg:py-28",
        TONE[tone],
        grain && "grain",
        className,
      )}
    >
      <div className="relative z-10">{content}</div>
    </Tag>
  );
}

/** Eyebrow + heading + optional lede, used at the top of most sections. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={cn(
          "max-w-3xl text-display-md text-balance",
          tone === "light" ? "text-stone-50" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            "max-w-2xl text-pretty text-lg leading-relaxed",
            tone === "light" ? "text-stone-300" : "text-navy-600",
            align === "center" && "mx-auto",
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
