import { TeamTactics, Rolling5MatchForm, Rolling5TeamMetrics } from '../types';

/**
 * Strict Rolling 5-Match Recency Engine
 * 
 * Rules:
 * 1. ONLY the current 5 previous fixtures are analyzed.
 * 2. Older games (beyond 5 matches) are completely excluded to eliminate outdated historical bias.
 * 3. Exponential recency weighting:
 *    - Game 5 (Most Recent / Freshest): 35%
 *    - Game 4: 25%
 *    - Game 3: 20%
 *    - Game 2: 12%
 *    - Game 1 (Oldest within the 5-match window): 8%
 */

const RECENCY_WEIGHTS = [0.08, 0.12, 0.20, 0.25, 0.35]; // Index 0 is oldest of the 5, Index 4 is most recent

export function extractStrict5MatchMetrics(team: TeamTactics): Rolling5TeamMetrics {
  const rawMatches = team.last5Matches || [];
  
  // Guarantee exact window of 5 previous matches (or available if fewer)
  const windowMatches = rawMatches.slice(0, 5);

  let totalPoints = 0;
  let weightedPoints = 0;
  let totalGoalsFor = 0;
  let totalGoalsAgainst = 0;
  let cleanSheets = 0;

  const parsedForms: Rolling5MatchForm[] = [];

  // Match 0 in array is usually the most recent, so reverse it for chronological sequence 1 to 5
  // or handle indexing properly
  const chronological = [...windowMatches].reverse();

  chronological.forEach((m, idx) => {
    const weight = RECENCY_WEIGHTS[idx] || 0.2;
    
    // Parse goals from RecentMatch
    let gf = typeof m.teamGoals === 'number' ? m.teamGoals : 1;
    let ga = typeof m.opponentGoals === 'number' ? m.opponentGoals : 1;

    const pts = m.result === 'W' ? 3 : m.result === 'D' ? 1 : 0;
    totalPoints += pts;
    weightedPoints += pts * weight;
    totalGoalsFor += gf;
    totalGoalsAgainst += ga;

    if (ga === 0) cleanSheets++;

    parsedForms.push({
      matchNumber: idx + 1,
      opponent: m.opponent || 'Opponent',
      venue: m.isHome ? 'H' : 'A',
      result: m.result,
      score: `${gf}-${ga}`,
      goalsScored: gf,
      goalsConceded: ga,
      cleanSheet: ga === 0,
      recencyWeight: weight
    });
  });

  // Calculate normalized 0 to 10 weighted form score
  // Max possible weighted pts = 3 * 1.0 = 3.0. Scale 3.0 -> 10.0
  const normalizedWeightedScore = Number(((weightedPoints / 3.0) * 10).toFixed(1));

  // Determine Form Trend (compare recent 2 vs older 3)
  const recentTwo = parsedForms.slice(-2);
  const recentTwoWins = recentTwo.filter(m => m.result === 'W').length;
  const recentTwoLosses = recentTwo.filter(m => m.result === 'L').length;

  let formTrend: 'ASCENDING_MOMENTUM' | 'STABLE_FORM' | 'DECLINING_MOMENTUM' | 'CRISIS_FORM' = 'STABLE_FORM';
  if (recentTwoWins === 2 && normalizedWeightedScore >= 7.0) {
    formTrend = 'ASCENDING_MOMENTUM';
  } else if (recentTwoLosses === 2 && normalizedWeightedScore <= 4.0) {
    formTrend = 'CRISIS_FORM';
  } else if (recentTwoLosses >= 1 && normalizedWeightedScore < 6.0) {
    formTrend = 'DECLINING_MOMENTUM';
  } else {
    formTrend = 'STABLE_FORM';
  }

  return {
    teamName: team.name,
    matches: parsedForms,
    totalPointsLast5: totalPoints,
    weightedFormScore: Math.max(1.0, Math.min(10.0, normalizedWeightedScore)),
    goalsScoredLast5: totalGoalsFor,
    goalsConcededLast5: totalGoalsAgainst,
    cleanSheetCountLast5: cleanSheets,
    formTrend,
    freshestMatchDate: 'Recent Matchday (Current Cycle)',
    isStrictLast5Only: true
  };
}

/**
 * Compares two teams strictly by their 5-match rolling metrics
 */
export function compareRolling5Matchups(home: TeamTactics, away: TeamTactics): {
  homeMetrics: Rolling5TeamMetrics;
  awayMetrics: Rolling5TeamMetrics;
  formAdvantage: 'HOME_MOMENTUM' | 'AWAY_MOMENTUM' | 'BALANCED';
  formDelta: number;
  recommendationNote: string;
} {
  const homeMetrics = extractStrict5MatchMetrics(home);
  const awayMetrics = extractStrict5MatchMetrics(away);

  const formDelta = Number((homeMetrics.weightedFormScore - awayMetrics.weightedFormScore).toFixed(1));

  let formAdvantage: 'HOME_MOMENTUM' | 'AWAY_MOMENTUM' | 'BALANCED' = 'BALANCED';
  let recommendationNote = '';

  if (formDelta >= 2.0) {
    formAdvantage = 'HOME_MOMENTUM';
    recommendationNote = `${home.shortName} holds strong rolling momentum (${homeMetrics.weightedFormScore}/10 vs ${awayMetrics.weightedFormScore}/10 in last 5 games). Home attack form heavily favoured.`;
  } else if (formDelta <= -2.0) {
    formAdvantage = 'AWAY_MOMENTUM';
    recommendationNote = `${away.shortName} carries superior recent 5-match form (${awayMetrics.weightedFormScore}/10 vs ${homeMetrics.weightedFormScore}/10). Away Double Chance (X2) reinforced.`;
  } else {
    formAdvantage = 'BALANCED';
    recommendationNote = `Even 5-match form distribution (${homeMetrics.weightedFormScore}/10 vs ${awayMetrics.weightedFormScore}/10). Tactical formations and pitch matchups dictate outcome.`;
  }

  return {
    homeMetrics,
    awayMetrics,
    formAdvantage,
    formDelta,
    recommendationNote
  };
}
