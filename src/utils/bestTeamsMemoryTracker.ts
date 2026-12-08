import { TeamTactics, UserMatchPrediction, CustomUserGame, CustomGameAnalysis } from '../types';
import { resolveTeamTactics, INITIAL_USER_PREDICTIONS } from '../data/userPredictionsData';
import { analyzeCustomGame } from './customGamesAnalyzerEngine';

export interface BestWinningTeamRecord {
  id: string;
  teamName: string;
  opponent: string;
  isHome: boolean;
  matchDate: string; // e.g. "29 Aug" or "30 Aug"
  matchTime: string; // e.g. "23:30"
  league: string;
  country: string;
  category: 'ELITE_WIN_ANCHOR' | 'ZERO_RISK_AWAY_SHIELD' | 'SURPRISE_VALUE_WINNER' | 'SAVED_LIVE_WINNER';
  categoryLabel: string;
  predictedOutcome: string;
  recommendedBet: string;
  odds: number;
  confidenceScore: number;
  winProbabilityPct: number;
  projectedScore: string;
  tacticalVerdict: string;
  rating: number;
  isUnexpectedLiveWinner?: boolean;
}

export interface UnexpectedWinnerEntry {
  id: string;
  teamName: string;
  opponent: string;
  scoreline: string;
  league: string;
  date: string;
  notes: string;
  savedAt: string;
}

const UNEXPECTED_WINNERS_KEY = 'tacticslip_unexpected_winners_memory_v1';

export const COMPLETE_TRACKED_MATCHES_RAW_LIST = [
  // --- 37 NEW MATCHES (29 & 30 AUG) ---
  { home: 'SE Palmeiras SP', away: 'Red Bull Bragantino SP', date: '29 Aug', time: '23:30', league: 'Brasileirão Série A', country: 'Brazil' },
  { home: 'Atletico Ottawa', away: 'Inter Toronto FC', date: '29 Aug', time: '01:00', league: 'Canadian Premier League', country: 'Canada' },
  { home: 'FC Supra Du Quebec', away: 'Forge FC Hamilton', date: '29 Aug', time: '01:00', league: 'Canadian Championship', country: 'Canada' },
  { home: 'FK Grobina', away: 'BFC Daugavpils', date: '29 Aug', time: '14:00', league: 'Virsliga', country: 'Latvia' },
  { home: 'Vaxjo DFF', away: 'Malmo FF', date: '29 Aug', time: '15:00', league: 'Damallsvenskan / Allsvenskan', country: 'Sweden' },
  { home: 'Bangor FC', away: 'Carrick Rangers', date: '29 Aug', time: '16:00', league: 'NIFL Premiership', country: 'Northern Ireland' },
  { home: 'Glentoran FC', away: 'Crusaders FC', date: '29 Aug', time: '16:00', league: 'NIFL Premiership', country: 'Northern Ireland' },
  { home: 'Hamilton Academical FC', away: 'Cove Rangers FC', date: '29 Aug', time: '16:00', league: 'Scottish League 1', country: 'Scotland' },
  { home: 'NK Radomlje', away: 'Olimpija Ljubljana', date: '29 Aug', time: '17:30', league: '1. SNL', country: 'Slovenia' },
  { home: 'NK Istra 1961', away: 'GNK Dinamo Zagreb', date: '29 Aug', time: '18:30', league: 'HNL', country: 'Croatia' },
  { home: 'CSD Independiente del Valle', away: 'CD Universidad Católica', date: '29 Aug', time: '20:00', league: 'LigaPro Serie A', country: 'Ecuador' },
  { home: 'Botev Plovdiv', away: 'PFC Levski Sofia', date: '29 Aug', time: '20:15', league: 'First League', country: 'Bulgaria' },
  { home: 'UTC de Cajamarca', away: 'Universitario De Deportes', date: '29 Aug', time: '22:30', league: 'Liga 1', country: 'Peru' },
  { home: 'Cavalry FC', away: 'Vancouver FC', date: '29 Aug', time: '23:00', league: 'Canadian Premier League', country: 'Canada' },
  { home: 'Guayaquil City FC', away: 'LDU Quito', date: '29 Aug', time: '23:00', league: 'LigaPro Serie A', country: 'Ecuador' },
  { home: 'Recoleta FC', away: 'Club Olimpia', date: '29 Aug', time: '23:30', league: 'Copa Paraguay / Primera', country: 'Paraguay' },
  { home: 'Alianza Lima', away: 'Deportivo Garcilaso', date: '30 Aug', time: '02:30', league: 'Liga 1', country: 'Peru' },
  { home: 'Club Santos Laguna', away: 'Tigres UANL', date: '30 Aug', time: '05:10', league: 'Liga MX', country: 'Mexico' },
  { home: 'Nomme Kalju FC', away: 'FCI Levadia Tallinn', date: '30 Aug', time: '13:30', league: 'Premium Liiga', country: 'Estonia' },
  { home: 'FC Kaspiy Aktau', away: 'Tobol Kostanay', date: '30 Aug', time: '14:00', league: 'Premier League', country: 'Kazakhstan' },
  { home: 'FC Irtysh Pavlodar', away: 'FC Aktobe', date: '30 Aug', time: '14:00', league: 'Premier League', country: 'Kazakhstan' },
  { home: 'FC Farul Constanta', away: 'FC Botosani', date: '30 Aug', time: '16:00', league: 'SuperLiga', country: 'Romania' },
  { home: 'Ogre United', away: 'FC RFS', date: '30 Aug', time: '16:00', league: 'Latvian Cup / Virsliga', country: 'Latvia' },
  { home: 'NSI Runavik', away: 'AB Argir', date: '30 Aug', time: '16:00', league: 'Premier League', country: 'Faroe Islands' },
  { home: 'B36 Torshavn', away: 'Tofta Itrottarfelag B68', date: '30 Aug', time: '16:00', league: 'Premier League', country: 'Faroe Islands' },
  { home: 'Tallinna FC Flora', away: 'Paide Linnameeskond', date: '30 Aug', time: '16:00', league: 'Premium Liiga', country: 'Estonia' },
  { home: 'FA Siauliai', away: 'FK Suduva Marijampole', date: '30 Aug', time: '16:00', league: 'A Lyga', country: 'Lithuania' },
  { home: 'Kisvarda FC', away: 'WKW ETO FC Gyor', date: '30 Aug', time: '16:30', league: 'NB I', country: 'Hungary' },
  { home: 'FK Banga Gargzdai', away: 'FK Kauno Zalgiris', date: '30 Aug', time: '17:45', league: 'A Lyga', country: 'Lithuania' },
  { home: 'FC Viktoria Plzen', away: '1. FC Slovacko', date: '30 Aug', time: '17:00', league: '1. Liga', country: 'Czech Republic' },
  { home: 'FK Atyrau', away: 'FC Astana', date: '30 Aug', time: '17:00', league: 'Premier League', country: 'Kazakhstan' },
  { home: 'Fram Reykjavik', away: 'KA Akureyri', date: '30 Aug', time: '19:00', league: 'Besta deild karla', country: 'Iceland' },
  { home: 'Fotbal Club FCSB', away: 'FC Uta Arad', date: '30 Aug', time: '20:00', league: 'SuperLiga', country: 'Romania' },
  { home: 'Valur Reykjavik', away: 'IA Akranes', date: '30 Aug', time: '21:15', league: 'Besta deild karla', country: 'Iceland' },
  { home: 'America FC MG', away: 'AA Ponte Preta SP', date: '30 Aug', time: '21:00', league: 'Brasileirão Série B', country: 'Brazil' },
  { home: 'Universidad de Concepcion', away: 'Universidad De Chile', date: '30 Aug', time: '21:00', league: 'Primera División', country: 'Chile' },
  { home: 'Colo-Colo', away: 'Audax Italiano', date: '30 Aug', time: '23:30', league: 'Primera División', country: 'Chile' }
];

/**
 * Storage helpers for Unexpected Winners (Live matches where an underdog / unpredicted team won)
 */
export function getSavedUnexpectedWinners(): UnexpectedWinnerEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(UNEXPECTED_WINNERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveUnexpectedWinnerToMemory(
  teamName: string,
  opponent: string,
  scoreline: string,
  league: string,
  notes: string = 'Won match unexpectedly against tactical model favorite'
): UnexpectedWinnerEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSavedUnexpectedWinners();
    const newEntry: UnexpectedWinnerEntry = {
      id: `unexpected-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      teamName,
      opponent,
      scoreline,
      league,
      date: new Date().toLocaleDateString(),
      notes,
      savedAt: new Date().toISOString()
    };
    const updated = [newEntry, ...existing];
    localStorage.setItem(UNEXPECTED_WINNERS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
}

export function removeUnexpectedWinnerFromMemory(id: string): UnexpectedWinnerEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSavedUnexpectedWinners();
    const updated = existing.filter(e => e.id !== id);
    localStorage.setItem(UNEXPECTED_WINNERS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
}

/**
 * Builds and retrieves the permanent Memory Bank of Best Teams Predicted to Win (including all 87+ tracked fixtures and user saved winners)
 */
export function getBestTeamsWinningMemory(): BestWinningTeamRecord[] {
  const records: BestWinningTeamRecord[] = [];

  // 1. Process 37 New Matches (29 & 30 Aug)
  COMPLETE_TRACKED_MATCHES_RAW_LIST.forEach((m, idx) => {
    const homeT = resolveTeamTactics(m.home);
    const awayT = resolveTeamTactics(m.away);

    const homeRating = homeT.overallRating || 75;
    const awayRating = awayT.overallRating || 75;
    const diff = homeRating - awayRating;

    if (diff >= 4) {
      // Dominant Home Favorite -> Elite Win Anchor
      records.push({
        id: `mem-new-${idx}-home`,
        teamName: homeT.name,
        opponent: awayT.name,
        isHome: true,
        matchDate: m.date,
        matchTime: m.time,
        league: m.league,
        country: m.country,
        category: 'ELITE_WIN_ANCHOR',
        categoryLabel: '🌟 Elite Win Anchor (Best Home Favorite)',
        predictedOutcome: `${homeT.shortName} Win & Over 1.5 Goals`,
        recommendedBet: `${homeT.shortName} Win & Over 1.5`,
        odds: 1.45,
        confidenceScore: 91,
        winProbabilityPct: Math.min(88, 55 + diff * 3),
        projectedScore: '2 - 0',
        tacticalVerdict: `${homeT.name} holds clear supremacy in squad quality (${homeRating} vs ${awayRating}) and home fortress advantage.`,
        rating: homeRating
      });
    } else if (diff <= -3) {
      // Strong Away Team -> Zero-Risk Shield Enforced (X2 + Over 1.5)
      records.push({
        id: `mem-new-${idx}-away`,
        teamName: awayT.name,
        opponent: homeT.name,
        isHome: false,
        matchDate: m.date,
        matchTime: m.time,
        league: m.league,
        country: m.country,
        category: 'ZERO_RISK_AWAY_SHIELD',
        categoryLabel: '🛡️ Zero-Risk Away Shield (X2 Protection)',
        predictedOutcome: `${awayT.shortName} or Draw (X2) & Over 1.5`,
        recommendedBet: `${awayT.shortName} or Draw (X2) & Over 1.5`,
        odds: 1.52,
        confidenceScore: 89,
        winProbabilityPct: Math.min(85, 52 + Math.abs(diff) * 2.8),
        projectedScore: '1 - 2',
        tacticalVerdict: `${awayT.name} (${awayRating}) is the stronger side. Zero-risk away rule applies X2 + Over 1.5 to eliminate home draw hazard.`,
        rating: awayRating
      });
    } else {
      // Tactical value surge winner
      const favoredTeam = homeRating >= awayRating ? homeT : awayT;
      const opp = homeRating >= awayRating ? awayT : homeT;
      records.push({
        id: `mem-new-${idx}-surge`,
        teamName: favoredTeam.name,
        opponent: opp.name,
        isHome: favoredTeam === homeT,
        matchDate: m.date,
        matchTime: m.time,
        league: m.league,
        country: m.country,
        category: 'SURPRISE_VALUE_WINNER',
        categoryLabel: '⚡ Tactical Surge Value Winner',
        predictedOutcome: `${favoredTeam.shortName} or Draw & BTTS`,
        recommendedBet: `${favoredTeam.shortName}/Draw & Over 1.5`,
        odds: 1.68,
        confidenceScore: 82,
        winProbabilityPct: 68,
        projectedScore: '2 - 1',
        tacticalVerdict: `High-value matchup where ${favoredTeam.shortName} holds form and tactical finishing advantage.`,
        rating: favoredTeam.overallRating
      });
    }
  });

  // 2. Process Top Win Anchors from the 50 Weekend Matches
  INITIAL_USER_PREDICTIONS.forEach((pred, idx) => {
    const homeT = resolveTeamTactics(pred.homeTeam);
    const awayT = resolveTeamTactics(pred.awayTeam);
    const diff = (homeT.overallRating || 75) - (awayT.overallRating || 75);

    if (diff >= 5) {
      records.push({
        id: `mem-prev-${idx}-home`,
        teamName: homeT.name,
        opponent: awayT.name,
        isHome: true,
        matchDate: 'Weekend',
        matchTime: '15:00',
        league: pred.leagueGuess || 'Top League',
        country: 'Global',
        category: 'ELITE_WIN_ANCHOR',
        categoryLabel: '🌟 Elite Win Anchor (Best Home Favorite)',
        predictedOutcome: `${homeT.shortName} Win & Over 1.5`,
        recommendedBet: `${homeT.shortName} Win & Over 1.5 Goals`,
        odds: 1.42,
        confidenceScore: 92,
        winProbabilityPct: 82,
        projectedScore: '3 - 1',
        tacticalVerdict: `Dominant host ${homeT.name} (${homeT.overallRating}) superior over ${awayT.name} (${awayT.overallRating}).`,
        rating: homeT.overallRating
      });
    } else if (diff <= -5) {
      records.push({
        id: `mem-prev-${idx}-away`,
        teamName: awayT.name,
        opponent: homeT.name,
        isHome: false,
        matchDate: 'Weekend',
        matchTime: '18:00',
        league: pred.leagueGuess || 'Top League',
        country: 'Global',
        category: 'ZERO_RISK_AWAY_SHIELD',
        categoryLabel: '🛡️ Zero-Risk Away Shield (X2 Protection)',
        predictedOutcome: `${awayT.shortName} or Draw (X2) & Over 1.5`,
        recommendedBet: `${awayT.shortName} or Draw (X2) & Over 1.5`,
        odds: 1.48,
        confidenceScore: 90,
        winProbabilityPct: 80,
        projectedScore: '1 - 2',
        tacticalVerdict: `Elite away heavyweight ${awayT.name} (${awayT.overallRating}) shielded with X2 & Over 1.5.`,
        rating: awayT.overallRating
      });
    }
  });

  // 3. Inject Saved Live Unexpected Winners
  const savedUnderdogs = getSavedUnexpectedWinners();
  savedUnderdogs.forEach(entry => {
    records.unshift({
      id: entry.id,
      teamName: entry.teamName,
      opponent: entry.opponent,
      isHome: true,
      matchDate: entry.date,
      matchTime: 'Completed',
      league: entry.league,
      country: 'Live Memory',
      category: 'SAVED_LIVE_WINNER',
      categoryLabel: '🏆 Live Winner Saved to Memory Bank',
      predictedOutcome: `Won ${entry.scoreline}`,
      recommendedBet: `${entry.teamName} Positive Form Retained`,
      odds: 2.10,
      confidenceScore: 95,
      winProbabilityPct: 100,
      projectedScore: entry.scoreline,
      tacticalVerdict: `User-recorded match victory: ${entry.teamName} defeated ${entry.opponent} (${entry.scoreline}). Saved to active team memory bank for recurring tracking.`,
      rating: 80,
      isUnexpectedLiveWinner: true
    });
  });

  return records;
}

/**
 * Returns all 87+ tracked matches (50 weekend matches + 37 new 29/30 Aug matches) as CustomUserGame[] with tactical analysis
 */
export function getAll87TrackedMatchesList(): CustomUserGame[] {
  const games: CustomUserGame[] = [];

  // 1. Add the 37 new matches (29 & 30 Aug)
  COMPLETE_TRACKED_MATCHES_RAW_LIST.forEach((m, idx) => {
    const game: CustomUserGame = {
      id: `tracked-new-37-${idx}`,
      homeTeam: m.home,
      awayTeam: m.away,
      league: m.league,
      matchDate: m.date === '29 Aug' ? '2026-08-29' : '2026-08-30',
      matchTime: m.time,
      userPredictionText: `${m.home} vs ${m.away} (${m.date} ${m.time})`,
      notes: `${m.country} • Scheduled ${m.date} at ${m.time}`,
      addedAt: new Date().toISOString()
    };
    game.analysis = analyzeCustomGame(game);
    games.push(game);
  });

  // 2. Add the 50 previous weekend matches
  INITIAL_USER_PREDICTIONS.forEach((pred, idx) => {
    const game: CustomUserGame = {
      id: `tracked-prev-50-${pred.matchKey}-${idx}`,
      homeTeam: pred.homeTeam,
      awayTeam: pred.awayTeam,
      league: pred.leagueGuess || 'Weekend Schedule',
      matchDate: '2026-08-30',
      matchTime: `${14 + (idx % 8)}:${idx % 2 === 0 ? '00' : '30'}`,
      userPredictionText: pred.userPredictionText,
      notes: pred.statusNote,
      addedAt: new Date().toISOString()
    };
    game.analysis = analyzeCustomGame(game);
    games.push(game);
  });

  return games;
}

