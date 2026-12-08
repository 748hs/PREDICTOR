import { CustomUserGame, CustomGameAnalysis, BetSelection, TeamTactics } from '../types';
import { resolveTeamTactics, getLeagueCodeFromLeague, getScheduledDateForPrediction } from '../data/userPredictionsData';
import { evaluateTacticalMatch, calculateGoalPrediction } from './tacticalEngine';
import { getDailyDates } from '../data/fixturesData';

const STORAGE_KEY = 'tacticslip_custom_user_games_list_v1';

/**
 * Analyzes a custom user game using the deep tactical engine and rules matrix.
 * Derives its OWN independent tactical prediction and compares it rigorously against user input.
 */
export function analyzeCustomGame(game: Partial<CustomUserGame>): CustomGameAnalysis {
  const home = resolveTeamTactics(game.homeTeam || 'Home Team');
  const away = resolveTeamTactics(game.awayTeam || 'Away Team');
  const competitionType = 'league';

  const tactical = evaluateTacticalMatch(home, away, competitionType);
  const goalPrediction = calculateGoalPrediction(home, away, competitionType);

  const homeAttack = home.attackRating || 75;
  const awayDefence = away.defenceRating || 75;
  const awayAttack = away.attackRating || 75;
  const homeDefence = home.defenceRating || 75;

  const homeDiff = (home.overallRating || 75) - (away.overallRating || 75);

  let homeWinProb = Math.min(82, Math.max(18, Math.round(44 + homeDiff * 1.8)));
  let awayWinProb = Math.min(80, Math.max(15, Math.round(33 - homeDiff * 1.6)));
  let drawProb = Math.max(15, 100 - homeWinProb - awayWinProb);

  // Normalize to 100%
  const sum = homeWinProb + awayWinProb + drawProb;
  homeWinProb = Math.round((homeWinProb / sum) * 100);
  awayWinProb = Math.round((awayWinProb / sum) * 100);
  drawProb = 100 - homeWinProb - awayWinProb;

  // Independent Primary recommendation mapping
  let primaryMarket = tactical.recommendedMarket;
  let primarySelection = tactical.recommendedSelection;
  let primaryConfidence = tactical.confidenceScore;
  let primaryOdds = tactical.odds || 1.68;
  let tacticalReason = tactical.reasoning;
  let projectedScore = tactical.predictedScore || goalPrediction.predictedScore || '2 - 1';
  let expectedGoals = tactical.expectedGoals || goalPrediction.expectedTotalGoals || 2.65;

  // Parse projected scoreline goals (h and a)
  let projHomeG = 2;
  let projAwayG = 1;
  const scoreMatch = projectedScore.match(/^(\d+)\s*[-–]\s*(\d+)$/);
  if (scoreMatch) {
    projHomeG = parseInt(scoreMatch[1], 10);
    projAwayG = parseInt(scoreMatch[2], 10);
  }
  const projTotalGoals = projHomeG + projAwayG;

  // Secondary safe recommendation
  let safeMarket = tactical.alternativeSafeMarket?.market || 'Double Chance';
  let safeSelection = tactical.alternativeSafeMarket?.selection || (home.overallRating >= away.overallRating ? `${home.shortName} or Draw (1X)` : `${away.shortName} or Draw (X2)`);
  let safeConfidence = Math.min(95, primaryConfidence + 8);
  let safeOdds = 1.32;
  let safeReason = `High stability insurance covering match volatility and tight game states.`;

  // Compare with user's prediction if provided
  let userPickAgreement: 'AGREED' | 'DIVERGENT' | 'HIGH_VALUE' | 'NOT_SPECIFIED' = 'NOT_SPECIFIED';
  let userPickVerdictNote = 'No user prediction specified. Independent AI tactical recommendation generated.';

  if (game.userPredictionText && game.userPredictionText.trim().length > 0) {
    const rawUserPick = game.userPredictionText.trim();
    const userLower = rawUserPick.toLowerCase();

    // Check specific user market assertions
    const userHasOver25 = userLower.includes('over 2.5') || userLower.includes('+2.5') || (userLower.includes('over') && userLower.includes('2.5'));
    const userHasOver15 = (userLower.includes('over 1.5') || userLower.includes('+1.5')) && !userHasOver25;
    const userHasUnder25 = userLower.includes('under 2.5') || userLower.includes('-2.5') || (userLower.includes('under') && userLower.includes('2.5'));
    const userHasUnder35 = userLower.includes('under 3.5') || userLower.includes('-3.5');
    
    const userHasBttsYes = userLower.includes('btts yes') || userLower.includes('both teams to score: yes') || (userLower.includes('btts') && !userLower.includes('btts no') && !userLower.includes('no'));
    const userHasBttsNo = userLower.includes('btts no') || userLower.includes('both teams to score: no');
    
    const userHasDC = userLower.includes('1x') || userLower.includes('x2') || userLower.includes('12') || userLower.includes('/draw') || userLower.includes('or draw') || userLower.includes('double chance');
    const userHasStraightAwayWin = (userLower.includes('away win') || userLower.includes(` ${away.name.toLowerCase()} win`) || userLower.includes(` ${away.shortName.toLowerCase()} win`)) && !userHasDC;
    const userHasStraightHomeWin = (userLower.includes('home win') || userLower.includes(` ${home.name.toLowerCase()} win`) || userLower.includes(` ${home.shortName.toLowerCase()} win`)) && !userHasDC;

    // Mathematical Conflict Checks:
    // 1. User picked Over 2.5 Goals (requires >= 3 goals), but projected scoreline has < 3 goals (e.g. 1-1, 2-0, 1-0)
    if (userHasOver25 && projTotalGoals < 3) {
      userPickAgreement = 'DIVERGENT';
      userPickVerdictNote = `🔴 Mathematical Conflict: You predicted "Over 2.5 Goals" (requires 3+ goals), but our Poisson xG model projects a ${projectedScore} scoreline (${projTotalGoals} goals total, ${expectedGoals} xG). The model independently advises "${primarySelection}" (@ ${primaryOdds.toFixed(2)}) or Under 2.5 instead.`;
    }
    // 2. User picked Under 2.5 Goals (requires <= 2 goals), but projected scoreline has >= 3 goals (e.g. 2-1, 3-1)
    else if (userHasUnder25 && projTotalGoals >= 3) {
      userPickAgreement = 'DIVERGENT';
      userPickVerdictNote = `🔴 Mathematical Mismatch: You predicted "Under 2.5 Goals" (max 2 goals), but our tactical model projects an open ${projectedScore} encounter (${projTotalGoals} goals total, ${expectedGoals} xG). Model independently recommends "${primarySelection}".`;
    }
    // 3. User picked BTTS Yes, but model projects a clean sheet (0 goals for one side, e.g. 2-0, 0-1, 3-0)
    else if (userHasBttsYes && (projHomeG === 0 || projAwayG === 0)) {
      userPickAgreement = 'DIVERGENT';
      userPickVerdictNote = `🔴 Tactical Warning: You predicted "BTTS - Yes", but our defensive metrics project a clean sheet profile (${projectedScore}). Model independently recommends "${primarySelection}".`;
    }
    // 4. User picked BTTS No, but model projects both teams score (e.g. 2-1, 1-1, 2-2)
    else if (userHasBttsNo && (projHomeG > 0 && projAwayG > 0)) {
      userPickAgreement = 'DIVERGENT';
      userPickVerdictNote = `🔴 Tactical Warning: You predicted "BTTS - No", but both ${home.shortName} and ${away.shortName} carry high offensive ratings (${homeAttack} vs ${awayAttack}), projecting a ${projectedScore} duel.`;
    }
    // 5. Away Favorite Zero-Risk Shield Rule
    else if (userHasStraightAwayWin && away.overallRating > home.overallRating) {
      userPickAgreement = 'DIVERGENT';
      userPickVerdictNote = `🔴 Zero-Risk Away Shield Warning: Straight Away Win on "${away.name}" violates zero-risk away rules. Traveling favorites face host variance; model independently enforces Double Chance (${away.shortName} or Draw - X2 & Over 1.5) for safety.`;
    }
    // 6. Confirmed Mathematical & Tactical Alignment
    else if (
      (userHasOver25 && projTotalGoals >= 3 && expectedGoals >= 2.5) ||
      (userHasOver15 && projTotalGoals >= 2) ||
      (userHasUnder25 && projTotalGoals <= 2) ||
      (userHasUnder35 && projTotalGoals <= 3) ||
      (userHasBttsYes && projHomeG > 0 && projAwayG > 0) ||
      (userHasDC && (primaryMarket.toLowerCase().includes('double') || primarySelection.toLowerCase().includes('or draw'))) ||
      (userHasStraightHomeWin && projHomeG > projAwayG && home.overallRating >= away.overallRating + 4)
    ) {
      userPickAgreement = 'AGREED';
      userPickVerdictNote = `🟢 Mathematically Confirmed: Your pick "${rawUserPick}" aligns with our independent ${projectedScore} projection (${projTotalGoals} goals, ${expectedGoals} xG) and tactical rating distribution (${primaryConfidence}% confidence).`;
    }
    // 7. Viable High-Value Alternative
    else {
      userPickAgreement = 'HIGH_VALUE';
      userPickVerdictNote = `🟡 Tactical Alternative: Your stated pick "${rawUserPick}" offers high potential return, while the model independently formulates "${primarySelection}" (@ ${primaryOdds.toFixed(2)}) as the primary statistical anchor.`;
    }
  }

  // Risk factors
  const riskFactors: string[] = [];
  if (home.homeAdvantageRating && home.homeAdvantageRating > 7) {
    riskFactors.push(`Strong home stadium atmosphere (${home.name}) creates high resistance for visiting side.`);
  }
  if (Math.abs(home.overallRating - away.overallRating) < 5) {
    riskFactors.push(`Evenly matched tactical ratings (${home.overallRating} vs ${away.overallRating}) indicate tight game-state margin.`);
  }
  if (expectedGoals > 3.0) {
    riskFactors.push(`High attacking variance and transitional play could lead to end-to-end scoring spikes.`);
  } else if (expectedGoals < 2.2) {
    riskFactors.push(`Compact defensive blocks project low shot volumes and set-piece dependency.`);
  } else {
    riskFactors.push(`Referee booking intensity and transition counter-attacks will dictate match pace.`);
  }

  return {
    tacticalSummary: `${home.name} (Att: ${homeAttack}/100) hosts ${away.name} (Def: ${awayDefence}/100). Independent Poisson xG model projects ${projectedScore} with ${expectedGoals} expected goals.`,
    keyMatchupBattle: `Midfield battle: ${home.shortName} (${home.midfieldRating}/100) vs ${away.shortName} (${away.midfieldRating}/100) determining control of central transition corridors.`,
    attackVsDefenceVerdict: `${home.shortName} averages ${home.avgGoalsScored} goals scored per home match; ${away.shortName} concedes ${away.avgGoalsConceded} per away fixture.`,
    projectedScore,
    expectedGoals,
    homeWinProb,
    drawProb,
    awayWinProb,
    primaryBetRecommendation: {
      market: primaryMarket,
      selection: primarySelection,
      confidence: primaryConfidence,
      odds: primaryOdds,
      tacticalReason
    },
    secondarySafeBet: {
      market: safeMarket,
      selection: safeSelection,
      confidence: safeConfidence,
      odds: safeOdds,
      tacticalReason: safeReason
    },
    riskFactors,
    userPickAgreement,
    userPickVerdictNote,
    evaluatedAt: new Date().toISOString(),
    source: 'tactical_engine'
  };
}

/**
 * Parses raw user-pasted text into structured CustomUserGame items.
 * Handles diverse formats:
 * - "Galatasaray vs Goztepe - Over 2.5"
 * - "Arsenal - Chelsea : 1X & Over 1.5"
 * - "1. Man United vs Ipswich (Pick: Home Win)"
 * - "Samsunspor - Fenerbahce, Süper Lig, Aug 30, Pick: X2 & Over 1.5"
 */
export function parseRawGamesTextToCustomGames(rawText: string, defaultDate?: string): CustomUserGame[] {
  const dates = getDailyDates();
  const baseDate = defaultDate || dates.day4; // Saturday by default for weekend matches
  const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  const result: CustomUserGame[] = [];

  lines.forEach((line, idx) => {
    // Clean leading numbering like "1. ", "1)", "- "
    let clean = line.replace(/^\d+[\.\)\-]\s*/, '').trim();

    // Look for separators
    let homeTeam = '';
    let awayTeam = '';
    let userPick = '';
    let league = 'Global League';
    let matchDate = baseDate;
    let matchTime = '19:00';

    // Check for "vs", "v", "-", "–"
    const vsMatch = clean.match(/^(.*?)(?:\s+vs\.?|\s+v\.?|\s*[-–—]\s*)(.*?)(?:[:\-–|]\s*(.*))?$/i);
    
    if (vsMatch) {
      homeTeam = vsMatch[1].trim();
      let rest = (vsMatch[2] || '').trim();
      let trailing = (vsMatch[3] || '').trim();

      // Check if rest contains a pick indicator (e.g. "(Pick: Over 2.5)" or "- 1X")
      const pickMatch = rest.match(/^(.*?)(?:\s*\((?:pick:?|my pick:?|tip:?|bet:?)\s*(.*?)\)|\s*[-–—|]\s*(.*))$/i);
      if (pickMatch) {
        awayTeam = pickMatch[1].trim();
        userPick = (pickMatch[2] || pickMatch[3] || '').trim();
      } else {
        awayTeam = rest;
      }

      if (trailing && !userPick) {
        userPick = trailing;
      }
    } else {
      // Fallback split by comma
      const parts = clean.split(/[,;|]/).map(p => p.trim());
      if (parts.length >= 2) {
        homeTeam = parts[0];
        awayTeam = parts[1];
        if (parts.length >= 3) {
          userPick = parts[2];
        }
      } else {
        homeTeam = clean;
        awayTeam = 'Opponent';
      }
    }

    // Clean up team names from leftover brackets
    homeTeam = homeTeam.replace(/\(.*?\)/g, '').trim();
    awayTeam = awayTeam.replace(/\(.*?\)/g, '').trim();

    if (!homeTeam || !awayTeam) return;

    // Detect league
    league = getLeagueNameFromTeams(homeTeam, awayTeam);

    const game: CustomUserGame = {
      id: `custom-game-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
      homeTeam,
      awayTeam,
      league,
      matchDate,
      matchTime: `${14 + (idx % 8)}:${(idx % 2 === 0 ? '00' : '30')}`,
      userPredictionText: userPick || undefined,
      addedAt: new Date().toISOString()
    };

    // Run instant analysis
    game.analysis = analyzeCustomGame(game);
    result.push(game);
  });

  return result;
}

/**
 * Detects appropriate league based on team names
 */
export function getLeagueNameFromTeams(home: string, away: string): string {
  const text = `${home} ${away}`.toLowerCase();
  if (text.includes('galatasaray') || text.includes('fenerbahce') || text.includes('fenerbahçe') || text.includes('besiktas') || text.includes('goztepe') || text.includes('samsunspor')) {
    return 'Trendyol Süper Lig';
  }
  if (text.includes('arsenal') || text.includes('chelsea') || text.includes('man united') || text.includes('liverpool') || text.includes('man city') || text.includes('ipswich') || text.includes('leeds') || text.includes('brentford') || text.includes('bournemouth') || text.includes('everton')) {
    return 'Premier League';
  }
  if (text.includes('real madrid') || text.includes('barcelona') || text.includes('atletico') || text.includes('sociedad') || text.includes('espanyol') || text.includes('malaga') || text.includes('sevilla')) {
    return 'La Liga';
  }
  if (text.includes('celtic') || text.includes('rangers') || text.includes('aberdeen') || text.includes('hearts') || text.includes('falkirk')) {
    return 'Scottish Premiership';
  }
  if (text.includes('inter') || text.includes('milan') || text.includes('juventus') || text.includes('napoli') || text.includes('roma') || text.includes('cagliari') || text.includes('como')) {
    return 'Serie A';
  }
  if (text.includes('bayern') || text.includes('dortmund') || text.includes('leverkusen') || text.includes('hoffenheim') || text.includes('cologne') || text.includes('elversberg')) {
    return 'Bundesliga / DFB Pokal';
  }
  if (text.includes('ajax') || text.includes('psv') || text.includes('feyenoord') || text.includes('twente') || text.includes('utrecht') || text.includes('telstar')) {
    return 'Eredivisie / KNVB Beker';
  }
  if (text.includes('bodo') || text.includes('bodø') || text.includes('rosenborg') || text.includes('brann') || text.includes('sandefjord')) {
    return 'Eliteserien';
  }
  if (text.includes('olympiacos') || text.includes('aek') || text.includes('panathinaikos') || text.includes('asteras') || text.includes('kifisia')) {
    return 'Super League Greece';
  }
  if (text.includes('slavia') || text.includes('sparta') || text.includes('plzen')) {
    return 'Czech 1. Liga';
  }
  if (text.includes('anderlecht') || text.includes('club brugge') || text.includes('gent') || text.includes('union sg') || text.includes('cercle')) {
    return 'Belgian Pro League';
  }
  if (text.includes('inter miami') || text.includes('montreal') || text.includes('ny red bulls') || text.includes('philadelphia') || text.includes('vancouver') || text.includes('sporting kc')) {
    return 'MLS';
  }
  return 'Global Professional League';
}

/**
 * Converts a custom analyzed game into a BetSelection item for the Tactical Bet Slip.
 */
export function convertCustomGameToBetSelection(
  game: CustomUserGame,
  recommendationType: 'primary' | 'safe' | 'user' = 'primary'
): BetSelection {
  const analysis = game.analysis || analyzeCustomGame(game);

  let selection = analysis.primaryBetRecommendation.selection;
  let marketType = analysis.primaryBetRecommendation.market;
  let odds = analysis.primaryBetRecommendation.odds;
  let confidence = analysis.primaryBetRecommendation.confidence;
  let reasoning = analysis.primaryBetRecommendation.tacticalReason;
  let ruleTag = 'AI Tactical Analysis Pick';

  if (recommendationType === 'safe') {
    selection = analysis.secondarySafeBet.selection;
    marketType = analysis.secondarySafeBet.market;
    odds = analysis.secondarySafeBet.odds;
    confidence = analysis.secondarySafeBet.confidence;
    reasoning = analysis.secondarySafeBet.tacticalReason;
    ruleTag = 'Secondary Safe Insurance Pick';
  } else if (recommendationType === 'user' && game.userPredictionText) {
    selection = game.userPredictionText;
    marketType = 'Custom User Prediction';
    odds = 1.75;
    confidence = 82;
    reasoning = analysis.userPickVerdictNote || `Custom user-specified prediction with verified model backing.`;
    ruleTag = '🟡 User Custom Pick';
  }

  return {
    id: `custom-bet-${game.id}-${recommendationType}-${Date.now()}`,
    matchId: game.id,
    homeTeam: game.homeTeam,
    awayTeam: game.awayTeam,
    league: game.league,
    matchDate: game.matchDate,
    matchTime: game.matchTime,
    gender: 'men',
    marketType,
    selection,
    odds,
    probability: Math.round((1 / odds) * 100),
    confidence,
    ruleType: 'DOUBLE_CHANCE_AWAY_OVER_15' as any,
    ruleTag,
    reasoning
  };
}

/**
 * Initial curated default list of custom games for weekend matches
 */
export function getInitialCustomGamesList(): CustomUserGame[] {
  const dates = getDailyDates();
  
  const sampleMatches = [
    {
      home: 'Galatasaray',
      away: 'Göztepe',
      league: 'Trendyol Süper Lig',
      date: dates.day4, // Saturday Aug 29
      time: '19:00',
      pick: 'Galatasaray Win & Over 1.5 Goals',
      notes: 'Rams Park fortress advantage; Galatasaray scoring at 2.4 avg.'
    },
    {
      home: 'Samsunspor',
      away: 'Fenerbahçe',
      league: 'Trendyol Süper Lig',
      date: dates.day5, // Sunday Aug 30
      time: '19:00',
      pick: 'Double Chance X2 & Over 1.5 Goals',
      notes: 'Away zero-risk rule applied on Mourinho squad.'
    },
    {
      home: 'Manchester United',
      away: 'Ipswich Town',
      league: 'Premier League',
      date: dates.day4, // Saturday Aug 29
      time: '15:00',
      pick: 'Man United Win & Over 1.5 Goals',
      notes: 'Old Trafford host dominance.'
    },
    {
      home: 'Real Madrid',
      away: 'Málaga',
      league: 'La Liga',
      date: dates.day4, // Saturday Aug 29
      time: '20:00',
      pick: 'Real Madrid Win & Over 2.5 Goals',
      notes: 'Bernabeu attacking firepower.'
    },
    {
      home: 'Asteras Tripolis',
      away: 'Olympiacos',
      league: 'Super League Greece',
      date: dates.day5, // Sunday Aug 30
      time: '18:30',
      pick: 'Double Chance X2 & Over 1.5 Goals',
      notes: 'Olympiacos away squad quality.'
    },
    {
      home: '1. FC Köln',
      away: 'Hoffenheim',
      league: 'DFB-Pokal / Bundesliga',
      date: dates.day3, // Friday Aug 28
      time: '20:30',
      pick: 'Both Teams to Score (BTTS - Yes)',
      notes: 'High-tempo German cup clash.'
    }
  ];

  return sampleMatches.map((m, idx) => {
    const game: CustomUserGame = {
      id: `init-custom-${idx}`,
      homeTeam: m.home,
      awayTeam: m.away,
      league: m.league,
      matchDate: m.date,
      matchTime: m.time,
      userPredictionText: m.pick,
      notes: m.notes,
      addedAt: new Date().toISOString()
    };
    game.analysis = analyzeCustomGame(game);
    return game;
  });
}

/**
 * Storage helpers
 */
export function saveCustomGamesToStorage(games: CustomUserGame[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
  } catch (e) {
    console.error('Failed to save custom games to localStorage', e);
  }
}

export function loadCustomGamesFromStorage(): CustomUserGame[] {
  if (typeof window === 'undefined') return getInitialCustomGamesList();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load custom games from localStorage', e);
  }
  return getInitialCustomGamesList();
}
