/**
 * Prize tiers — thresholds calibrated from simulated runs.
 * Override via NEXT_PUBLIC_TIER_* env vars in Vercel without code changes.
 */

const envNum = (key, fallback) => {
  const v = process.env[key];
  if (v === undefined || v === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

export const GRID = { cols: 4, rows: 4, pairs: 8 };
export const MISMATCH_MS = 600;

export const TIERS = [
  {
    name: "GOLD",
    under: envNum("NEXT_PUBLIC_TIER_GOLD_SECONDS", 27),
    maxMoves: envNum("NEXT_PUBLIC_TIER_GOLD_MOVES", 13),
    color: "var(--gold)",
    prize: process.env.NEXT_PUBLIC_PRIZE_GOLD || "Jackpot prize — $500 credit",
    value: envNum("NEXT_PUBLIC_PRIZE_GOLD_VALUE", 500),
    code: process.env.NEXT_PUBLIC_PRIZE_GOLD_CODE || "WC-GOLD",
  },
  {
    name: "SILVER",
    under: envNum("NEXT_PUBLIC_TIER_SILVER_SECONDS", 33),
    maxMoves: envNum("NEXT_PUBLIC_TIER_SILVER_MOVES", 14),
    color: "var(--silver)",
    prize: process.env.NEXT_PUBLIC_PRIZE_SILVER || "Mid reward — $100 credit",
    value: envNum("NEXT_PUBLIC_PRIZE_SILVER_VALUE", 100),
    code: process.env.NEXT_PUBLIC_PRIZE_SILVER_CODE || "WC-SILVER",
  },
  {
    name: "BRONZE",
    under: Infinity,
    maxMoves: Infinity,
    color: "var(--bronze)",
    prize: process.env.NEXT_PUBLIC_PRIZE_BRONZE || "Guaranteed swag",
    value: envNum("NEXT_PUBLIC_PRIZE_BRONZE_VALUE", 25),
    code: process.env.NEXT_PUBLIC_PRIZE_BRONZE_CODE || "WC-BRONZE",
  },
];

export function tierFor(sec, moves) {
  return TIERS.find((t) => sec < t.under && moves <= t.maxMoves) || TIERS[TIERS.length - 1];
}

export function tierLabel(t) {
  if (t.under === Infinity) return "finish the board";
  return `<${t.under}s · ≤${t.maxMoves} moves`;
}

export const fmt = (sec) => `${Number(sec).toFixed(1)}s`;
