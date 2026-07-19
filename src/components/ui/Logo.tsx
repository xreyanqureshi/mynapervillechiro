import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Brand lockup: the real FCW mark (charcoal letters, slate-blue beaded spine,
 * green new-growth leaves) paired with the full practice name.
 * The mark swaps to a light-on-dark variant when placed on dark surfaces.
 */
export function Logo({
  tone = "dark",
  className,
  compact = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
}) {
  const text = tone === "light" ? "text-stone-50" : "text-navy-900";
  const sub = tone === "light" ? "text-stone-300" : "text-navy-600";
  const src = tone === "light" ? "/images/fcw-logo-light.png" : "/images/fcw-logo.png";

  return (
    <Link
      href="/"
      aria-label="Foundation Chiropractic and Wellness — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <Image
        src={src}
        alt=""
        aria-hidden
        width={189}
        height={101}
        priority
        className="h-9 w-auto shrink-0 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5"
      />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.05rem] font-semibold tracking-tight", text)}>
          Foundation
        </span>
        {!compact && (
          <span className={cn("text-[0.62rem] font-semibold uppercase tracking-label", sub)}>
            Chiropractic &amp; Wellness
          </span>
        )}
      </span>
    </Link>
  );
}
