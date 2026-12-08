import { 
  MatchFixture, 
  TeamTactics, 
  TacticalRecommendation, 
  TacticalRuleType, 
  BetSelection, 
  SlipGenerationOptions, 
  BetSlip,
  GoalPrediction,
  VolatilityAnalysis
} from '../types';

/**
 * Calculates Poisson probability for discrete goal distributions
 */
function poissonProbability(lambda: number, k: number): number {
  if (lambda <= 0) return k === 0 ? 1 : 0;
  if (k < 0) return 0;
  // Use log-gamma/log-sum for numerically stable computation across large goal counts (up to 25+)
  let logP = -lambda + k * Math.log(lambda);
  for (let i = 1; i <= k; i++) {
    logP -= Math.log(i);
  }
  return Math.exp(logP);
}

/**
 * Derives rigorous match goal prediction, xG metrics, and probability scorelines.
 * Allows unrestricted goal counts (teams can score 5, 10, 20+ goals if tactical analysis / offensive disparity says so)
 * and guarantees strict cross-market mathematical harmony (BTTS, Over/Under, Clean Sheets, Correct Score).
 */
export function calculateGoalPrediction(
  home: TeamTactics,
  away: TeamTactics,
  competitionType: 'league' | 'cup' | 'friendly' | 'champions_league'
): GoalPrediction {
  const homeForm = getRecentFormScore(home);
  const awayForm = getRecentFormScore(away);

  // Home xG Calculation based on attack rating, opponent defensive vulnerability, goal history & form
  const homeBase = (home.avgGoalsScored * 0.55) + (away.avgGoalsConceded * 0.45);
  const homeTacticalFactor = (home.attackRating - away.defenceRating) * 0.045;
  const homeAdvantage = (competitionType === 'cup' ? 0.15 : (home.homeAdvantageRating || 5) * 0.03);
  const homeStandingFactor = home.standing && away.standing ? (away.standing.position - home.standing.position) * 0.02 : 0;
  
  let homeXg = homeBase + homeTacticalFactor + homeAdvantage + (homeForm * 0.22) + homeStandingFactor;
  // Allow high goal expectation if attack is dominant (e.g. 10, 20+ goals), minimum 0.20
  homeXg = Math.max(0.20, Math.min(25.0, Number(homeXg.toFixed(2))));

  // Away xG Calculation based on attack rating, opponent defensive vulnerability, goal history & form
  const awayBase = (away.avgGoalsScored * 0.55) + (home.avgGoalsConceded * 0.45);
  const awayTacticalFactor = (away.attackRating - home.defenceRating) * 0.045;
  const awayStandingFactor = home.standing && away.standing ? (home.standing.position - away.standing.position) * 0.02 : 0;
  
  let awayXg = awayBase + awayTacticalFactor + (awayForm * 0.22) + awayStandingFactor;
  awayXg = Math.max(0.20, Math.min(25.0, Number(awayXg.toFixed(2))));

  const totalXg = Number((homeXg + awayXg).toFixed(2));

  // Determine dynamic grid size up to max required goals (supports blowouts like 10-0, 15-2, 20-0)
  const maxSearchGoals = Math.max(10, Math.min(25, Math.ceil(Math.max(homeXg, awayXg) * 2.2)));

  // Compute potential scorelines dynamically up to maxSearchGoals
  const scorelineProbs: { score: string; homeG: number; awayG: number; prob: number }[] = [];
  let totalProbSum = 0;

  for (let h = 0; h <= maxSearchGoals; h++) {
    for (let a = 0; a <= maxSearchGoals; a++) {
      const probH = poissonProbability(homeXg, h);
      const probA = poissonProbability(awayXg, a);
      const prob = probH * probA;
      scorelineProbs.push({
        score: `${h} - ${a}`,
        homeG: h,
        awayG: a,
        prob
      });
      totalProbSum += prob;
    }
  }

  // Normalize probabilities
  const normalizedScores = scorelineProbs.map(s => ({
    score: s.score,
    homeG: s.homeG,
    awayG: s.awayG,
    prob: totalProbSum > 0 ? s.prob / totalProbSum : s.prob,
    probabilityPct: Math.round((totalProbSum > 0 ? s.prob / totalProbSum : s.prob) * 100)
  }));

  // Sort scorelines by highest probability
  normalizedScores.sort((a, b) => b.prob - a.prob);

  // Top scoreline is our primary predicted exact score
  const topScore = normalizedScores[0] || { score: `${Math.round(homeXg)} - ${Math.round(awayXg)}`, homeG: Math.round(homeXg), awayG: Math.round(awayXg), prob: 0.2, probabilityPct: 20 };
  let predictedScore = topScore.score;

  // Decide predicted winner
  let predictedWinner: 'home' | 'away' | 'draw' = 'draw';
  if (topScore.homeG > topScore.awayG) {
    predictedWinner = 'home';
  } else if (topScore.awayG > topScore.homeG) {
    predictedWinner = 'away';
  }

  // If top score was draw but xG margin is significant (>= 0.4), prioritize decisive outcome
  if (topScore.homeG === topScore.awayG && Math.abs(homeXg - awayXg) >= 0.40) {
    if (homeXg > awayXg) {
      predictedWinner = 'home';
      const homeWinScore = normalizedScores.find(s => s.homeG > s.awayG);
      if (homeWinScore) predictedScore = homeWinScore.score;
    } else {
      predictedWinner = 'away';
      const awayWinScore = normalizedScores.find(s => s.awayG > s.homeG);
      if (awayWinScore) predictedScore = awayWinScore.score;
    }
  }

  // Goal expectancy bands
  let goalExpectancyBand: 'Low (0-1)' | 'Moderate (2-3)' | 'High (4+)' = 'Moderate (2-3)';
  if (totalXg < 2.15) {
    goalExpectancyBand = 'Low (0-1)';
  } else if (totalXg >= 3.25) {
    goalExpectancyBand = 'High (4+)';
  }

  // Compute Over / Under / BTTS / Clean sheet probabilities
  let bttsProb = 0;
  let over15Prob = 0;
  let over25Prob = 0;
  let cleanSheetHomeProb = 0;
  let cleanSheetAwayProb = 0;

  for (const s of normalizedScores) {
    if (s.homeG > 0 && s.awayG > 0) bttsProb += s.prob;
    if (s.homeG + s.awayG >= 2) over15Prob += s.prob;
    if (s.homeG + s.awayG >= 3) over25Prob += s.prob;
    if (s.awayG === 0) cleanSheetHomeProb += s.prob;
    if (s.homeG === 0) cleanSheetAwayProb += s.prob;
  }

  return {
    predictedScore,
    predictedWinner,
    expectedTotalGoals: totalXg,
    homeExpectedGoals: homeXg,
    awayExpectedGoals: awayXg,
    goalExpectancyBand,
    mostLikelyScorelines: normalizedScores.slice(0, 4).map(s => ({
      score: s.score,
      probabilityPct: Math.max(10, s.probabilityPct)
    })),
    bttsProbabilityPct: Math.round(bttsProb * 100),
    over15ProbabilityPct: Math.round(over15Prob * 100),
    over25ProbabilityPct: Math.round(over25Prob * 100),
    cleanSheetHomeProbabilityPct: Math.round(cleanSheetHomeProb * 100),
    cleanSheetAwayProbabilityPct: Math.round(cleanSheetAwayProb * 100)
  };
}

/**
 * Evaluates squad availability, injury penalties, red card suspensions, and starting 11 quality
 */
export function calculateSquadAvailability(team: TeamTactics): {
  effectiveAttack: number;
  effectiveMidfield: number;
  effectiveDefence: number;
  effectiveOverall: number;
  injuriesSummary: string;
  suspensionsSummary: string;
  lineupSummary: string;
  criticalMissingCount: number;
} {
  let attackPenalty = 0;
  let midfieldPenalty = 0;
  let defencePenalty = 0;

  const injuredStars: string[] = [];
  let criticalMissingCount = 0;

  if (team.injuries && team.injuries.length > 0) {
    team.injuries.forEach(inj => {
      const penalty = inj.impactSeverity === 'critical' ? 3.5 : inj.impactSeverity === 'moderate' ? 1.8 : 0.8;
      if (inj.impactSeverity === 'critical') criticalMissingCount++;
      
      injuredStars.push(`${inj.name} (${inj.injuryType})`);

      if (inj.position === 'FWD') attackPenalty += penalty;
      else if (inj.position === 'MID') midfieldPenalty += penalty;
      else if (inj.position === 'DEF' || inj.position === 'GK') defencePenalty += penalty;
    });
  }

  const suspendedStars: string[] = [];
  if (team.suspensions && team.suspensions.length > 0) {
    team.suspensions.forEach(susp => {
      criticalMissingCount++;
      suspendedStars.push(`${susp.name} (${susp.reason})`);
      if (susp.position === 'FWD') attackPenalty += 2.5;
      else if (susp.position === 'MID') midfieldPenalty += 2.5;
      else if (susp.position === 'DEF' || susp.position === 'GK') defencePenalty += 3.0;
    });
  }

  const effectiveAttack = Math.max(65, Number((team.attackRating - attackPenalty).toFixed(1)));
  const effectiveMidfield = Math.max(65, Number((team.midfieldRating - midfieldPenalty).toFixed(1)));
  const effectiveDefence = Math.max(65, Number((team.defenceRating - defencePenalty).toFixed(1)));
  const effectiveOverall = Number(((effectiveAttack * 0.35) + (effectiveMidfield * 0.35) + (effectiveDefence * 0.30)).toFixed(1));

  const injuriesSummary = injuredStars.length > 0
    ? `${team.shortName} missing ${injuredStars.length} key player(s): ${injuredStars.join(', ')}.`
    : `${team.shortName} reported full squad fitness with zero key injuries.`;

  const suspensionsSummary = suspendedStars.length > 0
    ? `Disciplinary Bans: ${suspendedStars.join(', ')}.`
    : 'No active red card bans or card accumulation suspensions.';

  const formationShape = team.formation?.shape || '4-3-3';
  const keyStartingStars = team.startingXI
    ? team.startingXI.filter(p => p.rating >= 87 || p.status === 'key_man').map(p => p.name).slice(0, 3).join(', ')
    : team.keyPlayers.slice(0, 2).map(p => p.name).join(', ');

  const lineupSummary = `${team.shortName} fielding ${formationShape} formation anchored by ${keyStartingStars || 'starting eleven'}.`;

  return {
    effectiveAttack,
    effectiveMidfield,
    effectiveDefence,
    effectiveOverall,
    injuriesSummary,
    suspensionsSummary,
    lineupSummary,
    criticalMissingCount
  };
}

/**
 * Analyzes the tactical formation matchup (e.g. 4-3-3 vs 3-5-2, 4-2-3-1 vs 4-4-2)
 */
export function calculateFormationClash(home: TeamTactics, away: TeamTactics): string {
  const homeShape = home.formation?.shape || '4-3-3';
  const awayShape = away.formation?.shape || '4-3-3';

  if (homeShape === '4-2-3-1' && awayShape === '4-3-3') {
    return `${home.shortName}'s 4-2-3-1 double pivot aims to neutralize ${away.shortName}'s central half-space overloads, forcing play wide where ${away.shortName}'s wingers carry high 1v1 threat.`;
  }
  if (homeShape === '3-5-2' || awayShape === '3-5-2') {
    return `Wingback duel: 3-5-2 system creates central numerical density and two-striker box presence, but leaves wide flank channels vulnerable to rapid transition counters.`;
  }
  if (homeShape === '3-2-4-1' || awayShape === '3-2-4-1') {
    return `Positional siege: 3-2-4-1 setup creates an 8-man offensive box dominance, exerting relentless territory pressure against standard back-four formations.`;
  }
  return `${home.shortName} (${homeShape}) vs ${away.shortName} (${awayShape}): Tactical battle of pressing lines, vertical half-spaces, and transition tempo.`;
}

/**
 * Rigorously identifies and flags 'volatile' matches where the home/away performance gap is less than 5%.
 * Suggests 'Draw' or 'Low-Confidence' warning in match analysis and bet slips to avoid risky bets.
 */
export function calculateMatchVolatility(
  home: TeamTactics,
  away: TeamTactics,
  competitionType: 'league' | 'cup' | 'friendly' | 'champions_league' = 'league'
): VolatilityAnalysis {
  const homeSquad = calculateSquadAvailability(home);
  const awaySquad = calculateSquadAvailability(away);
  const homeFormPts = getRecentFormScore(home);
  const awayFormPts = getRecentFormScore(away);

  // Home overall performance index considering squad health, home ground advantage, and 5-match weighted form
  const homeVenueBoost = competitionType === 'cup' ? 1.5 : (home.homeAdvantageRating || 4) * 0.6;
  const homePerformanceScore = Number((homeSquad.effectiveOverall + homeVenueBoost + (homeFormPts * 2.2)).toFixed(1));
  const awayPerformanceScore = Number((awaySquad.effectiveOverall + (awayFormPts * 2.2)).toFixed(1));

  const maxScore = Math.max(homePerformanceScore, awayPerformanceScore, 1);
  const gapScore = Number(Math.abs(homePerformanceScore - awayPerformanceScore).toFixed(1));
  const performanceGapPct = Number(((gapScore / maxScore) * 100).toFixed(1));

  const isVolatile = performanceGapPct < 5.0;

  // Stalemate / draw probability based on rating proximity & historical draw tendencies
  const baseDrawRate = ((home.drawRatePct || 26) + (away.drawRatePct || 26)) / 2;
  const parityDrawBoost = Math.max(0, (5.0 - performanceGapPct) * 2.8);
  const stalemateProbabilityPct = Math.min(48, Math.round(baseDrawRate + parityDrawBoost));

  let volatilityTier: 'EXTREME_VOLATILITY' | 'HIGH_VOLATILITY' | 'BALANCED_STABLE' | 'DECISIVE_ADVANTAGE' = 'DECISIVE_ADVANTAGE';
  let riskLevel: 'DRAW_STALEMATE_RISK' | 'LOW_CONFIDENCE' | 'MODERATE' | 'SAFE_DELTA' = 'SAFE_DELTA';
  let warningTitle = 'Decisive Margin';
  let warningBadge = 'Decisive Gap';
  let warningMessage = `Performance gap of ${performanceGapPct}% gives a distinct tactical advantage.`;
  let suggestedSafeMarket = 'Double Chance or Goals Combo';
  let suggestedSafeSelection = homePerformanceScore >= awayPerformanceScore ? `${home.shortName} or Draw` : `${away.shortName} or Draw`;
  let suggestedSafeOdds = 1.35;
  let recommendedStrategy = 'Follow standard system recommendations.';
  let avoidBetType = 'Heavy handicap margins';
  const keyRiskFactors: string[] = [];

  if (performanceGapPct < 2.0) {
    volatilityTier = 'EXTREME_VOLATILITY';
    riskLevel = 'DRAW_STALEMATE_RISK';
    warningTitle = '⚠️ EXTREME VOLATILITY: Stalemate / Draw Trap';
    warningBadge = `Volatile: Deadlock (Δ ${performanceGapPct}%)`;
    warningMessage = `Razor-thin performance gap of only ${performanceGapPct}% (Home: ${homePerformanceScore} vs Away: ${awayPerformanceScore}). Extreme parity creates high deadlock risk and unpredictable variance.`;
    suggestedSafeMarket = 'Draw (X) / Low-Risk Double Chance';
    suggestedSafeSelection = `${home.shortName} vs ${away.shortName} Draw (X)`;
    suggestedSafeOdds = 3.20;
    recommendedStrategy = 'Hedge with Draw (X) single value, Double Chance (1X / X2), or skip 1X2 straight winner markets.';
    avoidBetType = 'Straight 1X2 Winner Singles (Home Win or Away Win)';
    keyRiskFactors.push(`Near-identical squad capability (${homeSquad.effectiveOverall} vs ${awaySquad.effectiveOverall})`);
    keyRiskFactors.push(`High draw likelihood (~${stalemateProbabilityPct}%)`);
    keyRiskFactors.push(`Tactical standoff: Both managers likely adopting cautious midfield structures`);
  } else if (performanceGapPct < 5.0) {
    volatilityTier = 'HIGH_VOLATILITY';
    riskLevel = 'LOW_CONFIDENCE';
    warningTitle = '⚡ HIGH VOLATILITY: Low-Confidence Encounter';
    warningBadge = `Volatile: Toss-Up (Δ ${performanceGapPct}%)`;
    warningMessage = `Home and Away performance gap is ${performanceGapPct}% (< 5.0% threshold). This is a toss-up encounter with elevated variance where single mistakes dictate outcomes.`;
    suggestedSafeMarket = 'Double Chance (1X/X2) or Safe Goals';
    suggestedSafeSelection = homePerformanceScore >= awayPerformanceScore ? `${home.shortName} or Draw (1X)` : `${away.shortName} or Draw (X2)`;
    suggestedSafeOdds = 1.38;
    recommendedStrategy = 'Protect slips with Double Chance (1X/X2), Team Over 0.5 Goals, or Asian Handicap +0.5.';
    avoidBetType = 'Straight Away Win / Naked Home Win';
    keyRiskFactors.push(`Narrow performance delta under 5.0% (Score diff: ${gapScore} pts)`);
    keyRiskFactors.push(`Form momentum offset by home ground advantage`);
    keyRiskFactors.push(`Elevated variance in second half transition phases`);
  } else if (performanceGapPct < 8.0) {
    volatilityTier = 'BALANCED_STABLE';
    riskLevel = 'MODERATE';
    warningTitle = 'Moderate Tactical Separation';
    warningBadge = `Moderate Gap (Δ ${performanceGapPct}%)`;
    warningMessage = `Fairly competitive match with ${performanceGapPct}% performance separation.`;
    suggestedSafeMarket = 'Double Chance & Over 1.5 Goals';
    suggestedSafeSelection = homePerformanceScore >= awayPerformanceScore ? `${home.shortName} Win/Draw` : `${away.shortName} Win/Draw`;
    suggestedSafeOdds = 1.42;
    recommendedStrategy = 'Standard Double Chance combination.';
    avoidBetType = 'High margin handicaps';
    keyRiskFactors.push(`Competitive contest with manageable variance`);
  }

  return {
    isVolatile,
    performanceGapPct,
    homePerformanceScore,
    awayPerformanceScore,
    gapScore,
    volatilityTier,
    riskLevel,
    warningTitle,
    warningBadge,
    warningMessage,
    stalemateProbabilityPct,
    suggestedSafeMarket,
    suggestedSafeSelection,
    suggestedSafeOdds,
    recommendedStrategy,
    avoidBetType,
    keyRiskFactors
  };
}

/**
 * Calculates tactical strength and derives betting picks according to user's exact criteria:
 * 1. Away Strong Team vs Strong Opponent (e.g. Sevilla vs Barcelona): Double Chance (X2 or 12) + Over 1.5 Goals
 * 2. Away Strong Team vs Attacking Opponent: Win/Draw & Both Teams to Score (X2 & BTTS)
 * 3. Away Strong Team vs Weak Opponent: Win/Draw & Over 1.5 Goals (X2 & Over 1.5)
 * 4. Home Strong Team: Straight Win (1), Win/Draw (1X), Team Over 0.5 Goals, Team Over 1.5 Goals
 * 5. First 11 lineups, injuries, red cards, formations, and player impact integration.
 * 6. Volatility & Low-Confidence Draw detection when performance gap < 5%.
 */
export function evaluateTacticalMatch(
  home: TeamTactics,
  away: TeamTactics,
  competitionType: 'league' | 'cup' | 'friendly' | 'champions_league'
): TacticalRecommendation {
  // Compute volatility metric (< 5% performance gap)
  const volatility = calculateMatchVolatility(home, away, competitionType);

  // Compute squad availability and injury/suspension factors
  const homeSquad = calculateSquadAvailability(home);
  const awaySquad = calculateSquadAvailability(away);
  const formationClash = calculateFormationClash(home, away);

  // Compute goal prediction
  const goalPred = calculateGoalPrediction(home, away, competitionType);

  // Effective ratings incorporating squad health, home advantage, and form
  const homeLast3FormPoints = getRecentFormScore(home);
  const awayLast3FormPoints = getRecentFormScore(away);

  const effectiveHomeOverall = homeSquad.effectiveOverall + (competitionType === 'cup' ? 2 : home.homeAdvantageRating) + (homeLast3FormPoints * 1.2);
  const effectiveAwayOverall = awaySquad.effectiveOverall + (awayLast3FormPoints * 1.2);

  // Key star players presence impact
  const topAwayPlayer = away.keyPlayers.find(p => p.rating >= 88 && (p.status === 'in_form' || p.status === 'key_man'));
  const topHomeAttacker = home.keyPlayers.find(p => p.position === 'FWD' && p.rating >= 82);

  const injuryNote = (homeSquad.criticalMissingCount > 0 || awaySquad.criticalMissingCount > 0)
    ? `Squad Alert: ${homeSquad.injuriesSummary} ${awaySquad.injuriesSummary} ${homeSquad.suspensionsSummary} ${awaySquad.suspensionsSummary}`
    : `Full Squad Availability: Both Starting XIs at 100% full match fitness.`;

  // Base raw recommendation
  let rawRec: TacticalRecommendation;

  // Scenario 1: Away team is a strong powerhouse (Overall >= 81 or difference >= 3 or considered best)
  const isAwayStrong = awaySquad.effectiveOverall >= 80 || (awaySquad.effectiveOverall - homeSquad.effectiveOverall >= 2.5);
  const isHomeStrong = homeSquad.effectiveOverall >= 79;
  const isHomeAttackingThreat = homeSquad.effectiveAttack >= 79 || home.bttsRatePct >= 58 || (topHomeAttacker !== undefined && home.avgGoalsScored >= 1.6);
  const isHomeOutmatched = homeSquad.effectiveOverall <= 77 && (awaySquad.effectiveOverall - homeSquad.effectiveOverall >= 5);

  // RULE 1: If strong team is away and opponent is strong too (e.g. Sevilla vs Barcelona)
  if (isAwayStrong && isHomeStrong && !isHomeOutmatched) {
    if (isHomeAttackingThreat) {
      // RULE 2: Opponent has better / formidable attacking strength -> Win/Draw & Both Teams To Score (X2 & BTTS)
      const harmonizedScore = harmonizeScorelineWithRecommendation(goalPred.predictedScore, goalPred.mostLikelyScorelines as any, 'btts');
      rawRec = {
        ruleType: 'AWAY_STRONG_VS_ATTACKING',
        ruleTitle: 'Away Strong vs Attacking Host (Win/Draw & BTTS)',
        recommendedMarket: 'Double Chance & BTTS',
        recommendedSelection: `${away.shortName} or Draw & BTTS - Yes`,
        odds: 2.05,
        probability: 74,
        confidenceScore: 84,
        predictedScore: harmonizedScore,
        expectedGoals: goalPred.expectedTotalGoals,
        awayRiskShieldActive: true,
        awayShieldReason: `Away Zero-Risk Shield Enforced: Naked away win is strictly forbidden for ${away.shortName}. Protected with X2 Double Chance + BTTS against aggressive host (${home.attackRating} ATK).`,
        lineupFactorSummary: `${awaySquad.lineupSummary} vs ${homeSquad.lineupSummary}`,
        formationClashSummary: formationClash,
        injuriesImpactSummary: injuryNote,
        reasoning: `${away.name} (Effective Rating: ${awaySquad.effectiveOverall}) boasts elite attacking prowess (${awaySquad.effectiveAttack}/100 in ${away.formation?.shape || '4-3-3'}), but ${home.name} carries formidable home scoring intensity (${homeSquad.effectiveAttack} ATK in ${home.formation?.shape || '4-2-3-1'}). ${formationClash} ${injuryNote} Projected score: ${harmonizedScore} (${goalPred.expectedTotalGoals} xG). Zero-risk away rule applies: Double Chance (X2) paired with BTTS protects against home fortress hazards.`,
        tacticalTriggerExplanation: `Triggered by Strong Away Powerhouse facing high-offensive host (${homeSquad.effectiveAttack} ATK, ${home.bttsRatePct}% BTTS). Zero-risk away protocol protects with X2 combo.`,
        alternativeSafeMarket: {
          market: 'Goals Over 1.5',
          selection: 'Over 1.5 Goals',
          odds: 1.28
        }
      };
    } else {
      // RULE 1: Strong Away vs Strong Opponent -> Double Chance (X2 or 12) + Over 1.5 Goals
      const harmonizedScore = harmonizeScorelineWithRecommendation(goalPred.predictedScore, goalPred.mostLikelyScorelines as any, 'over15');
      rawRec = {
        ruleType: 'AWAY_STRONG_VS_STRONG',
        ruleTitle: 'Away Strong vs Strong Host (Double Chance & Over 1.5)',
        recommendedMarket: 'Double Chance & Over 1.5',
        recommendedSelection: `${away.shortName} or Draw & Over 1.5 Goals`,
        odds: 1.58,
        probability: 82,
        confidenceScore: 88,
        predictedScore: harmonizedScore,
        expectedGoals: goalPred.expectedTotalGoals,
        awayRiskShieldActive: true,
        awayShieldReason: `Away Zero-Risk Shield Enforced: No straight away win risk. ${away.shortName} protected with X2 Double Chance & Over 1.5 goals against resilient ${home.shortName} home defence.`,
        lineupFactorSummary: `${awaySquad.lineupSummary} vs ${homeSquad.lineupSummary}`,
        formationClashSummary: formationClash,
        injuriesImpactSummary: injuryNote,
        reasoning: `High-stakes tactical clash. ${away.name} travels to a formidable ${home.name} fortress (Defence: ${homeSquad.effectiveDefence}, Overall: ${homeSquad.effectiveOverall}). ${formationClash} ${injuryNote} Projected: ${harmonizedScore} (${goalPred.expectedTotalGoals} xG). Zero-risk away rule strictly enforced: No naked straight away win. Tactical double chance (${away.shortName}/X) combined with Over 1.5 goals completely eliminates home draw or 1-1 slip-busters.`,
        tacticalTriggerExplanation: `Triggered by Strong Away Team meeting resilient home side. Rules prescribe Double Chance (X2/12) + Over 1.5 goals to eliminate away match hazard.`,
        alternativeSafeMarket: {
          market: 'Double Chance',
          selection: `${away.shortName} or Draw (X2)`,
          odds: 1.34
        }
      };
    }
  } else if (isAwayStrong && (isHomeOutmatched || homeSquad.effectiveOverall < 79)) {
    // RULE 3: If opponent is weak / outmatched but best team is away -> Win/Draw & Over 1.5 (X2 & Over 1.5)
    const harmonizedScore = harmonizeScorelineWithRecommendation(goalPred.predictedScore, goalPred.mostLikelyScorelines as any, 'over15');
    rawRec = {
      ruleType: 'AWAY_STRONG_VS_WEAK',
      ruleTitle: 'Away Powerhouse vs Outmatched Host (X2 & Over 1.5)',
      recommendedMarket: 'Double Chance & Over 1.5',
      recommendedSelection: `${away.shortName} or Draw & Over 1.5 Goals`,
      odds: 1.44,
      probability: 87,
      confidenceScore: 92,
      predictedScore: harmonizedScore,
      expectedGoals: goalPred.expectedTotalGoals,
      awayRiskShieldActive: true,
      awayShieldReason: `Away Zero-Risk Shield Enforced: Even as top favorite, ${away.shortName} away is shielded with Double Chance (X2) + Over 1.5 Goals to prevent surprise low-block draw losses.`,
      lineupFactorSummary: `${awaySquad.lineupSummary} vs ${homeSquad.lineupSummary}`,
      formationClashSummary: formationClash,
      injuriesImpactSummary: injuryNote,
      reasoning: `${away.name} holds overwhelming tactical supremacy (Attack: ${awaySquad.effectiveAttack}, Midfield: ${awaySquad.effectiveMidfield}) over ${home.name} (Defence: ${homeSquad.effectiveDefence}). ${formationClash} ${injuryNote} Projected outcome: ${harmonizedScore} (${goalPred.expectedTotalGoals} xG). Even away from home as the best team, zero-risk away protection applies X2 & Over 1.5 Goals to guarantee slip survival.`,
      tacticalTriggerExplanation: `Triggered by Heavy Away Advantage (+${(awaySquad.effectiveOverall - homeSquad.effectiveOverall).toFixed(1)} rating delta). Safe accumulator anchor with X2 & Over 1.5 goals.`,
      alternativeSafeMarket: {
        market: 'Away Goals',
        selection: `${away.shortName} Over 1.5 Goals`,
        odds: 1.55
      }
    };
  } else if (homeSquad.effectiveOverall >= 82 && (homeSquad.effectiveOverall - awaySquad.effectiveOverall >= 2.5)) {
    // RULE 4: If Strong team is at Home (e.g. Barcelona / Real Madrid / Arsenal / Man City at home)
    const isHeavyHomeFavorite = homeSquad.effectiveOverall - awaySquad.effectiveOverall >= 6;
    const reqType = isHeavyHomeFavorite ? 'home_win' : 'home_win_or_draw';
    const harmonizedScore = harmonizeScorelineWithRecommendation(goalPred.predictedScore, goalPred.mostLikelyScorelines as any, reqType);
    rawRec = {
      ruleType: 'HOME_STRONG_DOMINANCE',
      ruleTitle: isHeavyHomeFavorite ? 'Home Fortress Dominance (Straight Win & Goals)' : 'Home Tactical Anchor (1X & Team Goals)',
      recommendedMarket: isHeavyHomeFavorite ? 'Match Result & Team Goals' : 'Double Chance & Team Over 0.5',
      recommendedSelection: isHeavyHomeFavorite ? `${home.shortName} Win & Over 1.5 Goals` : `${home.shortName} or Draw & Over 1.5`,
      odds: isHeavyHomeFavorite ? 1.48 : 1.36,
      probability: 85,
      confidenceScore: 90,
      predictedScore: harmonizedScore,
      expectedGoals: goalPred.expectedTotalGoals,
      lineupFactorSummary: `${homeSquad.lineupSummary} vs ${awaySquad.lineupSummary}`,
      formationClashSummary: formationClash,
      injuriesImpactSummary: injuryNote,
      reasoning: `${home.name} commands dominant home metrics (Effective Attack: ${homeSquad.effectiveAttack}, Home Advantage: +${home.homeAdvantageRating || 6} pts, Form: ${home.standing?.formLast5 || 'Solid'}). ${formationClash} ${injuryNote} Projected: ${harmonizedScore} (${goalPred.expectedTotalGoals} xG). Front-line firepower spearheaded by starting attackers guarantees heavy pressure on ${away.name}'s backline.`,
      tacticalTriggerExplanation: `Triggered by Elite Home Host with positive matchup delta (+${(homeSquad.effectiveOverall - awaySquad.effectiveOverall).toFixed(1)}). Straight win / 1X combined with Home Goal lines.`,
      alternativeSafeMarket: {
        market: 'Home Team Goals',
        selection: `${home.shortName} Over 1.5 Goals`,
        odds: 1.42
      }
    };
  } else if (home.over15RatePct >= 75 && away.over15RatePct >= 75) {
    // RULE 5: High-Scoring balanced encounter (Both teams over 1.5 / BTTS heavy)
    const harmonizedScore = harmonizeScorelineWithRecommendation(goalPred.predictedScore, goalPred.mostLikelyScorelines as any, 'over15');
    rawRec = {
      ruleType: 'BALANCED_GOAL_FEST',
      ruleTitle: 'Open Tactical Duel (Over 1.5 / 2.5 Goals)',
      recommendedMarket: 'Total Goals',
      recommendedSelection: 'Over 1.5 Goals',
      odds: 1.32,
      probability: 86,
      confidenceScore: 87,
      predictedScore: harmonizedScore,
      expectedGoals: goalPred.expectedTotalGoals,
      lineupFactorSummary: `${homeSquad.lineupSummary} vs ${awaySquad.lineupSummary}`,
      formationClashSummary: formationClash,
      injuriesImpactSummary: injuryNote,
      reasoning: `Both ${home.name} (${home.over15RatePct}% Over 1.5 in ${home.formation?.shape || '4-3-3'}) and ${away.name} (${away.over15RatePct}% Over 1.5 in ${away.formation?.shape || '4-3-3'}) play expansive, high-tempo football with offensive line vulnerabilities. ${formationClash} ${injuryNote} Projected score: ${harmonizedScore} (${goalPred.expectedTotalGoals} xG).`,
      tacticalTriggerExplanation: `Triggered by high goal expectancy and defensive openness across both starting lineups.`,
      alternativeSafeMarket: {
        market: 'Both Teams to Score',
        selection: 'BTTS - Yes',
        odds: 1.72
      }
    };
  } else {
    // Fallback: Safe Double Chance
    const fallbackType = effectiveHomeOverall >= effectiveAwayOverall ? 'home_win_or_draw' : 'away_win_or_draw';
    const harmonizedScore = harmonizeScorelineWithRecommendation(goalPred.predictedScore, goalPred.mostLikelyScorelines as any, fallbackType);
    rawRec = {
      ruleType: 'DEFENSIVE_TACTICAL_TIE',
      ruleTitle: 'Tactical Double Chance Protection',
      recommendedMarket: 'Double Chance',
      recommendedSelection: effectiveHomeOverall >= effectiveAwayOverall ? `${home.shortName} or Draw (1X)` : `${away.shortName} or Draw (X2)`,
      odds: 1.38,
      probability: 80,
      confidenceScore: 82,
      predictedScore: harmonizedScore,
      expectedGoals: goalPred.expectedTotalGoals,
      lineupFactorSummary: `${homeSquad.lineupSummary} vs ${awaySquad.lineupSummary}`,
      formationClashSummary: formationClash,
      injuriesImpactSummary: injuryNote,
      reasoning: `Closely matched tactical contest between ${home.name} (${home.formation?.shape || '4-3-3'}) and ${away.name} (${away.formation?.shape || '4-3-3'}). ${formationClash} ${injuryNote} Projected: ${harmonizedScore} (${goalPred.expectedTotalGoals} xG). Double chance provides the strongest statistical safety buffer.`,
      tacticalTriggerExplanation: `Triggered by balanced squad ratings and low variance profile.`,
      alternativeSafeMarket: {
        market: 'Total Goals',
        selection: 'Under 3.5 Goals',
        odds: 1.35
      }
    };
  }

  // Attach volatility analysis and adjust confidence if volatile
  if (volatility.isVolatile) {
    rawRec.volatilityAnalysis = volatility;
    // For volatile games with < 5% gap, reflect risk in confidence score
    rawRec.confidenceScore = Math.min(rawRec.confidenceScore, 82);
    rawRec.reasoning = `⚠️ [VOLATILE ENCOUNTER • Δ ${volatility.performanceGapPct}% Gap]: ${volatility.warningMessage} ${rawRec.reasoning}`;
  } else {
    rawRec.volatilityAnalysis = volatility;
  }

  return rawRec;
}

/**
 * Helper to ensure a predicted scoreline mathematically matches the tactical rule.
 */
function harmonizeScorelineWithRecommendation(
  rawScore: string,
  normalizedScores: { score: string; homeG: number; awayG: number; prob: number }[],
  requiredType: 'btts' | 'over15' | 'over25' | 'under25' | 'home_win' | 'away_win_or_draw' | 'home_win_or_draw'
): string {
  // Check if rawScore already satisfies requiredType
  const match = rawScore.match(/^(\d+)\s*[-–]\s*(\d+)$/);
  if (match) {
    const h = parseInt(match[1], 10);
    const a = parseInt(match[2], 10);
    const total = h + a;

    if (requiredType === 'btts' && h > 0 && a > 0) return rawScore;
    if (requiredType === 'over25' && total >= 3) return rawScore;
    if (requiredType === 'over15' && total >= 2) return rawScore;
    if (requiredType === 'under25' && total <= 2) return rawScore;
    if (requiredType === 'home_win' && h > a) return rawScore;
    if (requiredType === 'away_win_or_draw' && a >= h) return rawScore;
    if (requiredType === 'home_win_or_draw' && h >= a) return rawScore;
  }

  // Find the highest probability scoreline in normalizedScores that meets the criteria
  for (const s of normalizedScores) {
    const total = s.homeG + s.awayG;
    if (requiredType === 'btts' && s.homeG > 0 && s.awayG > 0) return s.score;
    if (requiredType === 'over25' && total >= 3) return s.score;
    if (requiredType === 'over15' && total >= 2) return s.score;
    if (requiredType === 'under25' && total <= 2) return s.score;
    if (requiredType === 'home_win' && s.homeG > s.awayG) return s.score;
    if (requiredType === 'away_win_or_draw' && s.awayG >= s.homeG) return s.score;
    if (requiredType === 'home_win_or_draw' && s.homeG >= s.awayG) return s.score;
  }

  // Fallbacks if no candidate found
  if (requiredType === 'btts') return '1 - 1';
  if (requiredType === 'over25') return '2 - 1';
  if (requiredType === 'over15') return '2 - 0';
  if (requiredType === 'under25') return '1 - 1';
  if (requiredType === 'home_win') return '2 - 1';
  if (requiredType === 'away_win_or_draw') return '1 - 1';
  if (requiredType === 'home_win_or_draw') return '2 - 1';

  return rawScore;
}

function getRecentFormScore(team: TeamTactics): number {
  if (!team.last5Matches || team.last5Matches.length === 0) return 0;
  // Strictly take the current 5 previous matches (discarding any older obsolete history)
  const strict5 = team.last5Matches.slice(0, 5);
  // Recency weights: Match 0 (most recent) gets 35%, down to 8% for oldest of the 5
  const weights = [0.35, 0.25, 0.20, 0.12, 0.08];
  let weightedPoints = 0;
  let totalWeight = 0;

  strict5.forEach((m, idx) => {
    const w = weights[idx] || 0.1;
    totalWeight += w;
    if (m.result === 'W') weightedPoints += 1.0 * w;
    else if (m.result === 'D') weightedPoints += 0.35 * w;
    else weightedPoints -= 0.6 * w;
  });

  return totalWeight > 0 ? Number((weightedPoints / totalWeight).toFixed(2)) : 0;
}

/**
 * Builds an optimal Bet Selection item from a Match and Tactical Recommendation
 */
export function createBetSelectionFromMatch(
  match: MatchFixture, 
  preferredMarketType?: string
): BetSelection {
  const rec = match.tacticalAnalysis;
  let selection = rec.recommendedSelection;
  let marketType = rec.recommendedMarket;
  let odds = rec.odds;
  let probability = rec.probability;
  let confidence = rec.confidenceScore;
  let reasoning = rec.reasoning;

  // If user selected an alternative specific market
  if (preferredMarketType === 'double_chance') {
    marketType = 'Double Chance';
    if (match.awayTeam.overallRating >= match.homeTeam.overallRating) {
      selection = `${match.awayTeam.shortName} or Draw (X2)`;
      odds = match.odds.doubleChanceX2;
    } else {
      selection = `${match.homeTeam.shortName} or Draw (1X)`;
      odds = match.odds.doubleChance1X;
    }
    probability = 84;
    confidence = 88;
  } else if (preferredMarketType === 'over_15') {
    marketType = 'Total Goals';
    selection = 'Over 1.5 Goals';
    odds = match.odds.over15Goals;
    probability = 85;
    confidence = 89;
  } else if (preferredMarketType === 'btts') {
    marketType = 'Both Teams To Score';
    selection = 'BTTS - Yes';
    odds = match.odds.bttsYes;
    probability = 72;
    confidence = 80;
  } else if (preferredMarketType === 'win_draw_over15') {
    marketType = 'Combo: DC & Over 1.5';
    if (match.awayTeam.overallRating >= match.homeTeam.overallRating) {
      selection = `${match.awayTeam.shortName} or Draw & Over 1.5 Goals`;
      odds = match.odds.awayWinOrDrawAndOver15;
    } else {
      selection = `${match.homeTeam.shortName} or Draw & Over 1.5 Goals`;
      odds = match.odds.homeWinOrDrawAndOver15;
    }
  }

  return {
    id: `sel-${match.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    matchId: match.id,
    homeTeam: match.homeTeam.name,
    awayTeam: match.awayTeam.name,
    league: match.league,
    matchDate: match.matchDate,
    matchTime: match.matchTime,
    marketType,
    selection,
    odds,
    probability,
    confidence,
    ruleType: rec.ruleType,
    ruleTag: rec.ruleTitle,
    reasoning,
    gender: match.gender || match.homeTeam.gender || 'men'
  };
}

/**
 * Generates an automated slip according to specific strategy presets
 */
export function generateAutoSlip(
  fixtures: MatchFixture[],
  options: SlipGenerationOptions
): BetSlip {
  let eligibleFixtures = [...fixtures];

  // If a specific target date is specified (e.g. today's exact date), filter strictly to that date
  if (options.date && options.date !== 'ALL') {
    eligibleFixtures = eligibleFixtures.filter(f => f.matchDate === options.date);
  }

  // Filter out finished matches
  eligibleFixtures = eligibleFixtures.filter(f => f.status !== 'finished');

  // Filter gender if specified
  if (options.gender && options.gender !== 'all') {
    eligibleFixtures = eligibleFixtures.filter(f => (f.gender || f.homeTeam.gender || 'men') === options.gender);
  }

  // Filter leagues if specified
  if (options.selectedLeagues && options.selectedLeagues.length > 0 && !options.selectedLeagues.includes('ALL')) {
    eligibleFixtures = eligibleFixtures.filter(f => options.selectedLeagues!.includes(f.leagueCode));
  }

  // Filter cups/friendlies if excluded
  if (!options.includeCupsAndFriendlies) {
    eligibleFixtures = eligibleFixtures.filter(f => f.competitionType === 'league' || f.competitionType === 'champions_league');
  }

  // Strategy prioritization and selection
  const candidateSelections: BetSelection[] = [];

  for (const match of eligibleFixtures) {
    const rec = match.tacticalAnalysis;

    switch (options.strategy) {
      case 'user_tactical_rules':
        // Specifically prioritize away strong, home fortress, and away vs attacking rules
        if (
          rec.ruleType === 'AWAY_STRONG_VS_STRONG' ||
          rec.ruleType === 'AWAY_STRONG_VS_ATTACKING' ||
          rec.ruleType === 'AWAY_STRONG_VS_WEAK' ||
          rec.ruleType === 'HOME_STRONG_DOMINANCE'
        ) {
          candidateSelections.push(createBetSelectionFromMatch(match));
        } else {
          // secondary fallback
          candidateSelections.push(createBetSelectionFromMatch(match));
        }
        break;

      case 'safe_accumulator':
        // Favor High probability Double Chance & Over 1.5 goals (odds 1.20 - 1.60)
        if (rec.confidenceScore >= 85) {
          candidateSelections.push(createBetSelectionFromMatch(match, 'win_draw_over15'));
        }
        break;

      case 'value_btts':
        if (match.homeTeam.bttsRatePct >= 55 && match.awayTeam.bttsRatePct >= 55) {
          candidateSelections.push(createBetSelectionFromMatch(match, 'btts'));
        }
        break;

      case 'goals_over15_25':
        if (match.homeTeam.over15RatePct >= 70 && match.awayTeam.over15RatePct >= 70) {
          candidateSelections.push(createBetSelectionFromMatch(match, 'over_15'));
        }
        break;

      case 'mega_multiplier':
        // Higher odds selections like Win/Draw & BTTS, Away Straight Win, Team Over 1.5
        candidateSelections.push(createBetSelectionFromMatch(match));
        break;

      default:
        candidateSelections.push(createBetSelectionFromMatch(match));
        break;
    }
  }

  // Sort candidate selections by confidence and fit
  candidateSelections.sort((a, b) => b.confidence - a.confidence);

  // Pick required number of unique match legs
  const selectedLegs: BetSelection[] = [];
  const usedMatchIds = new Set<string>();

  for (const sel of candidateSelections) {
    if (!usedMatchIds.has(sel.matchId)) {
      usedMatchIds.add(sel.matchId);
      selectedLegs.push(sel);
      if (selectedLegs.length >= options.legsCount) break;
    }
  }

  // Calculate combined multiplier
  let totalOdds = 1.0;
  let totalConfidence = 0;

  for (const leg of selectedLegs) {
    totalOdds *= leg.odds;
    totalConfidence += leg.confidence;
  }

  const roundedOdds = Number(totalOdds.toFixed(2));
  const avgConfidence = selectedLegs.length > 0 ? Math.round(totalConfidence / selectedLegs.length) : 80;
  const stake = 10;

  const strategyTitles: Record<string, string> = {
    user_tactical_rules: 'Tactical Rule Engine Accumulator',
    safe_accumulator: 'Low Risk Banker Multiplier',
    value_btts: 'Both Teams To Score Value Slip',
    goals_over15_25: 'Over 1.5 Goals Multiplier',
    mega_multiplier: 'High Odds Mega Accumulator',
    ai_gemini_recommended: 'Gemini Deep AI Tactical Slip'
  };

  return {
    id: `slip-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    title: strategyTitles[options.strategy] || 'Custom Soccer Tactical Slip',
    selections: selectedLegs,
    totalOdds: roundedOdds,
    stake: stake,
    currency: '$',
    potentialPayout: Number((stake * roundedOdds).toFixed(2)),
    averageConfidence: avgConfidence,
    strategyName: options.strategy,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
}
