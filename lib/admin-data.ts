import "server-only";
import { requireAdmin } from "./session";
import { storedRequests, storedReviews, storedSubscribers, storedViews } from "./store";

// Every admin read is authorised here, so a page can't forget the check.
export async function adminRequests() {
  await requireAdmin();
  return storedRequests();
}
export async function adminSubscribers() {
  await requireAdmin();
  return storedSubscribers();
}
export async function adminViews() {
  await requireAdmin();
  return storedViews();
}
export async function adminReviews() {
  await requireAdmin();
  return storedReviews();
}
