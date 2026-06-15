export const GRID = { cols: 4, rows: 4, pairs: 8 };
export const MISMATCH_MS = 600;
export const fmt = (sec) => `${Number(sec).toFixed(1)}s`;

/**
 * score = 5500 − (seconds × 80) − (moves × 10)
 */
const BASE = 5500;
const TIME_PENALTY = 80;
const MOVE_PENALTY = 10;

export function calculateGameScore(seconds, moves) {
  const raw = BASE - seconds * TIME_PENALTY - moves * MOVE_PENALTY;
  return Math.max(0, Math.min(5000, Math.round(raw)));
}

export function scoreBracketLabel(score) {
  if (score >= 4300) return "Elite";
  if (score >= 4000) return "Gold";
  if (score >= 3800) return "Silver";
  if (score >= 2000) return "Bronze";
  return "Starter";
}

export function bracketColor(label) {
  switch (label) {
    case "Elite": return "var(--gold)";
    case "Gold": return "#e8b84a";
    case "Silver": return "var(--silver)";
    case "Bronze": return "var(--bronze)";
    default: return "var(--muted)";
  }
}
