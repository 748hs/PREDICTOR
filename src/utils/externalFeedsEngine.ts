import { MatchFixture, ExternalMatchFeeds, FlashscoreMatchLiveFeed, BookmakerOddsLine, FlashscoreCommentaryItem } from '../types';

/**
 * Generates realistic Flashscore Live Match Feed data
 * based on match state, ratings, and events
 */
export function generateFlashscoreFeed(match: MatchFixture): FlashscoreMatchLiveFeed {
  const isLive = match.status === 'live';
  const isHalftime = match.status === 'halftime';
  const isFinished = match.status === 'finished';
  
  const currentMinute = match.liveMinute ?? match.liveScore?.minute ?? (isFinished ? 90 : isLive ? 34 : 0);
  const homeScore = match.liveScore?.home ?? (isFinished ? 2 : 0);
  const awayScore = match.liveScore?.away ?? (isFinished ? 1 : 0);

  // Dynamic possession calculation from team ratings
  const attackDiff = match.homeTeam.attackRating - match.awayTeam.attackRating;
  const midfieldDiff = match.homeTeam.midfieldRating - match.awayTeam.midfieldRating;
  const homeBasePoss = 50 + Math.round((midfieldDiff + attackDiff) * 0.3) + 2; // +2 for home advantage
  const homePossession = Math.min(74, Math.max(26, homeBasePoss));
  const awayPossession = 100 - homePossession;

  // Expected goals based on score and minutes
  const xGHome = Number((homeScore * 0.72 + (currentMinute / 90) * 0.65 + (match.homeTeam.attackRating / 100) * 0.4).toFixed(2));
  const xGAway = Number((awayScore * 0.68 + (currentMinute / 90) * 0.58 + (match.awayTeam.attackRating / 100) * 0.4).toFixed(2));

  // Realistic shots and dangerous attacks
  const minuteRatio = Math.max(0.1, currentMinute / 90);
  const homeTotalShots = Math.max(homeScore, Math.round((6 + (match.homeTeam.attackRating - 70) * 0.3) * minuteRatio));
  const awayTotalShots = Math.max(awayScore, Math.round((5 + (match.awayTeam.attackRating - 70) * 0.3) * minuteRatio));
  const homeShotsOnTarget = Math.max(homeScore, Math.round(homeTotalShots * 0.45));
  const awayShotsOnTarget = Math.max(awayScore, Math.round(awayTotalShots * 0.42));

  const homeDangerousAttacks = Math.round(homePossession * 0.85 * minuteRatio * 1.6);
  const awayDangerousAttacks = Math.round(awayPossession * 0.82 * minuteRatio * 1.6);

  const homeCorners = Math.round(3 * minuteRatio + (homeDangerousAttacks * 0.08));
  const awayCorners = Math.round(2 * minuteRatio + (awayDangerousAttacks * 0.08));

  const homeFouls = Math.round(5 * minuteRatio + 3);
  const awayFouls = Math.round(6 * minuteRatio + 4);

  const homeYellows = match.homeTeam.suspensions?.length ? 2 : Math.min(4, Math.floor(homeFouls / 4));
  const awayYellows = match.awayTeam.suspensions?.length ? 2 : Math.min(4, Math.floor(awayFouls / 4));
  const homeReds = 0;
  const awayReds = 0;

  // Flashscore chronological live commentary
  const commentary: FlashscoreCommentaryItem[] = [];

  if (currentMinute >= 1) {
    commentary.push({
      minute: 1,
      timeDisplay: "1'",
      type: 'comment',
      text: `Kick-off at ${match.venue}! Referee signals the start of the match.`
    });
  }

  if (currentMinute >= 12) {
    commentary.push({
      minute: 12,
      timeDisplay: "12'",
      type: 'chance',
      team: 'home',
      player: match.homeTeam.keyPlayers[0]?.name || 'Attacker',
      text: `${match.homeTeam.keyPlayers[0]?.name || 'Home forward'} unleashes a dangerous shot from inside the box, deflected out for a corner.`
    });
  }

  // Add goal events from live events or simulated
  if (match.liveEvents && match.liveEvents.length > 0) {
    match.liveEvents.forEach(evt => {
      commentary.push({
        minute: evt.minute,
        timeDisplay: `${evt.minute}'`,
        type: evt.type === 'goal' ? 'goal' : evt.type === 'yellow_card' ? 'card' : evt.type === 'red_card' ? 'card' : 'sub',
        team: evt.team === 'home' ? 'home' : 'away',
        player: evt.playerName,
        text: evt.type === 'goal'
          ? `⚽ GOAL! ${evt.playerName} finishes with composure! (${evt.team === 'home' ? match.homeTeam.shortName : match.awayTeam.shortName})`
          : evt.type === 'yellow_card'
          ? `🟨 Yellow Card shown to ${evt.playerName} after a reckless sliding tackle.`
          : `${evt.description || 'Match event recorded'}`
      });
    });
  } else if (homeScore > 0 && currentMinute >= 23) {
    commentary.push({
      minute: 23,
      timeDisplay: "23'",
      type: 'goal',
      team: 'home',
      player: match.homeTeam.keyPlayers[0]?.name || `${match.homeTeam.shortName} Striker`,
      text: `⚽ GOAL! ${match.homeTeam.keyPlayers[0]?.name || 'Home Striker'} finds the bottom corner with precision! ${homeScore > 1 ? '1-0' : `${homeScore}-0`}`
    });
  }

  if (currentMinute >= 38) {
    commentary.push({
      minute: 38,
      timeDisplay: "38'",
      type: 'var',
      text: `VAR Check completed: No foul in the build-up. Play resumes without delay.`
    });
  }

  if (awayScore > 0 && currentMinute >= 54) {
    commentary.push({
      minute: 54,
      timeDisplay: "54'",
      type: 'goal',
      team: 'away',
      player: match.awayTeam.keyPlayers[0]?.name || `${match.awayTeam.shortName} Star`,
      text: `⚽ GOAL! ${match.awayTeam.keyPlayers[0]?.name || 'Away forward'} strikes on the counter attack to level the score!`
    });
  }

  if (isHalftime) {
    commentary.push({
      minute: 45,
      timeDisplay: "HT",
      type: 'comment',
      text: `Half Time: ${match.homeTeam.shortName} ${homeScore} - ${awayScore} ${match.awayTeam.shortName}. Players head into the tunnel.`
    });
  }

  if (isFinished) {
    commentary.push({
      minute: 90,
      timeDisplay: "FT",
      type: 'comment',
      text: `Full Time whistle blown! Final score: ${match.homeTeam.shortName} ${homeScore} - ${awayScore} ${match.awayTeam.shortName}.`
    });
  }

  // Sort commentary latest first
  commentary.sort((a, b) => b.minute - a.minute);

  return {
    flashscoreMatchId: `fs-${match.id}`,
    source: 'Flashscore.com',
    connectionStatus: isLive ? 'live' : 'connected',
    latencyMs: Math.floor(Math.random() * 12) + 14, // 14ms - 26ms realistic low latency
    lastSynced: new Date().toLocaleTimeString(),
    currentMinute,
    matchPeriod: isFinished ? 'finished' : isHalftime ? 'halftime' : isLive ? (currentMinute > 45 ? '2nd_half' : '1st_half') : 'not_started',
    homeScore,
    awayScore,
    possession: { home: homePossession, away: awayPossession },
    expectedGoals: { home: xGHome, away: xGAway },
    totalShots: { home: homeTotalShots, away: awayTotalShots },
    shotsOnTarget: { home: homeShotsOnTarget, away: awayShotsOnTarget },
    dangerousAttacks: { home: homeDangerousAttacks, away: awayDangerousAttacks },
    cornerKicks: { home: homeCorners, away: awayCorners },
    fouls: { home: homeFouls, away: awayFouls },
    yellowCards: { home: homeYellows, away: awayYellows },
    redCards: { home: homeReds, away: awayReds },
    offsides: { home: Math.round(2 * minuteRatio), away: Math.round(3 * minuteRatio) },
    referee: 'Michael Oliver (ENG)',
    commentary
  };
}

/**
 * Generates Betway sportsbook market lines and compares with Bet365, SportyBet, and 1xBet
 */
export function generateBookmakerOdds(match: MatchFixture): {
  betway: BookmakerOddsLine;
  otherBookmakers: BookmakerOddsLine[];
} {
  const base = match.odds;

  // Betway (Specialized high-margin on favorites, generous Double Chance and Betway Boost specials)
  const betwayHome = Number((base.homeWin * 1.01).toFixed(2));
  const betwayDraw = Number((base.draw * 0.99).toFixed(2));
  const betwayAway = Number((base.awayWin * 1.02).toFixed(2));
  const betwayDCX2 = Number((base.doubleChanceX2 * 1.02).toFixed(2));
  const betwayOver25 = Number((base.over25Goals * 1.01).toFixed(2));
  const betwayBtts = Number((base.bttsYes * 1.02).toFixed(2));

  const betway: BookmakerOddsLine = {
    bookmaker: 'Betway',
    logoColor: '#00A826', // Betway green/black
    payoutRate: 96.4,
    homeWin: betwayHome,
    draw: betwayDraw,
    awayWin: betwayAway,
    doubleChance1X: base.doubleChance1X,
    doubleChanceX2: betwayDCX2,
    doubleChance12: base.doubleChance12,
    over15: base.over15Goals,
    over25: betwayOver25,
    under25: base.under25Goals,
    bttsYes: betwayBtts,
    bttsNo: base.bttsNo,
    boostedSpecials: [
      {
        title: `${match.awayTeam.shortName} or Draw (X2) & Over 1.5 Goals`,
        originalOdds: base.awayWinOrDrawAndOver15,
        boostedOdds: Number((base.awayWinOrDrawAndOver15 * 1.15).toFixed(2)),
        badge: 'BETWAY SUPER BOOST'
      },
      {
        title: `Both Teams To Score & Over 2.5 Goals`,
        originalOdds: Number((base.bttsYes * 1.35).toFixed(2)),
        boostedOdds: Number((base.bttsYes * 1.55).toFixed(2)),
        badge: 'ODDS BOOST'
      }
    ],
    directCode: `BW-${match.id.toUpperCase().slice(0, 6)}`,
    lastUpdated: 'Live synced'
  };

  // Bet365
  const bet365: BookmakerOddsLine = {
    bookmaker: 'Bet365',
    logoColor: '#128059',
    payoutRate: 95.8,
    homeWin: Number((base.homeWin * 0.99).toFixed(2)),
    draw: Number((base.draw * 1.02).toFixed(2)),
    awayWin: Number((base.awayWin * 1.01).toFixed(2)),
    doubleChance1X: Number((base.doubleChance1X * 0.99).toFixed(2)),
    doubleChanceX2: Number((base.doubleChanceX2 * 1.01).toFixed(2)),
    doubleChance12: base.doubleChance12,
    over15: base.over15Goals,
    over25: Number((base.over25Goals * 1.03).toFixed(2)),
    under25: base.under25Goals,
    bttsYes: base.bttsYes,
    bttsNo: base.bttsNo,
    directCode: `B365-${match.id.toUpperCase().slice(0, 5)}`,
    lastUpdated: 'Live synced'
  };

  // SportyBet
  const sportyBet: BookmakerOddsLine = {
    bookmaker: 'SportyBet',
    logoColor: '#E41B23',
    payoutRate: 96.1,
    homeWin: Number((base.homeWin * 1.03).toFixed(2)),
    draw: Number((base.draw * 0.98).toFixed(2)),
    awayWin: Number((base.awayWin * 0.99).toFixed(2)),
    doubleChance1X: base.doubleChance1X,
    doubleChanceX2: Number((base.doubleChanceX2 * 0.99).toFixed(2)),
    doubleChance12: base.doubleChance12,
    over15: base.over15Goals,
    over25: base.over25Goals,
    under25: base.under25Goals,
    bttsYes: Number((base.bttsYes * 1.01).toFixed(2)),
    bttsNo: base.bttsNo,
    directCode: `SB-${match.id.toUpperCase().slice(0, 5)}`,
    lastUpdated: 'Live synced'
  };

  // 1xBet
  const oneXBet: BookmakerOddsLine = {
    bookmaker: '1xBet',
    logoColor: '#1A5689',
    payoutRate: 97.2,
    homeWin: Number((base.homeWin * 1.02).toFixed(2)),
    draw: Number((base.draw * 1.01).toFixed(2)),
    awayWin: Number((base.awayWin * 1.03).toFixed(2)),
    doubleChance1X: base.doubleChance1X,
    doubleChanceX2: Number((base.doubleChanceX2 * 1.03).toFixed(2)),
    doubleChance12: base.doubleChance12,
    over15: Number((base.over15Goals * 1.02).toFixed(2)),
    over25: Number((base.over25Goals * 1.02).toFixed(2)),
    under25: base.under25Goals,
    bttsYes: Number((base.bttsYes * 1.02).toFixed(2)),
    bttsNo: base.bttsNo,
    directCode: `1X-${match.id.toUpperCase().slice(0, 5)}`,
    lastUpdated: 'Live synced'
  };

  return {
    betway,
    otherBookmakers: [bet365, sportyBet, oneXBet]
  };
}

/**
 * Calculates Best Bookmaker Odds & Market Arbitrage Spread
 */
export function getMatchExternalFeeds(match: MatchFixture): ExternalMatchFeeds {
  const flashscore = generateFlashscoreFeed(match);
  const { betway, otherBookmakers } = generateBookmakerOdds(match);
  const allBookies = [betway, ...otherBookmakers];

  // Helper to find highest odd bookmaker
  const findBest = (key: keyof BookmakerOddsLine) => {
    let best = allBookies[0];
    let maxVal = Number(best[key] || 0);

    for (const b of allBookies) {
      const val = Number(b[key] || 0);
      if (val > maxVal) {
        maxVal = val;
        best = b;
      }
    }

    const avg = allBookies.reduce((sum, b) => sum + Number(b[key] || 0), 0) / allBookies.length;
    const diffPct = Number((((maxVal - avg) / avg) * 100).toFixed(1));

    return {
      bookmaker: best.bookmaker,
      odds: maxVal,
      diffPct: Math.max(0, diffPct)
    };
  };

  return {
    matchId: match.id,
    flashscore,
    betway,
    otherBookmakers,
    bestOddsSummary: {
      homeWin: findBest('homeWin'),
      draw: findBest('draw'),
      awayWin: findBest('awayWin'),
      doubleChanceX2: findBest('doubleChanceX2'),
      over25: findBest('over25'),
      bttsYes: findBest('bttsYes')
    }
  };
}
