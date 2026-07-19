"use client";

import { Star } from "lucide-react";
import { REVIEWS } from "@/lib/reviews";
import { useReviewStats } from "@/components/ui/ReviewsProvider";
import { cn } from "@/lib/utils";

/** A row of stars with fractional fill (e.g. 4.7 → 4 full + 70% of the 5th). */
function StarRow({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, value - i)) * 100;
        return (
          <span key={i} className="relative inline-block h-4 w-4">
            <Star className="absolute inset-0 h-4 w-4 text-honey-500/30" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
              <Star className="h-4 w-4 fill-honey-500 text-honey-500" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** Small Google "G" mark (inline SVG, brand colors). */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.08-1.92 3.27-4.74 3.27-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
    </svg>
  );
}

type Props = {
  tone?: "light" | "dark";
  variant?: "pill" | "inline" | "block";
  className?: string;
};

/**
 * Social-proof badge. Numbers come from the live Google rating (via
 * ReviewsProvider) and auto-update as reviews are posted. Until real numbers
 * are available it shows a safe "Read our Google reviews" prompt — never a
 * fabricated count.
 */
export function ReviewsBadge({ tone = "light", variant = "pill", className }: Props) {
  const stats = useReviewStats();
  const dark = tone === "dark";

  const rating = stats?.rating ?? REVIEWS.rating;
  const count = stats?.count ?? REVIEWS.count;
  const showNumbers = stats?.verified ?? REVIEWS.verified;

  const label = showNumbers
    ? `Rated ${rating.toFixed(1)} out of 5 from ${count} Google reviews`
    : "Read our reviews on Google";

  // --- Block variant (large, centered) ---
  if (variant === "block") {
    return (
      <div className={cn("flex flex-col items-center gap-2 text-center", className)}>
        {showNumbers ? (
          <>
            <StarRow value={rating} className="scale-125" />
            <p className={cn("font-display text-3xl", dark ? "text-stone-50" : "text-navy-900")}>
              {rating.toFixed(1)} out of 5
            </p>
            <a
              href={REVIEWS.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1.5 text-sm font-medium underline-offset-2 hover:underline",
                dark ? "text-stone-300" : "text-navy-600",
              )}
            >
              <GoogleG className="h-4 w-4" /> Based on {count} Google reviews
            </a>
          </>
        ) : (
          <a
            href={REVIEWS.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium underline-offset-2 hover:underline",
              dark ? "text-stone-300" : "text-navy-600",
            )}
          >
            <GoogleG className="h-4 w-4" /> Read our reviews on Google
          </a>
        )}
      </div>
    );
  }

  // --- Pill / inline variants ---
  const content = showNumbers ? (
    <>
      <GoogleG className="h-4 w-4 shrink-0" />
      <StarRow value={rating} />
      <span className={cn("text-sm font-semibold", dark ? "text-stone-100" : "text-navy-900")}>
        {rating.toFixed(1)}
      </span>
      <span className={cn("text-sm", dark ? "text-stone-400" : "text-navy-600")}>
        {variant === "inline" ? `(${count})` : `from ${count} Google reviews`}
      </span>
    </>
  ) : (
    <>
      <GoogleG className="h-4 w-4 shrink-0" />
      <span className={cn("text-sm font-medium", dark ? "text-stone-200" : "text-navy-700")}>
        Read our reviews on Google
      </span>
    </>
  );

  return (
    <a
      href={REVIEWS.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-2.5 transition-colors",
        variant === "pill" &&
          cn(
            "rounded-full border px-4 py-2 backdrop-blur",
            dark
              ? "border-white/15 bg-white/5 hover:bg-white/10"
              : "border-navy-900/12 bg-stone-50/70 hover:bg-stone-50",
          ),
        className,
      )}
    >
      {content}
    </a>
  );
}
