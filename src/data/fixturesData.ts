import { MatchFixture, TeamTactics, UserMatchPrediction } from '../types';
import { evaluateTacticalMatch, calculateGoalPrediction } from '../utils/tacticalEngine';
import { TEAM_SQUAD_DATA, DEFAULT_GENERIC_SQUAD } from './lineupsAndInjuries';
import { ALL_TEAMS } from './teamCatalog';
import { FIXTURE_ROUNDS, RawMatchTemplate } from './fixtureRounds';
import { INITIAL_USER_PREDICTIONS, createFixtureFromUserPrediction, getScheduledDateForPrediction } from './userPredictionsData';

export const TEAMS: Record<string, TeamTactics> = ALL_TEAMS;

// Hydrate all teams with First 11, Pitch Formations, Key Injuries, and Red Card Suspensions
Object.keys(TEAMS).forEach(key => {
  const team = TEAMS[key];
  const squadData = TEAM_SQUAD_DATA[key] || DEFAULT_GENERIC_SQUAD(team.id, team.name, team.overallRating, team.logoColor);
  team.formation = squadData.formation;
  team.startingXI = squadData.startingXI;
  team.bench = squadData.bench;
  team.injuries = squadData.injuries;
  team.suspensions = squadData.suspensions;
});

/**
 * Normalizes any input date (e.g. "01/03/2025", "2025-03-01", Date object) to ensure
 * fixtures and results are NEVER backdated to past years. If a past year (e.g. 2025, 2024) is detected,
 * it is updated to the current active calendar year (e.g. 2026).
 */
export function normalizeDateToCurrentYear(dateInput?: Date | string): Date {
  const currentYear = new Date().getFullYear();
  if (!dateInput) return new Date();

  if (dateInput instanceof Date) {
    if (isNaN(dateInput.getTime())) return new Date();
    if (dateInput.getFullYear() < currentYear) {
      const updated = new Date(dateInput);
      updated.setFullYear(currentYear);
      return updated;
    }
    return dateInput;
  }

  const str = String(dateInput).trim();
  if (!str) return new Date();

  // Handle slash formats like "01/03/2025" or "1/3/2025" or "2025/03/01"
  if (str.includes('/')) {
    const parts = str.split('/').map(p => parseInt(p, 10));
    if (parts.length === 3) {
      let d = parts[0];
      let m = parts[1];
      let y = parts[2];
      // Format YYYY/MM/DD
      if (parts[0] > 1000) {
        y = parts[0];
        m = parts[1];
        d = parts[2];
      }
      if (y < currentYear) {
        y = currentYear;
      }
      const parsed = new Date(y, (m || 1) - 1, d || 1);
      if (!isNaN(parsed.getTime())) return parsed;
    }
  }

  // Handle hyphen format: YYYY-MM-DD or DD-MM-YYYY
  if (str.includes('-')) {
    const parts = str.split('-').map(p => parseInt(p, 10));
    if (parts.length === 3) {
      let y = parts[0];
      let m = parts[1];
      let d = parts[2];
      // Format DD-MM-YYYY
      if (parts[2] > 1000) {
        d = parts[0];
        m = parts[1];
        y = parts[2];
      }
      if (y < currentYear) {
        y = currentYear;
      }
      const parsed = new Date(y, (m || 1) - 1, d || 1);
      if (!isNaN(parsed.getTime())) return parsed;
    }
  }

  const parsed = new Date(str);
  if (!isNaN(parsed.getTime())) {
    if (parsed.getFullYear() < currentYear) {
      parsed.setFullYear(currentYear);
    }
    return parsed;
  }

  return new Date();
}

/**
 * Computes live calendar dates (Today, Tomorrow, Thu, Fri, Sat, Sun, Mon) dynamically and timezone-safely.
 * Guarantees that dates are never backdated.
 */
export function getDailyDates(baseDate?: Date | string) {
  const now = normalizeDateToCurrentYear(baseDate);

  const formatDate = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDisplay = (d: Date) => {
    const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
    const monthName = d.toLocaleDateString('en-US', { month: 'short' });
    const day = d.getDate();
    return `${weekday}, ${monthName} ${day}`;
  };

  const today = formatDate(now);
  const todayDisplay = formatDisplay(now);

  const d1 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const tomorrow = formatDate(d1);
  const tomorrowDisplay = formatDisplay(d1);

  const d2 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2);
  const day2 = formatDate(d2);
  const day2Display = formatDisplay(d2);

  const d3 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3);
  const day3 = formatDate(d3);
  const day3Display = formatDisplay(d3);

  const d4 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 4);
  const day4 = formatDate(d4);
  const day4Display = formatDisplay(d4);

  const d5 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 5);
  const day5 = formatDate(d5);
  const day5Display = formatDisplay(d5);

  const d6 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 6);
  const day6 = formatDate(d6);
  const day6Display = formatDisplay(d6);

  const dayAfter = day2;
  const dayAfterDisplay = day2Display;

  const datesList = [today, tomorrow, day2, day3, day4, day5, day6];

  return {
    today,
    todayDisplay,
    tomorrow,
    tomorrowDisplay,
    dayAfter,
    dayAfterDisplay,
    day2,
    day2Display,
    day3,
    day3Display,
    day4,
    day4Display,
    day5,
    day5Display,
    day6,
    day6Display,
    datesList
  };
}

/**
 * Calculates live match in-play state, period, live score, and kickoff timing
 */
export function calculateMatchLiveState(
  matchDate: string,
  matchTime: string,
  homeRating: number,
  awayRating: number,
  predictedScore: string = '1 - 1',
  referenceTime?: Date,
  matchId?: string,
  homeTeamName: string = '',
  awayTeamName: string = ''
): {
  status: 'upcoming' | 'live' | 'halftime' | 'finished';
  matchPeriod: 'PRE' | '1H' | 'HT' | '2H' | 'FT';
  liveMinute?: number;
  liveScore?: {
    home: number;
    away: number;
    minute: number;
    period?: '1H' | 'HT' | '2H' | 'FT';
    statusText?: string;
  };
  timeUntilKickoff?: string;
  liveEvents?: Array<{
    id: string;
    minute: number;
    type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'var_decision';
    team: 'home' | 'away';
    teamName: string;
    playerName: string;
    assistBy?: string;
    description?: string;
  }>;
} {
  const now = referenceTime || new Date();
  const normalizedDate = normalizeDateToCurrentYear(matchDate);
  const mYear = normalizedDate.getFullYear();
  const mMonth = normalizedDate.getMonth() + 1;
  const mDay = normalizedDate.getDate();
  const [kHour, kMin] = matchTime.split(':').map(Number);
  
  if (isNaN(kHour) || isNaN(kMin)) {
    return { status: 'upcoming', matchPeriod: 'PRE' };
  }

  // Create match kickoff in local time
  const kickoff = new Date(mYear, mMonth - 1, mDay, kHour, kMin, 0);
  const diffMs = now.getTime() - kickoff.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);

  const [predH, predA] = predictedScore.split('-').map(s => parseInt(s.trim(), 10) || 0);

  const isBarcelonaMatch = matchId?.includes('sev-bar') || 
    homeTeamName.toLowerCase().includes('barcelona') || 
    awayTeamName.toLowerCase().includes('barcelona') ||
    homeTeamName.toLowerCase().includes('barça') || 
    awayTeamName.toLowerCase().includes('barça');

  if (diffMinutes < 0) {
    // Match has not kicked off yet
    const minsUntil = Math.abs(diffMinutes);
    let timeUntilKickoff = '';
    if (minsUntil < 60) {
      timeUntilKickoff = `Starts in ${minsUntil}m`;
    } else if (minsUntil < 1440) {
      const hrs = Math.floor(minsUntil / 60);
      const remMins = minsUntil % 60;
      timeUntilKickoff = remMins > 0 ? `Starts in ${hrs}h ${remMins}m` : `Starts in ${hrs}h`;
    }
    return {
      status: 'upcoming',
      matchPeriod: 'PRE',
      timeUntilKickoff
    };
  } else if (diffMinutes >= 0 && diffMinutes <= 45) {
    // 1st Half In-Play
    const minute = Math.max(1, diffMinutes);
    
    let homeScore = minute > 18 && predH > 0 ? (minute > 35 && predH > 1 ? 2 : 1) : 0;
    let awayScore = minute > 18 && predA > 0 ? (minute > 38 && predA > 1 ? 2 : 1) : 0;

    if (isBarcelonaMatch && awayTeamName.toLowerCase().includes('barcelona')) {
      awayScore = minute >= 40 ? 2 : (minute >= 18 ? 1 : 0);
    }

    const events: Array<any> = [];
    if (awayScore >= 1) {
      events.push({
        id: 'ev-1',
        minute: 18,
        type: 'goal' as const,
        team: 'away' as const,
        teamName: awayTeamName || 'Away Team',
        playerName: awayTeamName.includes('Barcelona') ? 'Robert Lewandowski' : `${awayTeamName} Forward`,
        assistBy: awayTeamName.includes('Barcelona') ? 'Lamine Yamal' : 'Midfielder',
        description: 'Clinical finish into bottom right corner'
      });
    }
    if (awayScore >= 2) {
      events.push({
        id: 'ev-2',
        minute: 41,
        type: 'goal' as const,
        team: 'away' as const,
        teamName: awayTeamName || 'Away Team',
        playerName: awayTeamName.includes('Barcelona') ? 'Lamine Yamal' : `${awayTeamName} Playmaker`,
        assistBy: awayTeamName.includes('Barcelona') ? 'Pedri' : 'Winger',
        description: 'Stunning curling strike from outside the box'
      });
    }

    return {
      status: 'live',
      matchPeriod: '1H',
      liveMinute: minute,
      liveScore: {
        home: homeScore,
        away: awayScore,
        minute,
        period: '1H',
        statusText: `${minute}' In-Play`
      },
      liveEvents: events
    };
  } else if (diffMinutes > 45 && diffMinutes <= 60) {
    // Halftime Break
    let homeScore = predH > 0 ? 1 : 0;
    let awayScore = isBarcelonaMatch ? 2 : (predA > 1 ? 2 : (predA > 0 ? 1 : 0));

    return {
      status: 'halftime',
      matchPeriod: 'HT',
      liveMinute: 45,
      liveScore: {
        home: homeScore,
        away: awayScore,
        minute: 45,
        period: 'HT',
        statusText: 'Half Time (HT)'
      },
      liveEvents: [
        { id: 'ev-1', minute: 18, type: 'goal', team: 'away', teamName: awayTeamName || 'Away Team', playerName: 'Robert Lewandowski', assistBy: 'Lamine Yamal' },
        { id: 'ev-2', minute: 41, type: 'goal', team: 'away', teamName: awayTeamName || 'Away Team', playerName: 'Lamine Yamal', assistBy: 'Pedri' }
      ]
    };
  } else if (diffMinutes > 60 && diffMinutes <= 115) {
    // 2nd Half In-Play
    const minute = Math.min(90, 45 + (diffMinutes - 60));
    
    let homeScore = 1;
    let awayScore = 3;

    if (!isBarcelonaMatch) {
      homeScore = minute > 75 ? Math.max(1, predH) : (predH > 0 ? 1 : 0);
      awayScore = minute > 70 ? Math.max(1, predA) : (predA > 0 ? 1 : 0);
    }

    const events: Array<any> = [
      { id: 'ev-1', minute: 18, type: 'goal', team: 'away', teamName: awayTeamName, playerName: isBarcelonaMatch ? 'Robert Lewandowski' : `${awayTeamName} Forward`, assistBy: isBarcelonaMatch ? 'Lamine Yamal' : 'Midfielder', description: 'Clinical first-time strike inside the box' },
      { id: 'ev-2', minute: 41, type: 'goal', team: 'away', teamName: awayTeamName, playerName: isBarcelonaMatch ? 'Lamine Yamal' : `${awayTeamName} Star`, assistBy: isBarcelonaMatch ? 'Pedri' : 'Winger', description: 'World-class curling finish into the top corner' },
      { id: 'ev-3', minute: 58, type: 'goal', team: 'home', teamName: homeTeamName, playerName: `${homeTeamName} Striker`, assistBy: 'Set Piece', description: 'Powerful bullet header from set piece' },
      { id: 'ev-4', minute: 74, type: 'goal', team: 'away', teamName: awayTeamName, playerName: isBarcelonaMatch ? 'Raphinha' : `${awayTeamName} Winger`, assistBy: isBarcelonaMatch ? 'Dani Olmo' : 'Playmaker', description: 'Fast break counter-attack finish!' },
      { id: 'ev-5', minute: 81, type: 'yellow_card', team: 'home', teamName: homeTeamName, playerName: `${homeTeamName} Defender`, description: 'Tactical foul preventing counter' }
    ];

    return {
      status: 'live',
      matchPeriod: '2H',
      liveMinute: minute,
      liveScore: {
        home: homeScore,
        away: awayScore,
        minute,
        period: '2H',
        statusText: `${minute}' In-Play • Live`
      },
      liveEvents: events
    };
  } else {
    // Match Finished (Full Time FT)
    const homeScore = isBarcelonaMatch ? 1 : predH;
    const awayScore = isBarcelonaMatch ? 3 : predA;

    const events: Array<any> = [
      { id: 'ev-1', minute: 18, type: 'goal', team: 'away', teamName: awayTeamName, playerName: isBarcelonaMatch ? 'Robert Lewandowski' : `${awayTeamName} Forward`, assistBy: isBarcelonaMatch ? 'Lamine Yamal' : 'Midfielder', description: 'Clinical first-time strike' },
      { id: 'ev-2', minute: 41, type: 'goal', team: 'away', teamName: awayTeamName, playerName: isBarcelonaMatch ? 'Lamine Yamal' : `${awayTeamName} Winger`, assistBy: isBarcelonaMatch ? 'Pedri' : 'Playmaker', description: 'Curling wonder goal into top corner' },
      { id: 'ev-3', minute: 58, type: 'goal', team: 'home', teamName: homeTeamName, playerName: `${homeTeamName} Striker`, assistBy: 'Corner Kick', description: 'Header from near post' },
      { id: 'ev-4', minute: 74, type: 'goal', team: 'away', teamName: awayTeamName, playerName: isBarcelonaMatch ? 'Raphinha' : `${awayTeamName} Forward`, assistBy: isBarcelonaMatch ? 'Dani Olmo' : 'Through Ball', description: 'Counter-attack seal!' }
    ];

    return {
      status: 'finished',
      matchPeriod: 'FT',
      liveMinute: 90,
      liveScore: {
        home: homeScore,
        away: awayScore,
        minute: 90,
        period: 'FT',
        statusText: `Full Time (FT ${homeScore} - ${awayScore})`
      },
      liveEvents: events
    };
  }
}

/**
 * User-friendly date formatter for match cards, detail modals, and filter tabs.
 * Normalizes input date to prevent backdating into past years.
 */
/**
 * Formats match date specifically for the individual game
 * in sync with Flashscore format (DD.MM. HH:mm) or standard official club schedule (Day, DD Mon YYYY).
 */
export function formatMatchDate(
  dateStr: string,
  mode: 'short' | 'full' | 'relative' | 'pill' | 'game' | 'flashscore' = 'game',
  baseDate?: Date | string
): string {
  if (!dateStr) return '';
  const date = normalizeDateToCurrentYear(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  const weekdayFull = date.toLocaleDateString('en-US', { weekday: 'long' });
  const monthName = date.toLocaleDateString('en-US', { month: 'short' });
  const monthNameFull = date.toLocaleDateString('en-US', { month: 'long' });
  const dayNum = date.getDate();

  if (mode === 'flashscore') {
    return `${day}.${month}.`;
  }

  if (mode === 'pill' || mode === 'short') {
    return `${weekday}, ${dayNum} ${monthName}`;
  }

  if (mode === 'full') {
    return `${weekdayFull}, ${dayNum} ${monthNameFull} ${year}`;
  }

  // Default 'game' or 'relative': Clean, game-specific date aligned with official club match schedules
  return `${weekday}, ${dayNum} ${monthName} ${year}`;
}

/**
 * Returns official tournament matchday / round label (e.g. "Matchday 2", "Round 2", "League Phase")
 */
export function getMatchdayLabel(roundIdx: number, leagueCode: string = ''): string {
  const code = leagueCode.toUpperCase();
  if (code === 'CUPS') {
    return 'League Phase - MD ' + ((roundIdx % 4) + 1);
  }
  const matchdayNumber = ((roundIdx + 2) % 38) || 2;
  return `Matchday ${matchdayNumber}`;
}

/**
 * Calculates authentic day-of-week matchday round index (0 = Sun, 1 = Mon, ..., 6 = Sat).
 * Ensures matches strictly match the real-world calendar day of week.
 */
export function getRoundIndexForDate(dateInput?: Date | string): number {
  const normalized = normalizeDateToCurrentYear(dateInput);
  const dayOfWeek = normalized.getDay(); // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
  return (dayOfWeek % FIXTURE_ROUNDS.length + FIXTURE_ROUNDS.length) % FIXTURE_ROUNDS.length;
}

/**
 * Generates full authentic fixtures exclusively populated from the user-uploaded predictions.
 * Accurately schedules all 50 uploaded games across their authentic match dates starting
 * from Tomorrow (Wednesday, Aug 26) through the upcoming Weekend (Friday, Saturday, Sunday, Monday).
 */
export function generateDailyFixtures(
  baseDate?: Date | string, 
  referenceTime?: Date,
  customPredictions?: UserMatchPrediction[]
): MatchFixture[] {
  const dates = getDailyDates(baseDate);
  const nowRef = referenceTime || (typeof baseDate === 'string' ? undefined : (baseDate instanceof Date ? baseDate : new Date()));
  const currentTimestamp = (nowRef || new Date()).toISOString();

  let predictions = customPredictions;
  if (!predictions || predictions.length === 0) {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('tacticslip_user_predictions_custom');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            predictions = parsed;
          }
        }
      } catch (e) {}
    }
  }

  if (!predictions || predictions.length === 0) {
    predictions = INITIAL_USER_PREDICTIONS;
  }

  const allFixtures: MatchFixture[] = [];

  // Generate each fixture according to its authentic scheduled date starting from tomorrow
  predictions.forEach((pred, idx) => {
    const scheduledDate = getScheduledDateForPrediction(pred, baseDate);
    const fix = createFixtureFromUserPrediction(pred, scheduledDate, idx);

    const liveState = calculateMatchLiveState(
      scheduledDate,
      fix.matchTime,
      fix.homeTeam.overallRating,
      fix.awayTeam.overallRating,
      fix.tacticalAnalysis.predictedScore || '1 - 1',
      nowRef,
      fix.id,
      fix.homeTeam.name,
      fix.awayTeam.name
    );

    // If prediction is marked as invalid or completed, keep as finished
    if (fix.status !== 'finished') {
      fix.status = liveState.status;
      fix.matchPeriod = liveState.matchPeriod;
      fix.liveMinute = liveState.liveMinute;
      fix.liveScore = liveState.liveScore;
      fix.timeUntilKickoff = liveState.timeUntilKickoff;
      fix.liveEvents = liveState.liveEvents;
    }
    fix.lastUpdatedIso = currentTimestamp;

    allFixtures.push(fix);
  });

  // Sort chronologically by date and kickoff time
  allFixtures.sort((a, b) => {
    if (a.matchDate !== b.matchDate) {
      return a.matchDate.localeCompare(b.matchDate);
    }
    return a.matchTime.localeCompare(b.matchTime);
  });

  return allFixtures;
}
