"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ReviewStats } from "@/lib/reviews";

/**
 * Makes the resolved review stats (live Google data, or a safe fallback)
 * available to any client component — the ReviewsBadge reads it here so it
 * "just works" wherever it's placed, without prop-drilling.
 */
const ReviewsContext = createContext<ReviewStats | null>(null);

export function ReviewsProvider({
  value,
  children,
}: {
  value: ReviewStats;
  children: ReactNode;
}) {
  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>;
}

export function useReviewStats(): ReviewStats | null {
  return useContext(ReviewsContext);
}
