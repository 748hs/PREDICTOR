import { TeamTactics, StartingPlayer, FormationInfo } from '../types';

export interface FormationShapeCoord {
  role: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  homeCoord: { x: number; y: number };
  awayCoord: { x: number; y: number };
}

export interface ZoneClashAnalysis {
  zoneName: string;
  homePlayers: StartingPlayer[];
  awayPlayers: StartingPlayer[];
  homeRatingAvg: number;
  awayRatingAvg: number;
  advantage: 'home' | 'away' | 'balanced';
  advantagePct: number; // e.g. +8%
  tacticalVerdict: string;
  keyMismatch: string;
}

export interface PositionalDuel {
  id: string;
  duelTitle: string;
  zone: 'Midfield Hub' | 'Home Right / Away Left' | 'Home Left / Away Right' | 'Home Central Box' | 'Away Central Box';
  homePlayer: StartingPlayer;
  awayPlayer: StartingPlayer;
  ratingDiff: number; // home - away
  edge: 'home' | 'away' | 'even';
  tacticalFactor: string;
  bettingAngle: string;
}

export interface TacticalMatchupReport {
  homeFormation: FormationInfo;
  awayFormation: FormationInfo;
  formationClashName: string; // e.g. "4-3-3 vs 4-2-3-1"
  tacticalHeadline: string;
  overallTacticalEdge: 'home' | 'away' | 'even';
  possessionForecast: { homePct: number; awayPct: number };
  transitionAdvantage: { team: 'home' | 'away'; reason: string };
  zoneAnalyses: ZoneClashAnalysis[];
  keyDuels: PositionalDuel[];
  tacticalKeyInsights: string[];
}

export const SUPPORTED_FORMATIONS: Record<string, {
  name: string;
  shape: string;
  philosophy: string;
  strengths: string[];
  weaknesses: string[];
  slots: { position: 'GK' | 'DEF' | 'MID' | 'FWD'; role: string; home: { x: number; y: number }; away: { x: number; y: number } }[];
}> = {
  '4-3-3': {
    name: '4-3-3 Attacking Possession',
    shape: '4-3-3',
    philosophy: 'High defensive line with rapid wide overloads, aggressive counter-pressing & inverted wingers.',
    strengths: ['1v1 Flank Overloads', 'Through-ball penetrations in half-spaces', 'High box presence'],
    weaknesses: ['Space behind high line', 'Susceptible to rapid direct counters'],
    slots: [
      { position: 'GK', role: 'Sweeper Keeper', home: { x: 50, y: 92 }, away: { x: 50, y: 8 } },
      { position: 'DEF', role: 'Inverted Right Back', home: { x: 84, y: 80 }, away: { x: 16, y: 20 } },
      { position: 'DEF', role: 'Covering Centre-Back', home: { x: 62, y: 82 }, away: { x: 38, y: 18 } },
      { position: 'DEF', role: 'Ball-Playing Centre-Back', home: { x: 38, y: 82 }, away: { x: 62, y: 18 } },
      { position: 'DEF', role: 'Attacking Left Back', home: { x: 16, y: 80 }, away: { x: 84, y: 20 } },
      { position: 'MID', role: 'Defensive Anchor / Pivot', home: { x: 50, y: 68 }, away: { x: 50, y: 32 } },
      { position: 'MID', role: 'Right Central Midfielder', home: { x: 68, y: 61 }, away: { x: 32, y: 39 } },
      { position: 'MID', role: 'Advanced Playmaker / 8', home: { x: 32, y: 61 }, away: { x: 68, y: 39 } },
      { position: 'FWD', role: 'Right Winger (1v1 Threat)', home: { x: 84, y: 54 }, away: { x: 16, y: 46 } },
      { position: 'FWD', role: 'Complete Striker', home: { x: 50, y: 52 }, away: { x: 50, y: 48 } },
      { position: 'FWD', role: 'Left Inside Forward', home: { x: 16, y: 54 }, away: { x: 84, y: 46 } },
    ]
  },
  '4-2-3-1': {
    name: '4-2-3-1 Fluid High Press',
    shape: '4-2-3-1',
    philosophy: 'Double pivot protection with a creative Number 10 roaming behind the striker and energetic wide players.',
    strengths: ['Central defensive stability with 2 pivots', 'Creativity between the lines', 'Solid rest defense'],
    weaknesses: ['Can leave striker isolated if wide players drop too deep', 'Fullbacks vulnerable to wing overload'],
    slots: [
      { position: 'GK', role: 'Shot Stopper', home: { x: 50, y: 92 }, away: { x: 50, y: 8 } },
      { position: 'DEF', role: 'Right Full-Back', home: { x: 84, y: 80 }, away: { x: 16, y: 20 } },
      { position: 'DEF', role: 'Centre-Back (Stopper)', home: { x: 62, y: 82 }, away: { x: 38, y: 18 } },
      { position: 'DEF', role: 'Centre-Back (Cover)', home: { x: 38, y: 82 }, away: { x: 62, y: 18 } },
      { position: 'DEF', role: 'Left Full-Back', home: { x: 16, y: 80 }, away: { x: 84, y: 20 } },
      { position: 'MID', role: 'Defensive Midfielder (Ball Winner)', home: { x: 62, y: 69 }, away: { x: 38, y: 31 } },
      { position: 'MID', role: 'Deep-Lying Playmaker', home: { x: 38, y: 69 }, away: { x: 62, y: 31 } },
      { position: 'FWD', role: 'Right Attacking Mid / Winger', home: { x: 82, y: 57 }, away: { x: 18, y: 43 } },
      { position: 'MID', role: 'Central Attacking Mid (10)', home: { x: 50, y: 58 }, away: { x: 50, y: 42 } },
      { position: 'FWD', role: 'Left Attacking Mid / Winger', home: { x: 18, y: 57 }, away: { x: 82, y: 43 } },
      { position: 'FWD', role: 'Lead Centre-Forward', home: { x: 50, y: 52 }, away: { x: 50, y: 48 } },
    ]
  },
  '3-5-2': {
    name: '3-5-2 Wingback Overloads',
    shape: '3-5-2',
    philosophy: 'Dominate central midfield trio with wingbacks providing width, feeding a dynamic two-striker partnership.',
    strengths: ['Numerical superiority in central midfield (3v2)', 'Direct two-striker combination play', 'Solid 5-man defensive rest shape'],
    weaknesses: ['Huge physical demand on wingbacks', 'Space in behind wingbacks on fast counter-attacks'],
    slots: [
      { position: 'GK', role: 'Goalkeeper', home: { x: 50, y: 92 }, away: { x: 50, y: 8 } },
      { position: 'DEF', role: 'Right Centre-Back', home: { x: 74, y: 82 }, away: { x: 26, y: 18 } },
      { position: 'DEF', role: 'Central Sweeper / CB', home: { x: 50, y: 84 }, away: { x: 50, y: 16 } },
      { position: 'DEF', role: 'Left Centre-Back', home: { x: 26, y: 82 }, away: { x: 74, y: 18 } },
      { position: 'MID', role: 'Right Wing-Back', home: { x: 86, y: 64 }, away: { x: 14, y: 36 } },
      { position: 'MID', role: 'Central Defensive Midfielder', home: { x: 50, y: 69 }, away: { x: 50, y: 31 } },
      { position: 'MID', role: 'Box-to-Box Midfielder (Mezzala)', home: { x: 66, y: 62 }, away: { x: 34, y: 38 } },
      { position: 'MID', role: 'Creative Midfielder (Mezzala)', home: { x: 34, y: 62 }, away: { x: 66, y: 38 } },
      { position: 'MID', role: 'Left Wing-Back', home: { x: 14, y: 64 }, away: { x: 86, y: 36 } },
      { position: 'FWD', role: 'Right Forward (Pacy Channel Runner)', home: { x: 62, y: 52 }, away: { x: 38, y: 48 } },
      { position: 'FWD', role: 'Target Striker (Physical Link)', home: { x: 38, y: 52 }, away: { x: 62, y: 48 } },
    ]
  },
  '4-4-2': {
    name: '4-4-2 Structured Compact Flat',
    shape: '4-4-2',
    philosophy: 'Two disciplined banks of four creating compact defensive density, transitioning rapidly into crossing opportunities.',
    strengths: ['Organized defensive spacing', 'Dual striker focal points', 'Direct flank delivery'],
    weaknesses: ['Can be overrun by 3-man midfield shapes in the center', 'Predictable build-up'],
    slots: [
      { position: 'GK', role: 'Goalkeeper', home: { x: 50, y: 92 }, away: { x: 50, y: 8 } },
      { position: 'DEF', role: 'Right Back', home: { x: 84, y: 80 }, away: { x: 16, y: 20 } },
      { position: 'DEF', role: 'Right Centre-Back', home: { x: 62, y: 82 }, away: { x: 38, y: 18 } },
      { position: 'DEF', role: 'Left Centre-Back', home: { x: 38, y: 82 }, away: { x: 62, y: 18 } },
      { position: 'DEF', role: 'Left Back', home: { x: 16, y: 80 }, away: { x: 84, y: 20 } },
      { position: 'MID', role: 'Right Midfielder / Winger', home: { x: 84, y: 63 }, away: { x: 16, y: 37 } },
      { position: 'MID', role: 'Central Midfielder (Destroyer)', home: { x: 60, y: 66 }, away: { x: 40, y: 34 } },
      { position: 'MID', role: 'Central Midfielder (Passer)', home: { x: 40, y: 66 }, away: { x: 60, y: 34 } },
      { position: 'MID', role: 'Left Midfielder / Winger', home: { x: 16, y: 63 }, away: { x: 84, y: 37 } },
      { position: 'FWD', role: 'Right Striker (Poacher)', home: { x: 60, y: 52 }, away: { x: 40, y: 48 } },
      { position: 'FWD', role: 'Left Striker (Target Man)', home: { x: 40, y: 52 }, away: { x: 60, y: 48 } },
    ]
  },
  '3-4-2-1': {
    name: '3-4-2-1 Box Midfield Overload',
    shape: '3-4-2-1',
    philosophy: 'Dominates the half-spaces using twin attacking midfielders behind a lone mobile striker, creating a central 4-man box.',
    strengths: ['Overloads central half-spaces', 'Difficult for opposition backline to pick up twin 10s', 'Aggressive counter-pressing'],
    weaknesses: ['Relies entirely on wingbacks for natural width', 'High defensive physical burden'],
    slots: [
      { position: 'GK', role: 'Sweeper Keeper', home: { x: 50, y: 92 }, away: { x: 50, y: 8 } },
      { position: 'DEF', role: 'Right Centre-Back', home: { x: 74, y: 82 }, away: { x: 26, y: 18 } },
      { position: 'DEF', role: 'Central Centre-Back', home: { x: 50, y: 84 }, away: { x: 50, y: 16 } },
      { position: 'DEF', role: 'Left Centre-Back', home: { x: 26, y: 82 }, away: { x: 74, y: 18 } },
      { position: 'MID', role: 'Right Wing-Back', home: { x: 86, y: 63 }, away: { x: 14, y: 37 } },
      { position: 'MID', role: 'Central Pivot (Right)', home: { x: 60, y: 70 }, away: { x: 40, y: 30 } },
      { position: 'MID', role: 'Central Pivot (Left)', home: { x: 40, y: 70 }, away: { x: 60, y: 30 } },
      { position: 'MID', role: 'Left Wing-Back', home: { x: 14, y: 63 }, away: { x: 86, y: 37 } },
      { position: 'MID', role: 'Right Attacking Mid (Half-Space)', home: { x: 64, y: 57 }, away: { x: 36, y: 43 } },
      { position: 'MID', role: 'Left Attacking Mid (Half-Space)', home: { x: 36, y: 57 }, away: { x: 64, y: 43 } },
      { position: 'FWD', role: 'Mobile Spearhead Striker', home: { x: 50, y: 52 }, away: { x: 50, y: 48 } },
    ]
  },
  '5-3-2': {
    name: '5-3-2 Low-Block Counter',
    shape: '5-3-2',
    philosophy: 'Impenetrable 5-man defensive wall denying central space, launching rapid direct balls to dual counter-attacking forwards.',
    strengths: ['Extremely difficult to penetrate through middle', 'Strong against aerial crosses', 'Fast transition outballs'],
    weaknesses: ['Low possession share', 'Heavy offensive reliance on isolated strikers'],
    slots: [
      { position: 'GK', role: 'Shot Stopper', home: { x: 50, y: 92 }, away: { x: 50, y: 8 } },
      { position: 'DEF', role: 'Right Wing-Back (Defensive)', home: { x: 86, y: 77 }, away: { x: 14, y: 23 } },
      { position: 'DEF', role: 'Right Centre-Back', home: { x: 68, y: 83 }, away: { x: 32, y: 17 } },
      { position: 'DEF', role: 'Central Sweeper', home: { x: 50, y: 85 }, away: { x: 50, y: 15 } },
      { position: 'DEF', role: 'Left Centre-Back', home: { x: 32, y: 83 }, away: { x: 68, y: 17 } },
      { position: 'DEF', role: 'Left Wing-Back (Defensive)', home: { x: 14, y: 77 }, away: { x: 86, y: 23 } },
      { position: 'MID', role: 'Right Central Midfielder', home: { x: 68, y: 64 }, away: { x: 32, y: 36 } },
      { position: 'MID', role: 'Holding Anchor Midfielder', home: { x: 50, y: 67 }, away: { x: 50, y: 33 } },
      { position: 'MID', role: 'Left Central Midfielder', home: { x: 32, y: 64 }, away: { x: 68, y: 36 } },
      { position: 'FWD', role: 'Right Striker (Runner)', home: { x: 60, y: 52 }, away: { x: 40, y: 48 } },
      { position: 'FWD', role: 'Left Striker (Hold-Up)', home: { x: 40, y: 52 }, away: { x: 60, y: 48 } },
    ]
  }
};

/**
 * Assigns dual pitch coordinates for a team based on selected shape and perspective
 */
export function getDualPitchPlayers(
  team: TeamTactics,
  perspective: 'home' | 'away',
  overrideShape?: string
): StartingPlayer[] {
  const shapeKey = overrideShape || team.formation?.shape || '4-3-3';
  const formationConfig = SUPPORTED_FORMATIONS[shapeKey] || SUPPORTED_FORMATIONS['4-3-3'];
  const baseStartingXI = team.startingXI && team.startingXI.length === 11
    ? team.startingXI
    : generateFallback11(team);

  return baseStartingXI.map((player, idx) => {
    const slot = formationConfig.slots[idx] || formationConfig.slots[0];
    const coord = perspective === 'home' ? slot.home : slot.away;

    return {
      ...player,
      role: player.role || slot.role,
      position: player.position || slot.position,
      x: coord.x,
      y: coord.y,
    };
  });
}

function generateFallback11(team: TeamTactics): StartingPlayer[] {
  const roles = [
    { name: 'Goalkeeper', pos: 'GK' as const, num: 1, role: 'Shot Stopper' },
    { name: 'Right Back', pos: 'DEF' as const, num: 2, role: 'Fullback' },
    { name: 'Centre Back R', pos: 'DEF' as const, num: 4, role: 'Ball-Playing CB' },
    { name: 'Centre Back L', pos: 'DEF' as const, num: 5, role: 'Stopper CB' },
    { name: 'Left Back', pos: 'DEF' as const, num: 3, role: 'Overlapping Fullback' },
    { name: 'Defensive Mid', pos: 'MID' as const, num: 6, role: 'Anchor' },
    { name: 'Central Mid', pos: 'MID' as const, num: 8, role: 'Box-to-Box' },
    { name: 'Attacking Mid', pos: 'MID' as const, num: 10, role: 'Playmaker' },
    { name: 'Right Winger', pos: 'FWD' as const, num: 7, role: 'Inside Forward' },
    { name: 'Striker', pos: 'FWD' as const, num: 9, role: 'Complete Forward' },
    { name: 'Left Winger', pos: 'FWD' as const, num: 11, role: 'Inverted Winger' },
  ];

  return roles.map((r, i) => {
    const star = team.keyPlayers && team.keyPlayers[i] ? team.keyPlayers[i] : null;
    return {
      id: `${team.id}-p-${i + 1}`,
      name: star ? star.name : `${team.shortName} Player ${r.num}`,
      number: r.num,
      position: star ? star.position : r.pos,
      role: star ? star.impactSummary : r.role,
      rating: star ? star.rating : Math.max(72, team.overallRating - (i % 4)),
      status: star ? star.status : 'starting',
      x: 50,
      y: 50,
      goalsSeason: star ? star.goalsSeason : (r.pos === 'FWD' ? 6 : 1),
      assistsSeason: star ? star.assistsSeason : (r.pos === 'MID' ? 4 : 1),
    };
  });
}

/**
 * Evaluates the full tactical clash between two formations (e.g. 4-3-3 vs 4-2-3-1)
 */
export function evaluateTacticalMatchup(
  homeTeam: TeamTactics,
  awayTeam: TeamTactics,
  homeShapeOverride?: string,
  awayShapeOverride?: string
): TacticalMatchupReport {
  const homeShape = homeShapeOverride || homeTeam.formation?.shape || '4-3-3';
  const awayShape = awayShapeOverride || awayTeam.formation?.shape || '4-2-3-1';

  const homeFormation = SUPPORTED_FORMATIONS[homeShape] || SUPPORTED_FORMATIONS['4-3-3'];
  const awayFormation = SUPPORTED_FORMATIONS[awayShape] || SUPPORTED_FORMATIONS['4-2-3-1'];

  const homeXI = getDualPitchPlayers(homeTeam, 'home', homeShape);
  const awayXI = getDualPitchPlayers(awayTeam, 'away', awayShape);

  // Group players by zones
  const homeAttackers = homeXI.filter(p => p.position === 'FWD');
  const homeMidfielders = homeXI.filter(p => p.position === 'MID');
  const homeDefenders = homeXI.filter(p => p.position === 'DEF');

  const awayAttackers = awayXI.filter(p => p.position === 'FWD');
  const awayMidfielders = awayXI.filter(p => p.position === 'MID');
  const awayDefenders = awayXI.filter(p => p.position === 'DEF');

  // Zone 1: Midfield Hub (Center)
  const homeMidAvg = homeMidfielders.length > 0 ? Math.round(homeMidfielders.reduce((a, b) => a + b.rating, 0) / homeMidfielders.length) : homeTeam.midfieldRating;
  const awayMidAvg = awayMidfielders.length > 0 ? Math.round(awayMidfielders.reduce((a, b) => a + b.rating, 0) / awayMidfielders.length) : awayTeam.midfieldRating;
  
  const midCountDiff = homeMidfielders.length - awayMidfielders.length;
  let midVerdict = '';
  let midAdvantage: 'home' | 'away' | 'balanced' = 'balanced';
  let midDiffPct = 0;

  if (homeShape === '4-3-3' && awayShape === '4-2-3-1') {
    midVerdict = `${homeTeam.shortName}'s 3-man midfield with dual advanced 8s creates passing triangles around ${awayTeam.shortName}'s double pivot.`;
    midAdvantage = homeMidAvg >= awayMidAvg ? 'home' : 'away';
    midDiffPct = Math.round(((homeMidAvg - awayMidAvg) * 1.5) + (midCountDiff * 4));
  } else if (homeShape === '3-5-2' || awayShape === '3-5-2') {
    const isHome352 = homeShape === '3-5-2';
    midVerdict = `${isHome352 ? homeTeam.shortName : awayTeam.shortName} enjoys numerical 3v2 overload in central half-spaces through dedicated Mezzala runners.`;
    midAdvantage = isHome352 ? 'home' : 'away';
    midDiffPct = isHome352 ? 8 : -8;
  } else {
    midAdvantage = homeMidAvg > awayMidAvg + 1 ? 'home' : awayMidAvg > homeMidAvg + 1 ? 'away' : 'balanced';
    midVerdict = `${midAdvantage === 'home' ? homeTeam.shortName : midAdvantage === 'away' ? awayTeam.shortName : 'Both teams'} field balanced central structures (${homeMidfielders.length} vs ${awayMidfielders.length} engine rooms).`;
    midDiffPct = homeMidAvg - awayMidAvg;
  }

  const midfieldZone: ZoneClashAnalysis = {
    zoneName: 'Central Midfield Battle Hub',
    homePlayers: homeMidfielders,
    awayPlayers: awayMidfielders,
    homeRatingAvg: homeMidAvg,
    awayRatingAvg: awayMidAvg,
    advantage: midAdvantage,
    advantagePct: Math.abs(midDiffPct),
    tacticalVerdict: midVerdict,
    keyMismatch: `${homeMidfielders.length} Home MIDs vs ${awayMidfielders.length} Away MIDs`
  };

  // Zone 2: Home Right Flank vs Away Left Flank
  const homeRightWinger = homeXI.find(p => p.x >= 70 && (p.position === 'FWD' || p.position === 'MID')) || homeXI[8];
  const awayLeftBack = awayXI.find(p => p.x >= 70 && p.position === 'DEF') || awayXI[4] || awayXI[1];
  const rightRatingDiff = (homeRightWinger?.rating || 82) - (awayLeftBack?.rating || 80);

  const rightFlankZone: ZoneClashAnalysis = {
    zoneName: `${homeTeam.shortName} Right Wing vs ${awayTeam.shortName} Left Flank`,
    homePlayers: homeRightWinger ? [homeRightWinger] : [],
    awayPlayers: awayLeftBack ? [awayLeftBack] : [],
    homeRatingAvg: homeRightWinger?.rating || 82,
    awayRatingAvg: awayLeftBack?.rating || 80,
    advantage: rightRatingDiff > 2 ? 'home' : rightRatingDiff < -2 ? 'away' : 'balanced',
    advantagePct: Math.abs(rightRatingDiff * 2),
    tacticalVerdict: rightRatingDiff > 2
      ? `${homeRightWinger.name} possesses decisive 1v1 pace and dribble superiority over ${awayLeftBack.name}. Expect frequent cutbacks and crossing threat.`
      : `${awayLeftBack.name} has the defensive pace and anticipation to hold down the flank against isolated wing runs.`,
    keyMismatch: `${homeRightWinger.name} (${homeRightWinger.rating}) vs ${awayLeftBack.name} (${awayLeftBack.rating})`
  };

  // Zone 3: Home Left Flank vs Away Right Flank
  const homeLeftWinger = homeXI.find(p => p.x <= 30 && (p.position === 'FWD' || p.position === 'MID')) || homeXI[10];
  const awayRightBack = awayXI.find(p => p.x <= 30 && p.position === 'DEF') || awayXI[1];
  const leftRatingDiff = (homeLeftWinger?.rating || 82) - (awayRightBack?.rating || 80);

  const leftFlankZone: ZoneClashAnalysis = {
    zoneName: `${homeTeam.shortName} Left Wing vs ${awayTeam.shortName} Right Flank`,
    homePlayers: homeLeftWinger ? [homeLeftWinger] : [],
    awayPlayers: awayRightBack ? [awayRightBack] : [],
    homeRatingAvg: homeLeftWinger?.rating || 82,
    awayRatingAvg: awayRightBack?.rating || 80,
    advantage: leftRatingDiff > 2 ? 'home' : leftRatingDiff < -2 ? 'away' : 'balanced',
    advantagePct: Math.abs(leftRatingDiff * 2),
    tacticalVerdict: leftRatingDiff > 2
      ? `${homeLeftWinger.name} will attack the space left behind ${awayRightBack.name} when transitioning from defense to attack.`
      : `${awayRightBack.name} maintains solid defensive positioning, requiring underlapping support to break down.`,
    keyMismatch: `${homeLeftWinger.name} (${homeLeftWinger.rating}) vs ${awayRightBack.name} (${awayRightBack.rating})`
  };

  // Zone 4: Central Strikers vs Opposing Center-Backs
  const homeStriker = homeXI.find(p => p.position === 'FWD' && p.x >= 40 && p.x <= 60) || homeXI[9];
  const awayCBs = awayXI.filter(p => p.position === 'DEF' && p.x >= 35 && p.x <= 65);
  const awayCBAvg = awayCBs.length > 0 ? Math.round(awayCBs.reduce((a, b) => a + b.rating, 0) / awayCBs.length) : awayTeam.defenceRating;
  const strikerDiff = (homeStriker?.rating || 85) - awayCBAvg;

  const centralBoxZone: ZoneClashAnalysis = {
    zoneName: `${homeTeam.shortName} Box Presence vs ${awayTeam.shortName} Central Defense`,
    homePlayers: homeStriker ? [homeStriker] : [],
    awayPlayers: awayCBs,
    homeRatingAvg: homeStriker?.rating || 85,
    awayRatingAvg: awayCBAvg,
    advantage: strikerDiff > 2 ? 'home' : strikerDiff < -2 ? 'away' : 'balanced',
    advantagePct: Math.abs(strikerDiff * 2),
    tacticalVerdict: strikerDiff > 2
      ? `${homeStriker.name} has clinical movement in the penalty area and will test the aerial resilience of ${awayCBs.map(c => c.name).join(' & ')}.`
      : `${awayCBs.map(c => c.name).join(' and ')} boast superior aerial duel win percentage (64%), neutralizing direct central balls.`,
    keyMismatch: `${homeStriker?.name || 'Striker'} vs Central Defensive Tandem`
  };

  // Construct 4 High-Impact Positional Duels
  const keyDuels: PositionalDuel[] = [];

  // Duel 1: Right Flank 1v1
  if (homeRightWinger && awayLeftBack) {
    const diff = homeRightWinger.rating - awayLeftBack.rating;
    keyDuels.push({
      id: 'duel-rf',
      duelTitle: 'Flank 1v1 Iso Duel',
      zone: 'Home Right / Away Left',
      homePlayer: homeRightWinger,
      awayPlayer: awayLeftBack,
      ratingDiff: diff,
      edge: diff > 1 ? 'home' : diff < -1 ? 'away' : 'even',
      tacticalFactor: `${homeRightWinger.name} (${homeRightWinger.role}) looks to exploit width against ${awayLeftBack.name}`,
      bettingAngle: diff > 2 ? 'High Home Cross Completion & Corner Count (>5.5 Corners)' : 'Under on Home Wing Penetrations'
    });
  }

  // Duel 2: Central Playmaker vs Deep Pivot
  const homePlaymaker = homeXI.find(p => p.position === 'MID' && (p.role.includes('Playmaker') || p.rating >= 85)) || homeMidfielders[0];
  const awayPivot = awayXI.find(p => p.position === 'MID' && (p.role.includes('Pivot') || p.role.includes('Anchor') || p.role.includes('Destroyer'))) || awayMidfielders[0];

  if (homePlaymaker && awayPivot) {
    const diff = homePlaymaker.rating - awayPivot.rating;
    keyDuels.push({
      id: 'duel-pm',
      duelTitle: 'Midfield Progression Anchor Clash',
      zone: 'Midfield Hub',
      homePlayer: homePlaymaker,
      awayPlayer: awayPivot,
      ratingDiff: diff,
      edge: diff > 1 ? 'home' : diff < -1 ? 'away' : 'even',
      tacticalFactor: `${homePlaymaker.name} orchestrating final-third passes vs ${awayPivot.name} pressing to break line breaks`,
      bettingAngle: diff > 2 ? 'Over 1.5 Team Goals & Player Assist Potential' : 'Fouls Committed in Central Third'
    });
  }

  // Duel 3: Home Striker vs Away Chief Defender
  const awayKeyCB = awayCBs[0] || awayXI.find(p => p.position === 'DEF') || awayXI[2];
  if (homeStriker && awayKeyCB) {
    const diff = homeStriker.rating - awayKeyCB.rating;
    keyDuels.push({
      id: 'duel-st',
      duelTitle: 'Box Spearhead vs Centre-Back Enforcer',
      zone: 'Home Central Box',
      homePlayer: homeStriker,
      awayPlayer: awayKeyCB,
      ratingDiff: diff,
      edge: diff > 1 ? 'home' : diff < -1 ? 'away' : 'even',
      tacticalFactor: `${homeStriker.name} (${homeStriker.goalsSeason || 12}G this season) vs ${awayKeyCB.name} recovery tackles`,
      bettingAngle: diff > 1 ? `${homeStriker.name} Anytime Goalscorer` : 'Low Striker Shots on Target'
    });
  }

  // Duel 4: Away Lead Attacker vs Home Chief Defender
  const awayLeadAttacker = awayAttackers[0] || awayXI.find(p => p.position === 'FWD') || awayXI[10];
  const homeKeyCB = homeDefenders.find(p => p.x >= 35 && p.x <= 65) || homeDefenders[1] || homeXI[2];
  if (awayLeadAttacker && homeKeyCB) {
    const diff = homeKeyCB.rating - awayLeadAttacker.rating;
    keyDuels.push({
      id: 'duel-ac',
      duelTitle: 'Counter-Attack Transition Duel',
      zone: 'Away Central Box',
      homePlayer: homeKeyCB,
      awayPlayer: awayLeadAttacker,
      ratingDiff: diff,
      edge: diff > 1 ? 'home' : diff < -1 ? 'away' : 'even',
      tacticalFactor: `${awayLeadAttacker.name} searching for space behind ${homeTeam.shortName}'s high line vs ${homeKeyCB.name}`,
      bettingAngle: diff < 0 ? 'Both Teams To Score (BTTS: Yes) on Fast Breaks' : 'Home Clean Sheet Probability Up'
    });
  }

  // Possession forecast based on tactical shapes and midfield ratings
  let homePoss = 50 + ((homeTeam.midfieldRating - awayTeam.midfieldRating) * 1.2) + (homeTeam.homeAdvantageRating || 3);
  if (homeShape === '4-3-3' && awayShape === '5-3-2') homePoss += 8;
  if (homeShape === '3-5-2' && awayShape === '4-4-2') homePoss += 6;
  if (homeShape === '5-3-2') homePoss -= 8;
  homePoss = Math.min(74, Math.max(32, Math.round(homePoss)));
  const awayPoss = 100 - homePoss;

  // Key tactical insights
  const tacticalKeyInsights: string[] = [
    `Formation Clash: ${homeShape} (${homeFormation.name}) vs ${awayShape} (${awayFormation.name}) creates distinct positional half-space conflict.`,
    `Possession Share: ${homeTeam.shortName} is forecasted to control ${homePoss}% possession, testing ${awayTeam.shortName}'s low-to-mid block patience.`,
    `Tactical Mismatch: ${rightFlankZone.advantage === 'home' ? `Overwhelming right-wing advantage for ${homeTeam.shortName}` : `${awayTeam.shortName} boasts defensive flank containment`}.`,
    `Transition Vulnerability: ${homePoss > 55 ? `${homeTeam.shortName}'s aggressive high line leaves 35 yards of space for direct through-balls` : 'Both teams will engage in a tight, compact territorial battle'}.`
  ];

  return {
    homeFormation,
    awayFormation,
    formationClashName: `${homeShape} vs ${awayShape}`,
    tacticalHeadline: `${homeTeam.shortName} (${homeShape}) vs ${awayTeam.shortName} (${awayShape}) Tactical Clash`,
    overallTacticalEdge: homeTeam.overallRating >= awayTeam.overallRating + 2 ? 'home' : awayTeam.overallRating >= homeTeam.overallRating + 2 ? 'away' : 'even',
    possessionForecast: { homePct: homePoss, awayPct: awayPoss },
    transitionAdvantage: {
      team: awayPoss > 45 && awayTeam.attackRating > 84 ? 'away' : 'home',
      reason: awayPoss > 45 && awayTeam.attackRating > 84
        ? `${awayTeam.shortName} excels at rapid vertical progression when winning the second ball.`
        : `${homeTeam.shortName} counter-pressing enables immediate ball recovery inside the opponent's third.`
    },
    zoneAnalyses: [midfieldZone, rightFlankZone, leftFlankZone, centralBoxZone],
    keyDuels,
    tacticalKeyInsights
  };
}
