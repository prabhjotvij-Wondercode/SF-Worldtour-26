import { bracketColor, calculateGameScore, scoreBracketLabel } from "./scoring";

/** Existing Salesforce customers only — 7 prizes */
export const PRIZE_CATALOG = [
  { id: 1, title: "10h Salesforce Implementation Package", description: "Custom Development, Agentforce agents, process enhancements.\nIncludes: Kickoff, Jira tracking, handover call.", min_score: 4300, max_score: null, is_active: true, sort_order: 1 },
  { id: 2, title: "9h Salesforce Implementation Package", description: "Custom Development, Agentforce agents, process enhancements.\nIncludes: Kickoff, Jira tracking, handover call.", min_score: 4200, max_score: 4299, is_active: true, sort_order: 2 },
  { id: 3, title: "8h Salesforce Implementation Package", description: "Custom Development, Agentforce agents, process enhancements.\nIncludes: Kickoff, Jira tracking, handover call.", min_score: 4000, max_score: 4199, is_active: true, sort_order: 3 },
  { id: 4, title: "7h Salesforce Implementation Package", description: "Custom Development, Agentforce agents, process enhancements.\nIncludes: Kickoff, Jira tracking, handover call.", min_score: 3900, max_score: 3999, is_active: true, sort_order: 4 },
  { id: 5, title: "6h Salesforce Implementation Package", description: "Custom Development, Agentforce agents, process enhancements.\nIncludes: Kickoff, Jira tracking, handover call.", min_score: 3800, max_score: 3899, is_active: true, sort_order: 5 },
  { id: 6, title: "5h Salesforce Implementation Package", description: "Custom Development, Agentforce agents, process enhancements.\nIncludes: Kickoff, Jira tracking, handover call.", min_score: 2000, max_score: 3799, is_active: true, sort_order: 6 },
  { id: 7, title: "3h Expert Consultation Sessions", description: "45min Business Review + 2h Improvement Roadmap + 30min presentation.", min_score: 0, max_score: 1999, is_active: true, sort_order: 7 },
];

export function scoreRangeLabel(prize) {
  if (prize.max_score == null) return `${prize.min_score}+ pts`;
  return `${prize.min_score}–${prize.max_score} pts`;
}

export function lookupPrize(prizes, gameScore) {
  const pool = prizes.filter((p) => p.is_active).sort((a, b) => b.min_score - a.min_score);
  const match = pool.find((p) => {
    if (p.max_score == null) return gameScore >= p.min_score;
    return gameScore >= p.min_score && gameScore <= p.max_score;
  });
  return match ?? pool[pool.length - 1];
}

export function enrichPrize(prize, gameScore) {
  const bracket = scoreBracketLabel(gameScore);
  return { ...prize, bracket, color: bracketColor(bracket), rangeLabel: scoreRangeLabel(prize) };
}

export function resolveAward(prizes, seconds, moves) {
  const gameScore = calculateGameScore(seconds, moves);
  const prize = lookupPrize(prizes, gameScore);
  return { gameScore, prize: enrichPrize(prize, gameScore) };
}
