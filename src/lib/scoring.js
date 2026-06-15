export const GRID = { cols: 4, rows: 3, pairs: 6 };
export const MISMATCH_MS = 600;
export const fmt = (sec) => `${Number(sec).toFixed(1)}s`;

/**
 * Calibrated for 6 pairs (4×3 grid).
 * score = 4600 − (seconds × 130) − (moves × 32)
 */
const BASE = 4600;
const TIME_PENALTY = 130;
const MOVE_PENALTY = 32;

export function calculateGameScore(seconds, moves) {
  const raw = BASE - seconds * TIME_PENALTY - moves * MOVE_PENALTY;
  return Math.max(0, Math.min(5000, Math.round(raw)));
}

export function scoreBracketLabel(score) {
  if (score >= 3500) return "Elite";
  if (score >= 3150) return "Gold";
  if (score >= 2750) return "Silver";
  if (score >= 1400) return "Bronze";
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
