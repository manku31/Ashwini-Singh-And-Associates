import { cacheLife } from "next/cache";

export type GoogleReview = {
  name: string;
  meta: string;
  quote: string;
  rating: number;
};

export type GoogleReviewsData = {
  rating: number;
  count: number;
  reviews: GoogleReview[];
};

type PlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string };
  }[];
};

/** Throws on any failure so a bad response is never cached. */
async function fetchPlace(): Promise<GoogleReviewsData> {
  "use cache";
  cacheLife("hours"); // Refresh from Google a few times a day; keeps API usage tiny.

  const key = process.env.GOOGLE_PLACES_API_KEY!;
  const placeId = process.env.GOOGLE_PLACE_ID!;

  const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
    headers: {
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "rating,userRatingCount,reviews",
    },
  });
  if (!res.ok) throw new Error(`Places API ${res.status}`);

  const place = (await res.json()) as PlaceResponse;
  const reviews = (place.reviews ?? [])
    .map((r) => ({
      name: r.authorAttribution?.displayName ?? "Google user",
      meta: r.relativePublishTimeDescription ?? "",
      quote: (r.originalText?.text ?? r.text?.text ?? "").trim(),
      rating: r.rating ?? 5,
    }))
    .filter((r) => r.quote.length > 0); // text-only reviews can't be shown as quotes

  return { rating: place.rating ?? 0, count: place.userRatingCount ?? 0, reviews };
}

/** Live Google reviews, or null if not configured / API unavailable (caller falls back). */
export async function getGoogleReviews(): Promise<GoogleReviewsData | null> {
  // Not configured yet: silently use the sample reviews.
  if (!process.env.GOOGLE_PLACES_API_KEY || !process.env.GOOGLE_PLACE_ID) return null;
  try {
    const data = await fetchPlace();
    return data.reviews.length > 0 ? data : null;
  } catch (err) {
    console.error("[google-reviews]", err);
    return null;
  }
}
