import {
  BetSlip,
  BetSelection,
  TacticalRuleType,
  OverallAnalyticsSummary,
  StrategyPerformanceStat,
  MarketPerformanceStat,
  ConfidenceTierStat,
  TimelineDataPoint,
} from '../types';
import { HISTORICAL_SETTLED_SLIPS } from '../data/historicalAnalyticsData';

export interface AnalyticsFilterOptions {
  source: 'all' | 'saved_only' | 'system_history';
  timeRangeDays: number; // 7, 14, 30, or 365
  ruleTypeFilter?: TacticalRuleType | 'ALL';
  bankersOnly?: boolean;
}

/**
 * Combine historical backtested slips with user's active/saved slips
 */
export function getAllMergedSlips(userSavedSlips: BetSlip[]): BetSlip[] {
  // Merge historical backtests with user's saved slips (avoid duplicate IDs)
  const existingIds = new Set(userSavedSlips.map(s => s.id));
  const backtestsToAdd = HISTORICAL_SETTLED_SLIPS.filter(s => !existingIds.has(s.id));
  return [...userSavedSlips, ...backtestsToAdd];
}

/**
 * Filter slips based on options
 */
export function filterSlips(slips: BetSlip[], options: AnalyticsFilterOptions): BetSlip[] {
  const now = new Date().getTime();
  const timeLimitMs = options.timeRangeDays * 24 * 60 * 60 * 1000;

  return slips.filter(slip => {
    // Source filter
    if (options.source === 'saved_only' && slip.isBacktestRecord) return false;
    if (options.source === 'system_history' && !slip.isBacktestRecord) return false;

    // Time filter
    const slipTime = new Date(slip.settledAt || slip.createdAt).getTime();
    if (now - slipTime > timeLimitMs && options.timeRangeDays < 365) {
      return false;
    }

    // Bankers only filter
    if (options.bankersOnly) {
      const hasBanker = slip.selections.some(s => s.confidence > 85);
      if (!hasBanker) return false;
    }

    // Rule filter
    if (options.ruleTypeFilter && options.ruleTypeFilter !== 'ALL') {
      const matchesRule = slip.selections.some(s => s.ruleType === options.ruleTypeFilter);
      if (!matchesRule) return false;
    }

    return true;
  });
}

/**
 * Compute high-level summary KPIs
 */
export function computeOverallSummary(slips: BetSlip[]): OverallAnalyticsSummary {
  const settledSlips = slips.filter(s => s.status === 'won' || s.status === 'lost');
  const wonSlips = settledSlips.filter(s => s.status === 'won');
  const lostSlips = settledSlips.filter(s => s.status === 'lost');
  const pendingSlips = slips.filter(s => s.status === 'pending');

  let totalStaked = 0;
  let totalReturned = 0;
  let totalLegs = 0;
  let wonLegs = 0;
  let lostLegs = 0;

  let bankersTotal = 0;
  let bankersWon = 0;

  let totalOddsSum = 0;
  let currentStreak = 0;
  let bestWinningStreak = 0;
  let tempStreak = 0;

  // Chronological order for streak calculation
  const sortedSlips = [...settledSlips].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  sortedSlips.forEach(slip => {
    totalStaked += slip.stake;
    if (slip.status === 'won') {
      totalReturned += slip.potentialPayout;
      tempStreak += 1;
      if (tempStreak > bestWinningStreak) bestWinningStreak = tempStreak;
    } else {
      tempStreak = 0;
    }
    totalOddsSum += slip.totalOdds;

    // Check legs
    slip.selections.forEach(sel => {
      totalLegs += 1;
      const legWon = sel.status === 'won' || (slip.status === 'won' && sel.status !== 'lost');
      if (legWon) wonLegs += 1;
      else if (sel.status === 'lost' || slip.status === 'lost') lostLegs += 1;

      // Banker legs
      if (sel.confidence > 85) {
        bankersTotal += 1;
        if (legWon) bankersWon += 1;
      }
    });
  });

  currentStreak = tempStreak;
  const netProfit = totalReturned - totalStaked;
  const roiPct = totalStaked > 0 ? Math.round((netProfit / totalStaked) * 1000) / 10 : 0;
  const slipWinRatePct = settledSlips.length > 0 ? Math.round((wonSlips.length / settledSlips.length) * 1000) / 10 : 0;
  const legWinRatePct = totalLegs > 0 ? Math.round((wonLegs / totalLegs) * 1000) / 10 : 0;
  const bankersWinRatePct = bankersTotal > 0 ? Math.round((bankersWon / bankersTotal) * 1000) / 10 : 0;
  const avgOdds = settledSlips.length > 0 ? Math.round((totalOddsSum / settledSlips.length) * 100) / 100 : 0;

  return {
    totalSlips: slips.length,
    wonSlips: wonSlips.length,
    lostSlips: lostSlips.length,
    pendingSlips: pendingSlips.length,
    slipWinRatePct,
    totalLegs,
    wonLegs,
    lostLegs,
    legWinRatePct,
    totalStaked,
    totalReturned,
    netProfit: Math.round(netProfit * 100) / 100,
    roiPct,
    bankersTotal,
    bankersWon,
    bankersWinRatePct,
    avgOdds,
    bestWinningStreak,
    currentStreak,
  };
}

/**
 * Compute performance breakdown by Tactical Strategy Rule
 */
export function computeStrategyPerformance(slips: BetSlip[]): StrategyPerformanceStat[] {
  const rulesMap: Record<TacticalRuleType, {
    name: string;
    description: string;
    total: number;
    won: number;
    lost: number;
    oddsSum: number;
    profitUnits: number;
    color: string;
  }> = {
    AWAY_STRONG_VS_ATTACKING: {
      name: 'Away Strong vs Attacking',
      description: 'Rule 1: Away Dominant vs High-Line Attackers (X2 + BTTS / Over 1.5)',
      total: 0,
      won: 0,
      lost: 0,
      oddsSum: 0,
      profitUnits: 0,
      color: '#f43f5e', // rose-500
    },
    AWAY_STRONG_VS_STRONG: {
      name: 'Away Strong vs Strong',
      description: 'Rule 2: Away Strong vs Midfield Block (X2 + Over 1.5 / Zero-Risk Shield)',
      total: 0,
      won: 0,
      lost: 0,
      oddsSum: 0,
      profitUnits: 0,
      color: '#f59e0b', // amber-500
    },
    AWAY_STRONG_VS_WEAK: {
      name: 'Away Strong vs Weak',
      description: 'Rule 3: Away Giant vs Relegation Candidate (Away Win / X2 + Over 1.5)',
      total: 0,
      won: 0,
      lost: 0,
      oddsSum: 0,
      profitUnits: 0,
      color: '#38bdf8', // sky-400
    },
    HOME_STRONG_DOMINANCE: {
      name: 'Home Strong Dominance',
      description: 'Rule 4: Home Fort Dominance vs Fatigued / Lower Tier (1 / 1X & Over 1.5)',
      total: 0,
      won: 0,
      lost: 0,
      oddsSum: 0,
      profitUnits: 0,
      color: '#10b981', // emerald-500
    },
    BALANCED_GOAL_FEST: {
      name: 'Balanced Goal Fest',
      description: 'Rule 5: High-scoring balanced matchup (Over 2.5 & BTTS)',
      total: 0,
      won: 0,
      lost: 0,
      oddsSum: 0,
      profitUnits: 0,
      color: '#a855f7', // purple-500
    },
    DEFENSIVE_TACTICAL_TIE: {
      name: 'Defensive Tactical Tie',
      description: 'Rule 6: Low-scoring stalemate defensive clash (Under 2.5 / 1X)',
      total: 0,
      won: 0,
      lost: 0,
      oddsSum: 0,
      profitUnits: 0,
      color: '#64748b', // slate-500
    },
    CUSTOM_AI_TACTICAL: {
      name: 'Custom AI Tactical',
      description: 'AI-assisted custom tactical parameter analysis',
      total: 0,
      won: 0,
      lost: 0,
      oddsSum: 0,
      profitUnits: 0,
      color: '#6366f1', // indigo-500
    },
  };

  slips.forEach(slip => {
    slip.selections.forEach(sel => {
      const entry = rulesMap[sel.ruleType];
      if (entry) {
        entry.total += 1;
        entry.oddsSum += sel.odds;
        const isWon = sel.status === 'won' || (slip.status === 'won' && sel.status !== 'lost');
        if (isWon) {
          entry.won += 1;
          entry.profitUnits += (sel.odds - 1);
        } else if (sel.status === 'lost' || slip.status === 'lost') {
          entry.lost += 1;
          entry.profitUnits -= 1;
        }
      }
    });
  });

  return Object.entries(rulesMap).map(([key, data]) => {
    const winRate = data.total > 0 ? Math.round((data.won / data.total) * 1000) / 10 : 0;
    const avgOdds = data.total > 0 ? Math.round((data.oddsSum / data.total) * 100) / 100 : 0;
    const roiPct = data.total > 0 ? Math.round((data.profitUnits / data.total) * 1000) / 10 : 0;

    return {
      ruleType: key as TacticalRuleType,
      name: data.name,
      description: data.description,
      totalPicks: data.total,
      wonPicks: data.won,
      lostPicks: data.lost,
      winRatePct: winRate,
      avgOdds,
      profitUnits: Math.round(data.profitUnits * 100) / 100,
      roiPct,
      color: data.color,
    };
  });
}

/**
 * Compute performance breakdown by Market Type
 */
export function computeMarketPerformance(slips: BetSlip[]): MarketPerformanceStat[] {
  const marketMap: Record<string, { label: string; total: number; won: number; oddsSum: number; profit: number }> = {
    'Double Chance & Goals': { label: 'Double Chance & Goals (X2 / 1X & O1.5)', total: 0, won: 0, oddsSum: 0, profit: 0 },
    'Both Teams To Score': { label: 'Both Teams To Score (BTTS Yes)', total: 0, won: 0, oddsSum: 0, profit: 0 },
    'Double Chance': { label: 'Straight Double Chance (1X / X2)', total: 0, won: 0, oddsSum: 0, profit: 0 },
    'Goals': { label: 'Totals (Over 1.5 / Over 2.5)', total: 0, won: 0, oddsSum: 0, profit: 0 },
    'Home Dominance': { label: 'Home Dominance (1 / 1X)', total: 0, won: 0, oddsSum: 0, profit: 0 },
  };

  slips.forEach(slip => {
    slip.selections.forEach(sel => {
      let key = 'Double Chance & Goals';
      const mType = sel.marketType.toLowerCase();
      const selText = sel.selection.toLowerCase();

      if (mType.includes('btts') || selText.includes('btts')) {
        key = 'Both Teams To Score';
      } else if (selText.includes('over 2.5') || selText.includes('over 1.5') && !selText.includes('win/draw')) {
        key = 'Goals';
      } else if (selText.includes('home') || mType.includes('home')) {
        key = 'Home Dominance';
      } else if (selText === 'x2' || selText === '1x' || selText.includes('double chance')) {
        key = 'Double Chance';
      }

      if (!marketMap[key]) {
        marketMap[key] = { label: key, total: 0, won: 0, oddsSum: 0, profit: 0 };
      }

      const m = marketMap[key];
      m.total += 1;
      m.oddsSum += sel.odds;

      const isWon = sel.status === 'won' || (slip.status === 'won' && sel.status !== 'lost');
      if (isWon) {
        m.won += 1;
        m.profit += (sel.odds - 1);
      } else if (sel.status === 'lost' || slip.status === 'lost') {
        m.profit -= 1;
      }
    });
  });

  return Object.entries(marketMap).map(([market, data]) => ({
    market,
    label: data.label,
    totalPicks: data.total,
    wonPicks: data.won,
    winRatePct: data.total > 0 ? Math.round((data.won / data.total) * 1000) / 10 : 0,
    avgOdds: data.total > 0 ? Math.round((data.oddsSum / data.total) * 100) / 100 : 0,
    profitUnits: Math.round(data.profit * 100) / 100,
  }));
}

/**
 * Compute performance by Confidence Tiers & Bankers
 */
export function computeConfidenceTierStats(slips: BetSlip[]): ConfidenceTierStat[] {
  const tiers: ConfidenceTierStat[] = [
    {
      tier: 'banker',
      rangeLabel: '⭐ Bankers (>85% Confidence)',
      minConfidence: 86,
      maxConfidence: 100,
      totalPicks: 0,
      wonPicks: 0,
      winRatePct: 0,
      expectedHitRatePct: 89.5,
      avgOdds: 1.46,
      isBankerTier: true,
    },
    {
      tier: 'high',
      rangeLabel: 'High Confidence (80% - 85%)',
      minConfidence: 80,
      maxConfidence: 85,
      totalPicks: 0,
      wonPicks: 0,
      winRatePct: 0,
      expectedHitRatePct: 82.0,
      avgOdds: 1.64,
      isBankerTier: false,
    },
    {
      tier: 'moderate',
      rangeLabel: 'Value / Moderate (70% - 79%)',
      minConfidence: 70,
      maxConfidence: 79,
      totalPicks: 0,
      wonPicks: 0,
      winRatePct: 0,
      expectedHitRatePct: 74.0,
      avgOdds: 1.92,
      isBankerTier: false,
    },
  ];

  slips.forEach(slip => {
    slip.selections.forEach(sel => {
      const conf = sel.confidence;
      const targetTier = tiers.find(t => conf >= t.minConfidence && conf <= t.maxConfidence);
      if (targetTier) {
        targetTier.totalPicks += 1;
        const isWon = sel.status === 'won' || (slip.status === 'won' && sel.status !== 'lost');
        if (isWon) targetTier.wonPicks += 1;
      }
    });
  });

  return tiers.map(t => ({
    ...t,
    winRatePct: t.totalPicks > 0 ? Math.round((t.wonPicks / t.totalPicks) * 1000) / 10 : 0,
  }));
}

/**
 * Compute performance timeline for growth and hit rate curves
 */
export function computeTimelineData(slips: BetSlip[]): TimelineDataPoint[] {
  const settledSlips = slips.filter(s => s.status === 'won' || s.status === 'lost');
  
  // Group by date
  const dateMap: Record<string, {
    slips: BetSlip[];
    profit: number;
    wonSlips: number;
    legsTotal: number;
    legsWon: number;
    bankersTotal: number;
    bankersWon: number;
  }> = {};

  settledSlips.forEach(slip => {
    const rawDate = slip.settledAt || slip.createdAt;
    const dateKey = rawDate.split('T')[0];
    
    if (!dateMap[dateKey]) {
      dateMap[dateKey] = {
        slips: [],
        profit: 0,
        wonSlips: 0,
        legsTotal: 0,
        legsWon: 0,
        bankersTotal: 0,
        bankersWon: 0,
      };
    }

    const d = dateMap[dateKey];
    d.slips.push(slip);
    if (slip.status === 'won') {
      d.wonSlips += 1;
      d.profit += (slip.potentialPayout - slip.stake);
    } else {
      d.profit -= slip.stake;
    }

    slip.selections.forEach(sel => {
      d.legsTotal += 1;
      const legWon = sel.status === 'won' || (slip.status === 'won' && sel.status !== 'lost');
      if (legWon) d.legsWon += 1;
      if (sel.confidence > 85) {
        d.bankersTotal += 1;
        if (legWon) d.bankersWon += 1;
      }
    });
  });

  const sortedDates = Object.keys(dateMap).sort();
  let cumulativeProfit = 0;

  return sortedDates.map(dateKey => {
    const d = dateMap[dateKey];
    cumulativeProfit += d.profit;

    const winRate = d.slips.length > 0 ? Math.round((d.wonSlips / d.slips.length) * 1000) / 10 : 0;
    const legWinRate = d.legsTotal > 0 ? Math.round((d.legsWon / d.legsTotal) * 1000) / 10 : 0;
    const bankerRate = d.bankersTotal > 0 ? Math.round((d.bankersWon / d.bankersTotal) * 1000) / 10 : 0;

    const parts = dateKey.split('-');
    const displayDate = parts.length === 3 ? `${parts[1]}/${parts[2]}` : dateKey;

    return {
      date: dateKey,
      displayDate,
      slipsSettled: d.slips.length,
      wonSlips: d.wonSlips,
      winRatePct: winRate,
      legsWinRatePct: legWinRate,
      dailyProfit: Math.round(d.profit * 100) / 100,
      cumulativeProfit: Math.round(cumulativeProfit * 100) / 100,
      bankerWinRatePct: bankerRate,
    };
  });
}

/**
 * Simulate or Settle a pending slip with match results
 */
export function settleSlipSimulated(
  slip: BetSlip,
  outcome: 'auto' | 'force_win' | 'force_loss' = 'auto'
): BetSlip {
  const updatedSelections = slip.selections.map(sel => {
    let won = false;
    if (outcome === 'force_win') {
      won = true;
    } else if (outcome === 'force_loss') {
      won = false;
    } else {
      // Deterministic simulation based on probability and confidence
      const roll = Math.random() * 100;
      won = roll <= (sel.probability * 0.95);
    }

    let score = '2 - 1';
    if (sel.selection.toLowerCase().includes('barcelona')) score = won ? '1 - 3' : '1 - 0';
    else if (sel.selection.toLowerCase().includes('real madrid')) score = won ? '0 - 2' : '1 - 1';
    else if (sel.selection.toLowerCase().includes('man city')) score = won ? '1 - 3' : '0 - 0';
    else if (sel.selection.toLowerCase().includes('bayer')) score = won ? '2 - 3' : '1 - 0';
    else score = won ? '1 - 2' : '1 - 0';

    return {
      ...sel,
      status: won ? ('won' as const) : ('lost' as const),
      actualScore: score,
      actualOutcome: won ? 'Tactical prediction fulfilled' : 'Match upset or condition failed',
      settledAt: new Date().toISOString(),
    };
  });

  const allWon = updatedSelections.every(s => s.status === 'won');
  const legsWonCount = updatedSelections.filter(s => s.status === 'won').length;
  const legsLostCount = updatedSelections.length - legsWonCount;

  return {
    ...slip,
    selections: updatedSelections,
    status: allWon ? 'won' : 'lost',
    settledAt: new Date().toISOString(),
    legsWon: legsWonCount,
    legsLost: legsLostCount,
    profit: allWon ? (slip.potentialPayout - slip.stake) : -slip.stake,
  };
}
