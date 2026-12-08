export type MatchStatus = 'upcoming' | 'live' | 'halftime' | 'finished';

export type ResultType = 'W' | 'D' | 'L';

export interface RecentMatch {
  opponent: string;
  isHome: boolean;
  result: ResultType;
  teamGoals: number;
  opponentGoals: number;
  date: string;
  competition: string;
}

export interface PlayerCapability {
  name: string;
  position: 'FWD' | 'MID' | 'DEF' | 'GK';
  rating: number; // 1 - 100
  goalsSeason: number;
  assistsSeason: number;
  status: 'fit' | 'doubtful' | 'key_man' | 'in_form';
  impactSummary: string;
}

export interface StartingPlayer {
  id: string;
  name: string;
  number: number;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  role: string; // e.g. "Inverted Winger", "Regista", "Sweeper Keeper"
  rating: number; // 1 - 100
  status: 'starting' | 'fit' | 'doubtful' | 'key_man' | 'in_form';
  x: number; // 0 - 100 pitch horizontal percentage
  y: number; // 0 - 100 pitch vertical percentage
  goalsSeason?: number;
  assistsSeason?: number;
}

export interface InjuredPlayer {
  id: string;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  rating: number;
  injuryType: string; // e.g. "Hamstring Strain", "Knee Meniscus", "Ankle Sprain"
  expectedReturn: string;
  impactSeverity: 'critical' | 'moderate' | 'minor';
  tacticalImpact: string;
}

export interface SuspendedPlayer {
  id: string;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  rating: number;
  reason: 'Red Card (Direct)' | 'Red Card (Double Yellow)' | 'Yellow Card Accumulation' | 'Disciplinary Ban';
  matchesSuspended: number;
  tacticalImpact: string;
}

export interface FormationInfo {
  name: string; // e.g. "4-3-3 Attacking", "4-2-3-1 Fluid", "3-5-2 Wingbacks"
  shape: string; // "4-3-3", "4-2-3-1", "3-5-2", "4-4-2", "5-3-2"
  philosophy: string;
  strengths: string[];
  weaknesses: string[];
}

export interface LeagueStanding {
  position: number; // e.g. 2
  played: number; // e.g. 24
  won: number; // e.g. 18
  drawn: number; // e.g. 4
  lost: number; // e.g. 2
  goalsFor: number; // e.g. 62
  goalsAgainst: number; // e.g. 24
  goalDifference: number; // e.g. +38
  points: number; // e.g. 58
  formLast5: string; // e.g. "W-W-W-D-W"
  zone: 'title_race' | 'champions_league' | 'europa_league' | 'mid_table' | 'relegation';
}

export type TeamGender = 'men' | 'women';

export interface TeamTactics {
  id: string;
  name: string;
  shortName: string;
  code: string;
  country: string;
  league: string;
  logoColor: string;
  secondaryColor: string;
  gender?: TeamGender; // 'men' or 'women' (defaults to 'men')
  
  // League table position & points
  standing?: LeagueStanding;

  // Tactical ratings (0 - 100)
  overallRating: number;
  attackRating: number;
  midfieldRating: number;
  defenceRating: number;
  homeAdvantageRating: number; // e.g. +3 to +8
  
  // Statistical trends
  last5Matches: RecentMatch[];
  avgGoalsScored: number;
  avgGoalsConceded: number;
  bttsRatePct: number; // % of games both teams scored
  over15RatePct: number; // % of games over 1.5
  over25RatePct: number; // % of games over 2.5
  cleanSheetPct: number;
  drawRatePct?: number; // % of games ended in draw
  
  // Key players, First 11, Formation, Injuries & Red Cards
  keyPlayers: PlayerCapability[];
  tacticalStyle: string; // e.g. "High Press & Possession", "Counter-Attacking", "Low Block Defence"
  formation?: FormationInfo;
  startingXI?: StartingPlayer[];
  bench?: StartingPlayer[];
  injuries?: InjuredPlayer[];
  suspensions?: SuspendedPlayer[];
}

export interface GoalPrediction {
  predictedScore: string; // e.g. "1 - 2"
  predictedWinner: 'home' | 'away' | 'draw';
  expectedTotalGoals: number; // e.g. 2.85
  homeExpectedGoals: number; // e.g. 1.15
  awayExpectedGoals: number; // e.g. 1.70
  goalExpectancyBand: 'Low (0-1)' | 'Moderate (2-3)' | 'High (4+)';
  mostLikelyScorelines: {
    score: string;
    probabilityPct: number;
  }[];
  bttsProbabilityPct: number; // e.g. 68%
  over15ProbabilityPct: number; // e.g. 84%
  over25ProbabilityPct: number; // e.g. 62%
  cleanSheetHomeProbabilityPct: number;
  cleanSheetAwayProbabilityPct: number;
}

export interface EncounterGoalScorer {
  player: string;
  minute: string;
  team: 'home' | 'away';
}

export interface EncounterMatch {
  id: string;
  date: string;
  competition: string;
  season?: string;
  venue: string;
  homeTeamName: string;
  awayTeamName: string;
  homeTeamCode: string;
  awayTeamCode: string;
  homeTeamLogoColor?: string;
  awayTeamLogoColor?: string;
  homeScore: number;
  awayScore: number;
  halfTimeScore?: string;
  winner: 'home' | 'away' | 'draw';
  goalScorers?: EncounterGoalScorer[];
  summary?: string;
  yellowCardsHome?: number;
  yellowCardsAway?: number;
  cornersHome?: number;
  cornersAway?: number;
  possessionHomePct?: number;
}

export interface DetailedH2HData {
  teamA: string;
  teamB: string;
  teamAId: string;
  teamBId: string;
  last5Encounters: EncounterMatch[];
  summaryStats: {
    totalMatches: number;
    teamAWins: number;
    draws: number;
    teamBWins: number;
    teamAGoals: number;
    teamBGoals: number;
    avgGoalsPerMatch: number;
    bttsCount: number;
    bttsPct: number;
    over15Count: number;
    over15Pct: number;
    over25Count: number;
    over25Pct: number;
    cleanSheetsTeamA: number;
    cleanSheetsTeamB: number;
    keyTakeaway: string;
  };
}

export interface HeadToHeadRecord {
  totalMatches: number;
  homeWins: number;
  draws: number;
  awayWins: number;
  avgGoalsPerGame: number;
  last3Meetings: {
    date: string;
    score: string;
    competition: string;
  }[];
  last5Encounters?: EncounterMatch[];
}

export interface MarketOdds {
  // 1X2
  homeWin: number;
  draw: number;
  awayWin: number;
  
  // Double Chance
  doubleChance1X: number; // Home or Draw
  doubleChanceX2: number; // Draw or Away
  doubleChance12: number; // Home or Away
  
  // Goals Totals
  over15Goals: number;
  under15Goals: number;
  over25Goals: number;
  under25Goals: number;
  
  // BTTS
  bttsYes: number;
  bttsNo: number;
  
  // Combos & Team Totals
  homeWinOrDrawAndOver15: number;
  awayWinOrDrawAndOver15: number;
  awayWinOrDrawAndBtts: number;
  homeWinOrDrawAndBtts: number;
  homeTeamOver05: number;
  homeTeamOver15: number;
  awayTeamOver05: number;
  awayTeamOver15: number;
}

export type TacticalRuleType = 
  | 'AWAY_STRONG_VS_STRONG'     // Double chance (X2 or 12) + Over 1.5
  | 'AWAY_STRONG_VS_ATTACKING'  // Win/Draw & BTTS (X2 & BTTS)
  | 'HOME_STRONG_DOMINANCE'     // Straight win (1), 1X, Team over 0.5/1.5
  | 'AWAY_STRONG_VS_WEAK'       // Win/Draw & Over 1.5 (X2 & Over 1.5)
  | 'BALANCED_GOAL_FEST'        // Over 1.5 or BTTS
  | 'DEFENSIVE_TACTICAL_TIE'    // Under 2.5 or 1X
  | 'CUSTOM_AI_TACTICAL';

export interface VolatilityAnalysis {
  isVolatile: boolean;
  performanceGapPct: number; // e.g. 1.8% (< 5% is flagged as volatile)
  homePerformanceScore: number;
  awayPerformanceScore: number;
  gapScore: number; // absolute score difference e.g. 1.2
  volatilityTier: 'EXTREME_VOLATILITY' | 'HIGH_VOLATILITY' | 'BALANCED_STABLE' | 'DECISIVE_ADVANTAGE';
  riskLevel: 'DRAW_STALEMATE_RISK' | 'LOW_CONFIDENCE' | 'MODERATE' | 'SAFE_DELTA';
  warningTitle: string;
  warningBadge: string;
  warningMessage: string;
  stalemateProbabilityPct: number; // 0 - 100%
  suggestedSafeMarket: string; // e.g. "Draw (X) or Double Chance"
  suggestedSafeSelection: string;
  suggestedSafeOdds: number;
  recommendedStrategy: string;
  avoidBetType: string;
  keyRiskFactors: string[];
}

export interface TacticalRecommendation {
  ruleType: TacticalRuleType;
  ruleTitle: string;
  recommendedMarket: string;
  recommendedSelection: string;
  odds: number;
  probability: number; // 0 - 100%
  confidenceScore: number; // 0 - 100
  reasoning: string;
  tacticalTriggerExplanation: string;
  predictedScore?: string;
  expectedGoals?: number;
  awayRiskShieldActive?: boolean;
  awayShieldReason?: string;
  lineupFactorSummary?: string;
  formationClashSummary?: string;
  injuriesImpactSummary?: string;
  volatilityAnalysis?: VolatilityAnalysis;
  alternativeSafeMarket?: {
    market: string;
    selection: string;
    odds: number;
  };
}

export interface LiveMatchEvent {
  id: string;
  minute: number;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'var_decision';
  team: 'home' | 'away';
  teamName: string;
  playerName: string;
  assistBy?: string;
  description?: string;
}

export interface MatchFixture {
  id: string;
  league: string;
  leagueCode: string;
  leagueIcon?: string;
  country: string;
  competitionType: 'league' | 'cup' | 'friendly' | 'champions_league';
  matchDate: string; // YYYY-MM-DD
  matchTime: string; // HH:mm UTC/Local
  venue: string;
  status: MatchStatus;
  gender?: TeamGender; // 'men' or 'women' (defaults to 'men')
  genderCategory?: TeamGender; // 'men' or 'women'
  matchday?: string; // e.g. "Matchday 2", "Round 2", "League Phase"
  roundLabel?: string;
  officialScheduleSource?: string;
  
  homeTeam: TeamTactics;
  awayTeam: TeamTactics;
  
  headToHead: HeadToHeadRecord;
  odds: MarketOdds;
  tacticalAnalysis: TacticalRecommendation;
  goalPrediction: GoalPrediction;
  volatilityAnalysis?: VolatilityAnalysis;
  
  // Real-time refresh & live sync metadata
  lastUpdatedIso?: string;
  oddsMovement?: Record<string, 'up' | 'down' | 'same'>;
  freshnessLabel?: string;
  
  liveScore?: {
    home: number;
    away: number;
    minute: number;
    period?: '1H' | 'HT' | '2H' | 'FT';
    statusText?: string;
    formatted?: string;
  };
  liveMinute?: number;
  matchPeriod?: 'PRE' | '1H' | 'HT' | '2H' | 'FT';
  timeUntilKickoff?: string;
  liveEvents?: LiveMatchEvent[];
  userPrediction?: UserMatchPrediction;
}

export interface BetSelection {
  id: string;
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  matchDate: string;
  matchTime: string;
  gender?: TeamGender; // 'men' or 'women'
  
  marketType: string;
  selection: string; // e.g. "Barcelona Win/Draw & Over 1.5", "X2", "Over 1.5"
  odds: number;
  probability: number;
  confidence: number;
  ruleType: TacticalRuleType;
  ruleTag: string;
  reasoning: string;

  // Verification & Settlement
  status?: 'pending' | 'won' | 'lost';
  actualScore?: string;
  actualOutcome?: string;
  settledAt?: string;
}

export interface BetSlip {
  id: string;
  title: string;
  selections: BetSelection[];
  totalOdds: number;
  stake: number;
  currency: string;
  potentialPayout: number;
  averageConfidence: number;
  strategyName: string;
  createdAt: string;
  status: 'pending' | 'won' | 'lost';
  settledAt?: string;
  legsWon?: number;
  legsLost?: number;
  profit?: number;
  isBacktestRecord?: boolean;
}

export interface StrategyPerformanceStat {
  ruleType: TacticalRuleType | 'ALL';
  name: string;
  description: string;
  totalPicks: number;
  wonPicks: number;
  lostPicks: number;
  winRatePct: number;
  avgOdds: number;
  profitUnits: number;
  roiPct: number;
  color: string;
}

export interface MarketPerformanceStat {
  market: string;
  label: string;
  totalPicks: number;
  wonPicks: number;
  winRatePct: number;
  avgOdds: number;
  profitUnits: number;
}

export interface ConfidenceTierStat {
  tier: string;
  rangeLabel: string;
  minConfidence: number;
  maxConfidence: number;
  totalPicks: number;
  wonPicks: number;
  winRatePct: number;
  expectedHitRatePct: number;
  avgOdds: number;
  isBankerTier?: boolean;
}

export interface TimelineDataPoint {
  date: string;
  displayDate: string;
  slipsSettled: number;
  wonSlips: number;
  winRatePct: number;
  legsWinRatePct: number;
  dailyProfit: number;
  cumulativeProfit: number;
  bankerWinRatePct: number;
}

export interface OverallAnalyticsSummary {
  totalSlips: number;
  wonSlips: number;
  lostSlips: number;
  pendingSlips: number;
  slipWinRatePct: number;
  
  totalLegs: number;
  wonLegs: number;
  lostLegs: number;
  legWinRatePct: number;

  totalStaked: number;
  totalReturned: number;
  netProfit: number;
  roiPct: number;
  
  bankersTotal: number;
  bankersWon: number;
  bankersWinRatePct: number;

  avgOdds: number;
  bestWinningStreak: number;
  currentStreak: number;
}

export interface UserMatchPrediction {
  id: string;
  homeTeam: string;
  awayTeam: string;
  matchKey: string; // e.g. "sparta_prague_vs_slavia_prague"
  
  // AI System Evaluation
  systemMark: '🟢' | '🔴';
  systemAnalysisText: string; // e.g. "BTTS No | Sparta Win | Over 2.5 | Sparta/Draw (Completed / Invalid)"
  systemPickText: string; // e.g. "VOID" or "BTTS Yes | Galatasaray | Over 2.5 | Gala/Draw"
  statusNote?: string; // e.g. "Completed / Invalid", "Scheduled Aug 29"
  
  // User Independent Prediction (🟡)
  userPredictionText: string; // e.g. "BTTS Yes | Slavia Prague | Over 2.5 | Slavia/Draw"
  
  // Parsed individual legs from 🟡 user prediction
  userBtts?: 'BTTS Yes' | 'BTTS No';
  userWinner?: string; // e.g. "Slavia Prague", "Draw", "Galatasaray"
  userGoals?: 'Over 2.5' | 'Under 2.5' | 'Under 3.5' | 'Over 1.5' | 'Under 1.5' | string;
  userDoubleChance?: string; // e.g. "Slavia/Draw", "Galatasaray/Draw"

  // Parsed individual legs from AI System (🟢 / 🔴)
  aiBtts?: 'BTTS Yes' | 'BTTS No';
  aiWinner?: string;
  aiGoals?: string;
  aiDoubleChance?: string;

  // Comparison Matrix
  agreementStatus: 'full_agreement' | 'divergent' | 'partial';
  divergentMarkets: string[]; // e.g. ['BTTS', 'Winner']
  
  estimatedOdds: number;
  leagueGuess?: string;
  fixtureId?: string;
}

export interface SlipGenerationOptions {
  strategy: 'user_tactical_rules' | 'safe_accumulator' | 'value_btts' | 'goals_over15_25' | 'mega_multiplier' | 'ai_gemini_recommended';
  legsCount: number;
  minOdds: number;
  maxOdds?: number;
  minConfidence: number;
  gender?: 'all' | 'men' | 'women';
  selectedLeagues?: string[];
  includeCupsAndFriendlies: boolean;
  date?: string;
}

export interface GeminiMatchDeepDive {
  tacticalSummary: string;
  tacticalNarrative?: string;
  formVsReality?: string;
  keyMatchupBattle: string;
  attackVsDefenceVerdict: string;
  formationClashVerdict?: string;
  injuryAndSuspensionVerdict?: string;
  individualPlayerImpact: string;
  primaryBetRecommendation: {
    market: string;
    selection: string;
    confidence: number;
    tacticalReason: string;
  };
  secondarySafeBet: {
    market: string;
    selection: string;
    confidence: number;
    tacticalReason: string;
  };
  riskFactors: string[];
  projectedScore: string;
}

// Multi-Source Live Feed & Odds Types (Flashscore, Betway, Bet365, SportyBet, 1xBet)
export type ExternalFeedSource = 'flashscore' | 'betway' | 'bet365' | 'sportybet' | '1xbet' | 'sofascore';

export interface BookmakerOddsLine {
  bookmaker: 'Betway' | 'Bet365' | 'SportyBet' | '1xBet';
  logoColor: string;
  payoutRate: number; // e.g. 96.4%
  homeWin: number;
  draw: number;
  awayWin: number;
  doubleChance1X: number;
  doubleChanceX2: number;
  doubleChance12: number;
  over15: number;
  over25: number;
  under25: number;
  bttsYes: number;
  bttsNo: number;
  boostedSpecials?: {
    title: string;
    originalOdds: number;
    boostedOdds: number;
    badge: string;
  }[];
  directCode?: string;
  lastUpdated: string;
}

export interface FlashscoreCommentaryItem {
  minute: number;
  timeDisplay: string;
  type: 'goal' | 'card' | 'sub' | 'var' | 'chance' | 'comment';
  team?: 'home' | 'away' | 'neutral';
  player?: string;
  text: string;
}

export interface FlashscoreMatchLiveFeed {
  flashscoreMatchId: string;
  source: 'Flashscore.com';
  connectionStatus: 'connected' | 'syncing' | 'live';
  latencyMs: number;
  lastSynced: string;
  currentMinute: number;
  matchPeriod: 'not_started' | '1st_half' | 'halftime' | '2nd_half' | 'finished';
  homeScore: number;
  awayScore: number;
  possession: { home: number; away: number };
  expectedGoals: { home: number; away: number };
  totalShots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  dangerousAttacks: { home: number; away: number };
  cornerKicks: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  offsides: { home: number; away: number };
  referee: string;
  commentary: FlashscoreCommentaryItem[];
}

export interface ExternalMatchFeeds {
  matchId: string;
  flashscore: FlashscoreMatchLiveFeed;
  betway: BookmakerOddsLine;
  otherBookmakers: BookmakerOddsLine[];
  bestOddsSummary: {
    homeWin: { bookmaker: string; odds: number; diffPct: number };
    draw: { bookmaker: string; odds: number; diffPct: number };
    awayWin: { bookmaker: string; odds: number; diffPct: number };
    doubleChanceX2: { bookmaker: string; odds: number; diffPct: number };
    over25: { bookmaker: string; odds: number; diffPct: number };
    bttsYes: { bookmaker: string; odds: number; diffPct: number };
  };
}

export interface CustomGameAnalysis {
  tacticalSummary: string;
  keyMatchupBattle: string;
  attackVsDefenceVerdict: string;
  projectedScore: string;
  expectedGoals: number;
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  primaryBetRecommendation: {
    market: string;
    selection: string;
    confidence: number;
    odds: number;
    tacticalReason: string;
  };
  secondarySafeBet: {
    market: string;
    selection: string;
    confidence: number;
    odds: number;
    tacticalReason: string;
  };
  riskFactors: string[];
  userPickAgreement: 'AGREED' | 'DIVERGENT' | 'HIGH_VALUE' | 'NOT_SPECIFIED';
  userPickVerdictNote: string;
  evaluatedAt: string;
  source: 'tactical_engine' | 'gemini_ai';
}

export interface CustomUserGame {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  matchDate: string;
  matchTime: string;
  userPredictionText?: string;
  notes?: string;
  analysis?: CustomGameAnalysis;
  isAnalyzing?: boolean;
  addedAt: string;
}

export interface PredictionRecord {
  id: string;
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  matchDate: string;
  matchTime: string;
  prediction: string;
  marketType: string;
  odds: number;
  confidence: number;
  strategyTag: 'ELITE_HOME_ANCHOR' | 'ZERO_RISK_AWAY_SHIELD' | 'GOALS_VALUE' | 'DOUBLE_CHANCE' | 'UPSET_DEFENSE';
  status: 'HIT' | 'MISS' | 'PENDING' | 'PUSH';
  actualScore?: string;
  verifiedAt?: string;
  lessonLearned?: string;
  correctionApplied?: string;
  rolling5FormContext?: {
    homeLast5Form: string;
    awayLast5Form: string;
    weightedFormScore: number;
  };
}

export interface MistakeCorrection {
  id: string;
  triggerMatch: string;
  detectedMistake: string;
  rootCause: 'FATIGUE_OVERLOOK' | 'LOW_BLOCK_TRAP' | 'AWAY_HOSTILITY_UNDERESTIMATED' | 'OUTDATED_HISTORICAL_BIAS' | 'HIGH_XG_CONVERSION_VARIANCE';
  correctiveAction: string;
  confidencePenaltyAdjustment: number;
  defenseMultiplierAdjustment: number;
  affectedStrategy: string;
  timestamp: string;
  isActive: boolean;
}

export interface Rolling5MatchForm {
  matchNumber: number; // 1 to 5 (5 is most recent)
  opponent: string;
  venue: 'H' | 'A';
  result: 'W' | 'D' | 'L';
  score: string;
  goalsScored: number;
  goalsConceded: number;
  cleanSheet: boolean;
  recencyWeight: number; // e.g. 0.35 for game 5, down to 0.08 for game 1
}

export interface Rolling5TeamMetrics {
  teamName: string;
  matches: Rolling5MatchForm[];
  totalPointsLast5: number;
  weightedFormScore: number; // 0 to 10 scale
  goalsScoredLast5: number;
  goalsConcededLast5: number;
  cleanSheetCountLast5: number;
  formTrend: 'ASCENDING_MOMENTUM' | 'STABLE_FORM' | 'DECLINING_MOMENTUM' | 'CRISIS_FORM';
  freshestMatchDate: string;
  isStrictLast5Only: true;
}

export interface AntivirusShieldReport {
  status: 'ARMED_SECURE' | 'SCANNING' | 'REPAIRED_CORRUPTION' | 'THREAT_NEUTRALIZED';
  lastScanTimestamp: string;
  totalKeysProtected: number;
  sanitizedInputsCount: number;
  corruptionsRepairedCount: number;
  maliciousPayloadsBlocked: number;
  securityLog: {
    timestamp: string;
    level: 'INFO' | 'SHIELD_BLOCK' | 'AUTO_REPAIR' | 'INTEGRITY_CHECK';
    message: string;
  }[];
}


