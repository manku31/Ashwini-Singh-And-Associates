import { adminReviews } from "@/lib/admin-data";
import { fmtDateTime } from "@/lib/format";
import { ReviewsTable } from "./reviews-table";

// Per-request, session-gated admin page: opt out of instant-navigation validation.
export const instant = false;

export default async function ReviewsPage() {
  const reviews = (await adminReviews()).map((r) => ({ ...r, created: fmtDateTime(r.createdAt) }));
  return <ReviewsTable rows={reviews} />;
}
