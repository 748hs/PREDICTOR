import { MatchFixture } from '../types';

/**
 * Format a single match for quick copying
 */
export function formatSingleMatchText(match: MatchFixture): string {
  const { homeTeam, awayTeam, tacticalAnalysis, odds, goalPrediction } = match;
  
  const homeInjuries = homeTeam.injuries?.map(i => `${i.name} (${i.injuryType})`).join(', ') || 'None reported';
  const awayInjuries = awayTeam.injuries?.map(i => `${i.name} (${i.injuryType})`).join(', ') || 'None reported';
  const homeFormation = homeTeam.formation?.shape || '4-3-3';
  const awayFormation = awayTeam.formation?.shape || '4-3-3';

  const o15Prob = goalPrediction?.over15ProbabilityPct || Math.round(homeTeam.over15RatePct * 0.9);
  const o25Prob = goalPrediction?.over25ProbabilityPct || Math.round(homeTeam.over25RatePct * 0.9);
  const bttsProb = goalPrediction?.bttsProbabilityPct || Math.round(homeTeam.bttsRatePct * 0.9);
  const isBanker = tacticalAnalysis.confidenceScore > 85;

  return `⚽ ${match.league.toUpperCase()} | ${homeTeam.name} vs ${awayTeam.name}${isBanker ? ' [⭐ BANKER PICK]' : ''}
📅 Date & Time: ${match.matchDate} at ${match.matchTime}
📍 Venue: ${match.venue}
🎯 Tactical Prediction: ${tacticalAnalysis.recommendedSelection} (@${tacticalAnalysis.odds.toFixed(2)})${isBanker ? ' ⭐ (BANKER)' : ''}
📊 Rule Applied: ${tacticalAnalysis.ruleTitle}
🔥 Confidence: ${tacticalAnalysis.confidenceScore}% (Probability: ${tacticalAnalysis.probability}%)${isBanker ? ' - HIGH PROBABILITY BANKER' : ''}
🔢 Expected Goals: ${goalPrediction ? `${goalPrediction.homeExpectedGoals.toFixed(1)} - ${goalPrediction.awayExpectedGoals.toFixed(1)} (Total: ${goalPrediction.expectedTotalGoals.toFixed(1)})` : 'N/A'}
📈 Goal Probabilities: Over 1.5 (${o15Prob}%) | Over 2.5 (${o25Prob}%) | BTTS (${bttsProb}%)
🛡️ Formations: ${homeTeam.shortName} (${homeFormation}) vs ${awayTeam.shortName} (${awayFormation})
⭐ Key Stars: ${homeTeam.keyPlayers?.[0]?.name || homeTeam.shortName} vs ${awayTeam.keyPlayers?.[0]?.name || awayTeam.shortName}
🏥 Key Absences: [${homeTeam.shortName}: ${homeInjuries}] | [${awayTeam.shortName}: ${awayInjuries}]
💰 Main Market Odds: Home: ${odds.homeWin.toFixed(2)} | Draw: ${odds.draw.toFixed(2)} | Away: ${odds.awayWin.toFixed(2)} | Over 1.5: ${odds.over15Goals.toFixed(2)} | Over 2.5: ${odds.over25Goals.toFixed(2)} | BTTS: ${odds.bttsYes.toFixed(2)}
💡 Summary: ${tacticalAnalysis.reasoning}`;
}

/**
 * Formats matches with ONLY the team names and both predictions (Primary & Alternative/Secondary)
 * Exactly matching the user's requirement: "When I copy it should only copy the names of teams and both predictions only."
 */
export function formatTeamsAndBothPredictionsOnly(matches: MatchFixture[]): string {
  if (matches.length === 0) return 'No matches selected.';

  return matches.map((m) => {
    const pred1 = m.tacticalAnalysis.recommendedSelection;
    const pred2 = m.tacticalAnalysis.alternativeSafeMarket
      ? `${m.tacticalAnalysis.alternativeSafeMarket.selection} (Predicted Score: ${m.tacticalAnalysis.predictedScore})`
      : `Score: ${m.tacticalAnalysis.predictedScore} (${m.goalPrediction?.bttsProbabilityPct && m.goalPrediction.bttsProbabilityPct >= 50 ? 'BTTS Yes' : 'BTTS No'})`;

    return `${m.homeTeam.name} vs ${m.awayTeam.name}\nPrediction 1: ${pred1}\nPrediction 2: ${pred2}`;
  }).join('\n\n');
}

/**
 * Single-line compact version of teams and both predictions
 */
export function formatTeamsAndBothPredictionsCompact(matches: MatchFixture[]): string {
  if (matches.length === 0) return 'No matches selected.';

  return matches.map((m) => {
    const pred1 = m.tacticalAnalysis.recommendedSelection;
    const pred2 = m.tacticalAnalysis.alternativeSafeMarket
      ? m.tacticalAnalysis.alternativeSafeMarket.selection
      : `Score ${m.tacticalAnalysis.predictedScore}`;

    return `${m.homeTeam.name} vs ${m.awayTeam.name} | Pick 1: ${pred1} | Pick 2: ${pred2}`;
  }).join('\n');
}

/**
 * Format a list of matches into various user-friendly formats
 */
export function formatMatchList(
  matches: MatchFixture[],
  format: 'detailed' | 'simple_slip' | 'teams_and_both_predictions_only' | 'teams_and_both_predictions_compact' | 'csv' | 'markdown' | 'json' = 'teams_and_both_predictions_only'
): string {
  if (matches.length === 0) return 'No matches selected.';

  if (format === 'teams_and_both_predictions_only') {
    return formatTeamsAndBothPredictionsOnly(matches);
  }

  if (format === 'teams_and_both_predictions_compact') {
    return formatTeamsAndBothPredictionsCompact(matches);
  }

  if (format === 'simple_slip') {
    let totalOdds = 1;
    const lines = matches.map((m, idx) => {
      const odds = m.tacticalAnalysis.odds;
      totalOdds *= odds;
      return `${idx + 1}. ${m.homeTeam.shortName} vs ${m.awayTeam.shortName} → ${m.tacticalAnalysis.recommendedSelection} (@${odds.toFixed(2)}) [${m.matchDate} ${m.matchTime}]`;
    });

    return `🎫 TACTICSLIP BET SELECTIONS (${matches.length} Matches)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${lines.join('\n')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 Combined Total Odds: ${totalOdds.toFixed(2)}x
📅 Generated on: ${new Date().toLocaleString()}
🎯 Analyzed with Tactical Rules Engine`;
  }

  if (format === 'detailed') {
    let totalOdds = 1;
    matches.forEach(m => { totalOdds *= m.tacticalAnalysis.odds; });

    const matchBlocks = matches.map((m, idx) => {
      const homeForm = m.homeTeam.formation?.shape || '4-3-3';
      const awayForm = m.awayTeam.formation?.shape || '4-3-3';
      const o15 = m.goalPrediction?.over15ProbabilityPct || Math.round(m.homeTeam.over15RatePct * 0.9);
      const o25 = m.goalPrediction?.over25ProbabilityPct || Math.round(m.homeTeam.over25RatePct * 0.9);
      const btts = m.goalPrediction?.bttsProbabilityPct || Math.round(m.homeTeam.bttsRatePct * 0.9);

      return `[Match ${idx + 1}/${matches.length}] ${m.homeTeam.name} vs ${m.awayTeam.name}
🏆 League: ${m.league} | 📅 ${m.matchDate} ${m.matchTime} | 📍 ${m.venue}
🎯 Recommended Tip: ${m.tacticalAnalysis.recommendedSelection}
💰 Odds: ${m.tacticalAnalysis.odds.toFixed(2)}x | Confidence: ${m.tacticalAnalysis.confidenceScore}% (Prob: ${m.tacticalAnalysis.probability}%)
📊 Tactical Logic: ${m.tacticalAnalysis.ruleTitle}
📈 Lineups & Formations: ${m.homeTeam.shortName} (${homeForm}) vs ${m.awayTeam.shortName} (${awayForm})
⭐ Key Players: ${m.homeTeam.keyPlayers?.map(p => p.name).slice(0, 2).join(', ')} vs ${m.awayTeam.keyPlayers?.map(p => p.name).slice(0, 2).join(', ')}
⚽ Goals Forecast: Over 1.5 (${o15}%) | Over 2.5 (${o25}%) | BTTS (${btts}%)
💡 Key Insights: ${m.tacticalAnalysis.reasoning}`;
    });

    return `⚽ TACTICAL MATCH PREDICTIONS & PICKS (${matches.length} FIXTURES)
Generated: ${new Date().toLocaleString()}
Cumulative Odds: ${totalOdds.toFixed(2)}x
============================================================

${matchBlocks.join('\n\n------------------------------------------------------------\n\n')}

============================================================
All tactical evaluations are computed using team ratings, starting lineups, star player forms, and risk-management principles.`;
  }

  if (format === 'markdown') {
    let md = `# Tactical Match Predictions (${matches.length} Games)\n\n`;
    md += `*Generated: ${new Date().toLocaleString()}*\n\n`;
    md += `| Date & Time | Match | League | Tactical Selection | Odds | Confidence | Over 1.5% | BTTS% |\n`;
    md += `| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: |\n`;

    matches.forEach(m => {
      const o15 = m.goalPrediction?.over15ProbabilityPct || Math.round(m.homeTeam.over15RatePct * 0.9);
      const btts = m.goalPrediction?.bttsProbabilityPct || Math.round(m.homeTeam.bttsRatePct * 0.9);
      md += `| ${m.matchDate} ${m.matchTime} | **${m.homeTeam.shortName} vs ${m.awayTeam.shortName}** | ${m.league} | **${m.tacticalAnalysis.recommendedSelection}** | ${m.tacticalAnalysis.odds.toFixed(2)} | ${m.tacticalAnalysis.confidenceScore}% | ${o15}% | ${btts}% |\n`;
    });

    return md;
  }

  if (format === 'csv') {
    const headers = [
      'Match ID',
      'Date',
      'Time',
      'League',
      'Home Team',
      'Away Team',
      'Recommended Selection',
      'Market',
      'Odds',
      'Confidence %',
      'Applied Rule',
      'Home Formation',
      'Away Formation',
      'Over 1.5 %',
      'Over 2.5 %',
      'BTTS %',
      'Home Win Odds',
      'Draw Odds',
      'Away Win Odds',
      'Venue'
    ];

    const escapeCsv = (str: string | number) => {
      const val = String(str || '').replace(/"/g, '""');
      return `"${val}"`;
    };

    const rows = matches.map(m => {
      const homeForm = m.homeTeam.formation?.shape || '4-3-3';
      const awayForm = m.awayTeam.formation?.shape || '4-3-3';
      const o15 = m.goalPrediction?.over15ProbabilityPct || Math.round(m.homeTeam.over15RatePct * 0.9);
      const o25 = m.goalPrediction?.over25ProbabilityPct || Math.round(m.homeTeam.over25RatePct * 0.9);
      const btts = m.goalPrediction?.bttsProbabilityPct || Math.round(m.homeTeam.bttsRatePct * 0.9);

      return [
        escapeCsv(m.id),
        escapeCsv(m.matchDate),
        escapeCsv(m.matchTime),
        escapeCsv(m.league),
        escapeCsv(m.homeTeam.name),
        escapeCsv(m.awayTeam.name),
        escapeCsv(m.tacticalAnalysis.recommendedSelection),
        escapeCsv(m.tacticalAnalysis.recommendedMarket),
        escapeCsv(m.tacticalAnalysis.odds),
        escapeCsv(m.tacticalAnalysis.confidenceScore),
        escapeCsv(m.tacticalAnalysis.ruleTitle),
        escapeCsv(homeForm),
        escapeCsv(awayForm),
        escapeCsv(o15),
        escapeCsv(o25),
        escapeCsv(btts),
        escapeCsv(m.odds.homeWin),
        escapeCsv(m.odds.draw),
        escapeCsv(m.odds.awayWin),
        escapeCsv(m.venue)
      ].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  }

  if (format === 'json') {
    const sanitized = matches.map(m => {
      const homeForm = m.homeTeam.formation?.shape || '4-3-3';
      const awayForm = m.awayTeam.formation?.shape || '4-3-3';
      const o15 = m.goalPrediction?.over15ProbabilityPct || Math.round(m.homeTeam.over15RatePct * 0.9);
      const o25 = m.goalPrediction?.over25ProbabilityPct || Math.round(m.homeTeam.over25RatePct * 0.9);
      const btts = m.goalPrediction?.bttsProbabilityPct || Math.round(m.homeTeam.bttsRatePct * 0.9);

      return {
        id: m.id,
        date: m.matchDate,
        time: m.matchTime,
        league: m.league,
        homeTeam: m.homeTeam.name,
        awayTeam: m.awayTeam.name,
        recommendedTip: {
          selection: m.tacticalAnalysis.recommendedSelection,
          market: m.tacticalAnalysis.recommendedMarket,
          odds: m.tacticalAnalysis.odds,
          confidence: m.tacticalAnalysis.confidenceScore,
          rule: m.tacticalAnalysis.ruleTitle
        },
        lineups: {
          homeFormation: homeForm,
          awayFormation: awayForm
        },
        goalProbabilities: {
          over15Pct: o15,
          over25Pct: o25,
          bttsPct: btts
        },
        odds: m.odds
      };
    });

    return JSON.stringify(sanitized, null, 2);
  }

  return '';
}

/**
 * Universal clipboard copy helper with fallback
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    // Fallback below
  }

  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    return false;
  }
}

/**
 * Helper to trigger browser file download
 */
export function downloadTextAsFile(content: string, filename: string, mimeType: string = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
