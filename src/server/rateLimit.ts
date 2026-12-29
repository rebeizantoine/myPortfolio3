/**
 * Limits how often one visitor can use the AI. Counts live in memory, so each server instance
 * keeps its own. The credit limit on the OpenRouter key is what caps the total cost.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const MAX_VISITORS = 5000;

const visits = new Map<string, number[]>();

export function isRateLimited(visitor: string, now = Date.now()): boolean {
  const recent = (visits.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    visits.set(visitor, recent);
    return true;
  }
  if (visits.size >= MAX_VISITORS) visits.clear();
  visits.set(visitor, [...recent, now]);
  return false;
}
