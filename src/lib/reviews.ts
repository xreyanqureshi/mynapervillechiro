import { SITE } from "./site";

/**
 * Reviews / social proof config.
 *
 * Two ways to show real numbers on the review badge:
 *  1. LIVE (recommended): set the GOOGLE_PLACES_API_KEY env var. The badge then
 *     pulls the live Google rating + review count and auto-updates as new reviews
 *     are posted (refreshed every few hours). Optionally set `placeId` below to
 *     skip the lookup step.
 *  2. MANUAL: put your real numbers in `rating`/`count` and set `verified: true`.
 *
 * Until one of those is done, the badge shows a safe fallback with NO numbers —
 * we never display a fabricated review count.
 */
export const REVIEWS = {
  source: "Google",
  rating: 5.0,
  count: 42,
  /** Set true only once `rating`/`count` reflect your real Google profile. */
  verified: false,
  /** Where "Read reviews" / "Leave a review" links point. */
  url: "https://www.google.com/maps/place/?q=place_id:ChIJPa6b8-b5DogRO__PGqmFE9M",
  /** Optional: your Google Place ID. If blank, we look it up from the name + address. */
  placeId: "ChIJPa6b8-b5DogRO__PGqmFE9M",
} as const;

export type ReviewStats = {
  rating: number;
  count: number;
  source: string;
  /** True when we have real numbers to display (live API or manually verified). */
  verified: boolean;
};

/**
 * Server-side: fetch the live Google rating + review count so the badge
 * auto-updates as new reviews come in. Returns null when GOOGLE_PLACES_API_KEY
 * isn't set (so the site stays fully static until it's configured).
 */
export async function getLiveReviewStats(): Promise<{ rating: number; count: number } | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;

  try {
    let placeId: string = REVIEWS.placeId;

    // Resolve the Place ID from the business name + address if not provided.
    if (!placeId) {
      const input = encodeURIComponent(`${SITE.name} ${SITE.address.full}`);
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${input}&inputtype=textquery&fields=place_id&key=${key}`,
        { next: { revalidate: 86400 } }, // place id changes ~never; cache a day
      );
      const data = await res.json();
      placeId = data?.candidates?.[0]?.place_id ?? "";
      if (!placeId) return null;
    }

    const res = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total&key=${key}`,
      { next: { revalidate: 21600 } }, // refresh the rating/count every 6 hours
    );
    const data = await res.json();
    const result = data?.result;
    if (!result || typeof result.rating !== "number") return null;

    return { rating: result.rating, count: result.user_ratings_total ?? 0 };
  } catch {
    return null;
  }
}

/** Resolve what the UI should show: live > manually-verified > safe (no numbers). */
export async function resolveReviewStats(): Promise<ReviewStats> {
  const live = await getLiveReviewStats();
  if (live) {
    return { rating: live.rating, count: live.count, source: "Google", verified: true };
  }
  return {
    rating: REVIEWS.rating,
    count: REVIEWS.count,
    source: REVIEWS.source,
    verified: REVIEWS.verified,
  };
}
