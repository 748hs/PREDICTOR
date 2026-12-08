export interface RawMatchTemplate {
  shortCode: string;
  league: string;
  leagueCode: string;
  country: string;
  competitionType: 'league' | 'cup';
  gender?: 'men' | 'women';
  matchTime: string;
  venue: string;
  homeTeamKey: string;
  awayTeamKey: string;
  headToHead: {
    totalMatches: number;
    homeWins: number;
    draws: number;
    awayWins: number;
    avgGoalsPerGame: number;
    last3Meetings: Array<{ date: string; score: string; competition: string }>;
  };
  odds: {
    homeWin: number;
    draw: number;
    awayWin: number;
    doubleChance1X: number;
    doubleChanceX2: number;
    doubleChance12: number;
    over15Goals: number;
    under15Goals: number;
    over25Goals: number;
    under25Goals: number;
    bttsYes: number;
    bttsNo: number;
    homeWinOrDrawAndOver15: number;
    awayWinOrDrawAndOver15: number;
    awayWinOrDrawAndBtts: number;
    homeWinOrDrawAndBtts: number;
    homeTeamOver05: number;
    homeTeamOver15: number;
    awayTeamOver05: number;
    awayTeamOver15: number;
  };
}

export const FIXTURE_ROUNDS: RawMatchTemplate[][] = [
  // ==========================================
  // ROUND 0 (SUNDAY Matchday - League Blockbusters & Super Derbies)
  // ==========================================
  [
    {
      shortCode: 'sev-bar',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '21:00',
      venue: 'Ramón Sánchez-Pizjuán, Seville',
      homeTeamKey: 'sevilla',
      awayTeamKey: 'barcelona',
      headToHead: { totalMatches: 10, homeWins: 1, draws: 2, awayWins: 7, avgGoalsPerGame: 3.2, last3Meetings: [{ date: '2024-10-20', score: 'Barcelona 5 - 1 Sevilla', competition: 'La Liga' }] },
      odds: { homeWin: 4.50, draw: 4.00, awayWin: 1.72, doubleChance1X: 2.10, doubleChanceX2: 1.20, doubleChance12: 1.24, over15Goals: 1.18, under15Goals: 4.60, over25Goals: 1.58, under25Goals: 2.35, bttsYes: 1.58, bttsNo: 2.30, homeWinOrDrawAndOver15: 2.50, awayWinOrDrawAndOver15: 1.44, awayWinOrDrawAndBtts: 2.10, homeWinOrDrawAndBtts: 2.80, homeTeamOver05: 1.42, homeTeamOver15: 3.00, awayTeamOver05: 1.12, awayTeamOver15: 1.62 }
    },
    {
      shortCode: 'che-mci',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '16:30',
      venue: 'Stamford Bridge, London',
      homeTeamKey: 'chelsea',
      awayTeamKey: 'man_city',
      headToHead: { totalMatches: 12, homeWins: 2, draws: 3, awayWins: 7, avgGoalsPerGame: 3.1, last3Meetings: [{ date: '2024-08-18', score: 'Chelsea 0 - 2 Man City', competition: 'Premier League' }] },
      odds: { homeWin: 3.80, draw: 3.90, awayWin: 1.90, doubleChance1X: 1.90, doubleChanceX2: 1.26, doubleChance12: 1.25, over15Goals: 1.15, under15Goals: 5.20, over25Goals: 1.50, under25Goals: 2.50, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 2.20, awayWinOrDrawAndOver15: 1.55, awayWinOrDrawAndBtts: 2.40, homeWinOrDrawAndBtts: 2.55, homeTeamOver05: 1.30, homeTeamOver15: 2.40, awayTeamOver05: 1.12, awayTeamOver15: 1.70 }
    },
    {
      shortCode: 'ars-wol',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '14:00',
      venue: 'Emirates Stadium, London',
      homeTeamKey: 'arsenal',
      awayTeamKey: 'wolves',
      headToHead: { totalMatches: 8, homeWins: 7, draws: 0, awayWins: 1, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2024-08-17', score: 'Arsenal 2 - 0 Wolves', competition: 'Premier League' }] },
      odds: { homeWin: 1.25, draw: 6.00, awayWin: 11.50, doubleChance1X: 1.05, doubleChanceX2: 3.90, doubleChance12: 1.12, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.48, under25Goals: 2.60, bttsYes: 2.05, bttsNo: 1.72, homeWinOrDrawAndOver15: 1.22, awayWinOrDrawAndOver15: 4.50, awayWinOrDrawAndBtts: 5.50, homeWinOrDrawAndBtts: 2.30, homeTeamOver05: 1.04, homeTeamOver15: 1.32, awayTeamOver05: 1.85, awayTeamOver15: 5.20 }
    },
    {
      shortCode: 'mal-rma',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '19:00',
      venue: 'Estadi Mallorca Son Moix, Palma',
      homeTeamKey: 'mallorca',
      awayTeamKey: 'real_madrid',
      headToHead: { totalMatches: 8, homeWins: 1, draws: 2, awayWins: 5, avgGoalsPerGame: 2.4, last3Meetings: [{ date: '2024-08-18', score: 'Mallorca 1 - 1 Real Madrid', competition: 'La Liga' }] },
      odds: { homeWin: 5.50, draw: 4.10, awayWin: 1.58, doubleChance1X: 2.35, doubleChanceX2: 1.14, doubleChance12: 1.22, over15Goals: 1.22, under15Goals: 4.10, over25Goals: 1.75, under25Goals: 2.05, bttsYes: 1.85, bttsNo: 1.90, homeWinOrDrawAndOver15: 2.80, awayWinOrDrawAndOver15: 1.42, awayWinOrDrawAndBtts: 2.30, homeWinOrDrawAndBtts: 3.10, homeTeamOver05: 1.55, homeTeamOver15: 3.80, awayTeamOver05: 1.10, awayTeamOver15: 1.55 }
    },
    {
      shortCode: 'int-juv',
      league: 'Serie A (Italy)',
      leagueCode: 'SERIEA',
      country: 'Italy',
      competitionType: 'league',
      matchTime: '20:45',
      venue: 'San Siro, Milan',
      homeTeamKey: 'inter',
      awayTeamKey: 'juventus',
      headToHead: { totalMatches: 10, homeWins: 4, draws: 3, awayWins: 3, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2024-10-27', score: 'Inter 4 - 4 Juventus', competition: 'Serie A' }] },
      odds: { homeWin: 1.85, draw: 3.50, awayWin: 4.20, doubleChance1X: 1.22, doubleChanceX2: 1.92, doubleChance12: 1.28, over15Goals: 1.26, under15Goals: 3.70, over25Goals: 1.85, under25Goals: 1.95, bttsYes: 1.75, bttsNo: 2.00, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.40, awayWinOrDrawAndBtts: 2.70, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.16, homeTeamOver15: 1.80, awayTeamOver05: 1.45, awayTeamOver15: 3.40 }
    },
    {
      shortCode: 'bay-dor',
      league: 'Bundesliga (Germany)',
      leagueCode: 'BUNDESLIGA',
      country: 'Germany',
      competitionType: 'league',
      matchTime: '17:30',
      venue: 'Allianz Arena, Munich',
      homeTeamKey: 'bayern_munich',
      awayTeamKey: 'dortmund',
      headToHead: { totalMatches: 10, homeWins: 7, draws: 2, awayWins: 1, avgGoalsPerGame: 4.2, last3Meetings: [{ date: '2024-11-30', score: 'Dortmund 1 - 1 Bayern Munich', competition: 'Bundesliga' }] },
      odds: { homeWin: 1.48, draw: 5.00, awayWin: 5.80, doubleChance1X: 1.14, doubleChanceX2: 2.65, doubleChance12: 1.16, over15Goals: 1.08, under15Goals: 7.50, over25Goals: 1.30, under25Goals: 3.40, bttsYes: 1.38, bttsNo: 2.90, homeWinOrDrawAndOver15: 1.30, awayWinOrDrawAndOver15: 2.80, awayWinOrDrawAndBtts: 2.95, homeWinOrDrawAndBtts: 1.95, homeTeamOver05: 1.05, homeTeamOver15: 1.32, awayTeamOver05: 1.38, awayTeamOver15: 2.65 }
    },
    {
      shortCode: 'psg-om',
      league: 'Ligue 1 (France)',
      leagueCode: 'GLOBAL',
      country: 'France',
      competitionType: 'league',
      matchTime: '20:45',
      venue: 'Parc des Princes, Paris',
      homeTeamKey: 'psg',
      awayTeamKey: 'marseille',
      headToHead: { totalMatches: 10, homeWins: 7, draws: 1, awayWins: 2, avgGoalsPerGame: 3.3, last3Meetings: [{ date: '2024-10-27', score: 'Marseille 0 - 3 PSG', competition: 'Ligue 1' }] },
      odds: { homeWin: 1.48, draw: 4.80, awayWin: 6.00, doubleChance1X: 1.13, doubleChanceX2: 2.60, doubleChance12: 1.18, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.40, under25Goals: 2.90, bttsYes: 1.52, bttsNo: 2.45, homeWinOrDrawAndOver15: 1.30, awayWinOrDrawAndOver15: 2.80, awayWinOrDrawAndBtts: 3.00, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.06, homeTeamOver15: 1.38, awayTeamOver05: 1.45, awayTeamOver15: 3.10 }
    },
    {
      shortCode: 'nap-rom',
      league: 'Serie A (Italy)',
      leagueCode: 'SERIEA',
      country: 'Italy',
      competitionType: 'league',
      matchTime: '18:00',
      venue: 'Stadio Diego Armando Maradona, Naples',
      homeTeamKey: 'napoli',
      awayTeamKey: 'roma',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 3, awayWins: 1, avgGoalsPerGame: 2.5, last3Meetings: [{ date: '2024-11-24', score: 'Napoli 1 - 0 Roma', competition: 'Serie A' }] },
      odds: { homeWin: 1.78, draw: 3.60, awayWin: 4.60, doubleChance1X: 1.19, doubleChanceX2: 2.05, doubleChance12: 1.28, over15Goals: 1.28, under15Goals: 3.60, over25Goals: 1.90, under25Goals: 1.90, bttsYes: 1.80, bttsNo: 1.95, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.50, awayWinOrDrawAndBtts: 2.80, homeWinOrDrawAndBtts: 2.20, homeTeamOver05: 1.16, homeTeamOver15: 1.82, awayTeamOver05: 1.50, awayTeamOver15: 3.60 }
    },
    {
      shortCode: 'vil-gir',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '17:00',
      venue: 'Estadio de la Cerámica, Villarreal',
      homeTeamKey: 'villarreal',
      awayTeamKey: 'girona',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 1, awayWins: 3, avgGoalsPerGame: 3.2, last3Meetings: [{ date: '2024-12-01', score: 'Villarreal 2 - 2 Girona', competition: 'La Liga' }] },
      odds: { homeWin: 2.05, draw: 3.70, awayWin: 3.40, doubleChance1X: 1.32, doubleChanceX2: 1.78, doubleChance12: 1.27, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.48, under25Goals: 2.60, bttsYes: 1.44, bttsNo: 2.65, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.10, awayWinOrDrawAndBtts: 2.40, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.14, homeTeamOver15: 1.75, awayTeamOver05: 1.28, awayTeamOver15: 2.35 }
    },
    {
      shortCode: 'tot-bha',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '15:00',
      venue: 'Tottenham Hotspur Stadium, London',
      homeTeamKey: 'tottenham',
      awayTeamKey: 'brighton',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 1, awayWins: 3, avgGoalsPerGame: 3.6, last3Meetings: [{ date: '2024-10-06', score: 'Brighton 3 - 2 Tottenham', competition: 'Premier League' }] },
      odds: { homeWin: 1.88, draw: 4.10, awayWin: 3.60, doubleChance1X: 1.28, doubleChanceX2: 1.92, doubleChance12: 1.22, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.38, under25Goals: 3.00, bttsYes: 1.38, bttsNo: 2.90, homeWinOrDrawAndOver15: 1.44, awayWinOrDrawAndOver15: 2.25, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.12, homeTeamOver15: 1.62, awayTeamOver05: 1.28, awayTeamOver15: 2.30 }
    },
    {
      shortCode: 'w-che-ars',
      league: "Women's Super League (WSL)",
      leagueCode: 'WSL',
      country: 'England',
      competitionType: 'league',
      gender: 'women',
      matchTime: '14:00',
      venue: 'Stamford Bridge, London',
      homeTeamKey: 'chelsea_women',
      awayTeamKey: 'arsenal_women',
      headToHead: { totalMatches: 10, homeWins: 6, draws: 2, awayWins: 2, avgGoalsPerGame: 3.4, last3Meetings: [{ date: '2024-10-12', score: 'Arsenal Women 1 - 2 Chelsea Women', competition: 'WSL' }] },
      odds: { homeWin: 1.85, draw: 3.80, awayWin: 3.60, doubleChance1X: 1.26, doubleChanceX2: 1.88, doubleChance12: 1.25, over15Goals: 1.15, under15Goals: 5.20, over25Goals: 1.50, under25Goals: 2.50, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 1.48, awayWinOrDrawAndOver15: 2.20, awayWinOrDrawAndBtts: 2.60, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.12, homeTeamOver15: 1.68, awayTeamOver05: 1.30, awayTeamOver15: 2.40 }
    },
    {
      shortCode: 'w-bar-rma',
      league: 'Liga F (Spain)',
      leagueCode: 'LIGA_F',
      country: 'Spain',
      competitionType: 'league',
      gender: 'women',
      matchTime: '18:00',
      venue: 'Estadi Johan Cruyff, Barcelona',
      homeTeamKey: 'barcelona_femeni',
      awayTeamKey: 'real_madrid_fem',
      headToHead: { totalMatches: 12, homeWins: 12, draws: 0, awayWins: 0, avgGoalsPerGame: 4.3, last3Meetings: [{ date: '2024-11-16', score: 'Real Madrid Fem 0 - 4 Barça Femení', competition: 'Liga F' }] },
      odds: { homeWin: 1.15, draw: 7.50, awayWin: 13.00, doubleChance1X: 1.02, doubleChanceX2: 4.80, doubleChance12: 1.08, over15Goals: 1.05, under15Goals: 9.00, over25Goals: 1.25, under25Goals: 3.80, bttsYes: 1.72, bttsNo: 2.05, homeWinOrDrawAndOver15: 1.12, awayWinOrDrawAndOver15: 5.50, awayWinOrDrawAndBtts: 6.50, homeWinOrDrawAndBtts: 1.85, homeTeamOver05: 1.02, homeTeamOver15: 1.18, awayTeamOver05: 1.70, awayTeamOver15: 4.50 }
    }
  ],

  // ==========================================
  // ROUND 1 (MONDAY Night Football & La Liga Showcase)
  // ==========================================
  [
    {
      shortCode: 'ful-bre',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '20:00',
      venue: 'Craven Cottage, London',
      homeTeamKey: 'fulham',
      awayTeamKey: 'brentford',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 2, awayWins: 3, avgGoalsPerGame: 3.1, last3Meetings: [{ date: '2024-11-04', score: 'Fulham 2 - 1 Brentford', competition: 'Premier League' }] },
      odds: { homeWin: 2.15, draw: 3.50, awayWin: 3.25, doubleChance1X: 1.34, doubleChanceX2: 1.70, doubleChance12: 1.30, over15Goals: 1.20, under15Goals: 4.40, over25Goals: 1.68, under25Goals: 2.15, bttsYes: 1.58, bttsNo: 2.30, homeWinOrDrawAndOver15: 1.68, awayWinOrDrawAndOver15: 2.10, awayWinOrDrawAndBtts: 2.50, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.18, homeTeamOver15: 1.95, awayTeamOver05: 1.30, awayTeamOver15: 2.45 }
    },
    {
      shortCode: 'val-ath',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '21:00',
      venue: 'Mestalla, Valencia',
      homeTeamKey: 'valencia',
      awayTeamKey: 'athletic_club',
      headToHead: { totalMatches: 10, homeWins: 3, draws: 4, awayWins: 3, avgGoalsPerGame: 2.2, last3Meetings: [{ date: '2024-08-28', score: 'Athletic Club 1 - 0 Valencia', competition: 'La Liga' }] },
      odds: { homeWin: 3.10, draw: 3.25, awayWin: 2.35, doubleChance1X: 1.60, doubleChanceX2: 1.36, doubleChance12: 1.33, over15Goals: 1.35, under15Goals: 3.15, over25Goals: 2.10, under25Goals: 1.72, bttsYes: 1.85, bttsNo: 1.90, homeWinOrDrawAndOver15: 2.15, awayWinOrDrawAndOver15: 1.80, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.70, homeTeamOver05: 1.40, homeTeamOver15: 2.90, awayTeamOver05: 1.25, awayTeamOver15: 2.25 }
    },
    {
      shortCode: 'laz-fio',
      league: 'Serie A (Italy)',
      leagueCode: 'SERIEA',
      country: 'Italy',
      competitionType: 'league',
      matchTime: '20:45',
      venue: 'Stadio Olimpico, Rome',
      homeTeamKey: 'lazio',
      awayTeamKey: 'fiorentina',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 1, awayWins: 3, avgGoalsPerGame: 2.7, last3Meetings: [{ date: '2024-09-22', score: 'Fiorentina 2 - 1 Lazio', competition: 'Serie A' }] },
      odds: { homeWin: 2.20, draw: 3.35, awayWin: 3.30, doubleChance1X: 1.33, doubleChanceX2: 1.68, doubleChance12: 1.32, over15Goals: 1.26, under15Goals: 3.70, over25Goals: 1.85, under25Goals: 1.95, bttsYes: 1.70, bttsNo: 2.05, homeWinOrDrawAndOver15: 1.75, awayWinOrDrawAndOver15: 2.25, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.35, homeTeamOver05: 1.22, homeTeamOver15: 2.10, awayTeamOver05: 1.36, awayTeamOver15: 2.80 }
    },
    {
      shortCode: 'scp-por',
      league: 'Primeira Liga (Portugal)',
      leagueCode: 'GLOBAL',
      country: 'Portugal',
      competitionType: 'league',
      matchTime: '20:15',
      venue: 'Estádio José Alvalade, Lisbon',
      homeTeamKey: 'sporting_cp',
      awayTeamKey: 'porto',
      headToHead: { totalMatches: 10, homeWins: 4, draws: 3, awayWins: 3, avgGoalsPerGame: 3.1, last3Meetings: [{ date: '2024-08-31', score: 'Sporting 2 - 0 Porto', competition: 'Primeira Liga' }] },
      odds: { homeWin: 1.95, draw: 3.50, awayWin: 3.80, doubleChance1X: 1.26, doubleChanceX2: 1.85, doubleChance12: 1.28, over15Goals: 1.22, under15Goals: 4.10, over25Goals: 1.75, under25Goals: 2.05, bttsYes: 1.65, bttsNo: 2.15, homeWinOrDrawAndOver15: 1.58, awayWinOrDrawAndOver15: 2.35, awayWinOrDrawAndBtts: 2.70, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.15, homeTeamOver15: 1.88, awayTeamOver05: 1.40, awayTeamOver15: 2.90 }
    },
    {
      shortCode: 'rso-bet',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '19:30',
      venue: 'Reale Arena, San Sebastián',
      homeTeamKey: 'real_sociedad',
      awayTeamKey: 'sevilla',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 2, awayWins: 2, avgGoalsPerGame: 2.5, last3Meetings: [{ date: '2024-11-03', score: 'Sevilla 0 - 2 Real Sociedad', competition: 'La Liga' }] },
      odds: { homeWin: 1.85, draw: 3.40, awayWin: 4.50, doubleChance1X: 1.20, doubleChanceX2: 1.95, doubleChance12: 1.30, over15Goals: 1.32, under15Goals: 3.25, over25Goals: 2.05, under25Goals: 1.75, bttsYes: 1.95, bttsNo: 1.80, homeWinOrDrawAndOver15: 1.65, awayWinOrDrawAndOver15: 2.60, awayWinOrDrawAndBtts: 3.00, homeWinOrDrawAndBtts: 2.35, homeTeamOver05: 1.18, homeTeamOver15: 1.95, awayTeamOver05: 1.55, awayTeamOver15: 3.80 }
    },
    {
      shortCode: 'hil-nas',
      league: 'Saudi Pro League',
      leagueCode: 'GLOBAL',
      country: 'Saudi Arabia',
      competitionType: 'league',
      matchTime: '19:00',
      venue: 'Kingdom Arena, Riyadh',
      homeTeamKey: 'al_hilal',
      awayTeamKey: 'al_nassr',
      headToHead: { totalMatches: 10, homeWins: 6, draws: 2, awayWins: 2, avgGoalsPerGame: 3.8, last3Meetings: [{ date: '2024-11-01', score: 'Al Nassr 1 - 1 Al Hilal', competition: 'Saudi Pro League' }] },
      odds: { homeWin: 1.88, draw: 4.00, awayWin: 3.60, doubleChance1X: 1.28, doubleChanceX2: 1.92, doubleChance12: 1.22, over15Goals: 1.10, under15Goals: 6.50, over25Goals: 1.38, under25Goals: 3.00, bttsYes: 1.36, bttsNo: 3.00, homeWinOrDrawAndOver15: 1.44, awayWinOrDrawAndOver15: 2.25, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.10, homeTeamOver15: 1.55, awayTeamOver05: 1.26, awayTeamOver15: 2.20 }
    },
    {
      shortCode: 'mon-lyo',
      league: 'Ligue 1 (France)',
      leagueCode: 'GLOBAL',
      country: 'France',
      competitionType: 'league',
      matchTime: '20:45',
      venue: 'Stade Louis II, Monaco',
      homeTeamKey: 'monaco',
      awayTeamKey: 'lyon',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 1, awayWins: 3, avgGoalsPerGame: 3.4, last3Meetings: [{ date: '2024-08-24', score: 'Lyon 0 - 2 Monaco', competition: 'Ligue 1' }] },
      odds: { homeWin: 1.85, draw: 3.90, awayWin: 3.80, doubleChance1X: 1.26, doubleChanceX2: 1.92, doubleChance12: 1.24, over15Goals: 1.15, under15Goals: 5.20, over25Goals: 1.50, under25Goals: 2.50, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 1.48, awayWinOrDrawAndOver15: 2.25, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.12, homeTeamOver15: 1.65, awayTeamOver05: 1.32, awayTeamOver15: 2.50 }
    },
    {
      shortCode: 'new-whu',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '20:00',
      venue: "St. James' Park, Newcastle",
      homeTeamKey: 'newcastle',
      awayTeamKey: 'west_ham',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 2, awayWins: 2, avgGoalsPerGame: 3.6, last3Meetings: [{ date: '2024-11-25', score: 'Newcastle 0 - 2 West Ham', competition: 'Premier League' }] },
      odds: { homeWin: 1.55, draw: 4.40, awayWin: 5.50, doubleChance1X: 1.15, doubleChanceX2: 2.45, doubleChance12: 1.20, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.48, under25Goals: 2.60, bttsYes: 1.55, bttsNo: 2.40, homeWinOrDrawAndOver15: 1.35, awayWinOrDrawAndOver15: 2.70, awayWinOrDrawAndBtts: 2.90, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.08, homeTeamOver15: 1.45, awayTeamOver05: 1.45, awayTeamOver15: 3.10 }
    },
    {
      shortCode: 'w-lyo-psg',
      league: 'Première Ligue (France)',
      leagueCode: 'GLOBAL',
      country: 'France',
      competitionType: 'league',
      gender: 'women',
      matchTime: '20:00',
      venue: 'Groupama Stadium, Lyon',
      homeTeamKey: 'lyon_feminin',
      awayTeamKey: 'psg_fem',
      headToHead: { totalMatches: 10, homeWins: 7, draws: 2, awayWins: 1, avgGoalsPerGame: 3.2, last3Meetings: [{ date: '2024-11-03', score: 'PSG Féminine 1 - 0 Lyon Féminin', competition: 'Première Ligue' }] },
      odds: { homeWin: 1.50, draw: 4.20, awayWin: 6.00, doubleChance1X: 1.13, doubleChanceX2: 2.55, doubleChance12: 1.20, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.45, under25Goals: 2.70, bttsYes: 1.62, bttsNo: 2.20, homeWinOrDrawAndOver15: 1.32, awayWinOrDrawAndOver15: 2.80, awayWinOrDrawAndBtts: 3.00, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.06, homeTeamOver15: 1.40, awayTeamOver05: 1.45, awayTeamOver15: 3.20 }
    },
    {
      shortCode: 'w-mci-che',
      league: "Women's Super League (WSL)",
      leagueCode: 'WSL',
      country: 'England',
      competitionType: 'league',
      gender: 'women',
      matchTime: '19:00',
      venue: 'Joie Stadium, Manchester',
      homeTeamKey: 'man_city_women',
      awayTeamKey: 'chelsea_women',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 2, awayWins: 3, avgGoalsPerGame: 3.0, last3Meetings: [{ date: '2024-11-16', score: 'Chelsea Women 2 - 0 Man City Women', competition: 'WSL' }] },
      odds: { homeWin: 2.30, draw: 3.50, awayWin: 2.85, doubleChance1X: 1.40, doubleChanceX2: 1.60, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.80, over25Goals: 1.55, under25Goals: 2.40, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 1.70, awayWinOrDrawAndOver15: 1.95, awayWinOrDrawAndBtts: 2.40, homeWinOrDrawAndBtts: 2.30, homeTeamOver05: 1.18, homeTeamOver15: 1.90, awayTeamOver05: 1.25, awayTeamOver15: 2.20 }
    }
  ],

  // ==========================================
  // ROUND 2 (TUESDAY Champions League & Cup Blockbusters Night 1)
  // ==========================================
  [
    {
      shortCode: 'rma-bay',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Santiago Bernabéu, Madrid',
      homeTeamKey: 'real_madrid',
      awayTeamKey: 'bayern_munich',
      headToHead: { totalMatches: 12, homeWins: 6, draws: 3, awayWins: 3, avgGoalsPerGame: 3.7, last3Meetings: [{ date: '2024-05-08', score: 'Real Madrid 2 - 1 Bayern Munich', competition: 'UCL' }] },
      odds: { homeWin: 2.05, draw: 3.75, awayWin: 3.30, doubleChance1X: 1.32, doubleChanceX2: 1.75, doubleChance12: 1.26, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.42, under25Goals: 2.80, bttsYes: 1.40, bttsNo: 2.80, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.05, awayWinOrDrawAndBtts: 2.35, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.12, homeTeamOver15: 1.68, awayTeamOver05: 1.25, awayTeamOver15: 2.20 }
    },
    {
      shortCode: 'ars-int',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Emirates Stadium, London',
      homeTeamKey: 'arsenal',
      awayTeamKey: 'inter',
      headToHead: { totalMatches: 4, homeWins: 2, draws: 0, awayWins: 2, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2024-11-06', score: 'Inter 1 - 0 Arsenal', competition: 'UCL' }] },
      odds: { homeWin: 1.95, draw: 3.50, awayWin: 3.80, doubleChance1X: 1.26, doubleChanceX2: 1.85, doubleChance12: 1.28, over15Goals: 1.24, under15Goals: 3.90, over25Goals: 1.80, under25Goals: 2.00, bttsYes: 1.72, bttsNo: 2.05, homeWinOrDrawAndOver15: 1.60, awayWinOrDrawAndOver15: 2.35, awayWinOrDrawAndBtts: 2.70, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.16, homeTeamOver15: 1.85, awayTeamOver05: 1.40, awayTeamOver15: 2.90 }
    },
    {
      shortCode: 'juv-psg',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Allianz Stadium, Turin',
      homeTeamKey: 'juventus',
      awayTeamKey: 'psg',
      headToHead: { totalMatches: 4, homeWins: 1, draws: 0, awayWins: 3, avgGoalsPerGame: 2.9, last3Meetings: [{ date: '2022-11-02', score: 'Juventus 1 - 2 PSG', competition: 'UCL' }] },
      odds: { homeWin: 3.20, draw: 3.50, awayWin: 2.20, doubleChance1X: 1.68, doubleChanceX2: 1.34, doubleChance12: 1.30, over15Goals: 1.22, under15Goals: 4.10, over25Goals: 1.72, under25Goals: 2.10, bttsYes: 1.62, bttsNo: 2.20, homeWinOrDrawAndOver15: 2.10, awayWinOrDrawAndOver15: 1.68, awayWinOrDrawAndBtts: 2.50, homeWinOrDrawAndBtts: 2.60, homeTeamOver05: 1.32, homeTeamOver15: 2.50, awayTeamOver05: 1.18, awayTeamOver15: 1.95 }
    },
    {
      shortCode: 'scp-dor',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '20:00',
      venue: 'Estádio José Alvalade, Lisbon',
      homeTeamKey: 'sporting_cp',
      awayTeamKey: 'dortmund',
      headToHead: { totalMatches: 4, homeWins: 2, draws: 0, awayWins: 2, avgGoalsPerGame: 3.0, last3Meetings: [{ date: '2021-11-24', score: 'Sporting 3 - 1 Dortmund', competition: 'UCL' }] },
      odds: { homeWin: 2.25, draw: 3.65, awayWin: 3.00, doubleChance1X: 1.38, doubleChanceX2: 1.62, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.90, over25Goals: 1.55, under25Goals: 2.40, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 1.65, awayWinOrDrawAndOver15: 1.98, awayWinOrDrawAndBtts: 2.40, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.16, homeTeamOver15: 1.85, awayTeamOver05: 1.26, awayTeamOver15: 2.25 }
    },
    {
      shortCode: 'mil-liv',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'San Siro, Milan',
      homeTeamKey: 'milan',
      awayTeamKey: 'liverpool',
      headToHead: { totalMatches: 6, homeWins: 1, draws: 1, awayWins: 4, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2024-09-17', score: 'Milan 1 - 3 Liverpool', competition: 'UCL' }] },
      odds: { homeWin: 3.75, draw: 3.80, awayWin: 1.92, doubleChance1X: 1.88, doubleChanceX2: 1.27, doubleChance12: 1.26, over15Goals: 1.16, under15Goals: 4.90, over25Goals: 1.55, under25Goals: 2.40, bttsYes: 1.52, bttsNo: 2.45, homeWinOrDrawAndOver15: 2.20, awayWinOrDrawAndOver15: 1.55, awayWinOrDrawAndBtts: 2.35, homeWinOrDrawAndBtts: 2.65, homeTeamOver05: 1.34, homeTeamOver15: 2.60, awayTeamOver05: 1.12, awayTeamOver15: 1.70 }
    },
    {
      shortCode: 'ast-mon',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '20:00',
      venue: 'Villa Park, Birmingham',
      homeTeamKey: 'aston_villa',
      awayTeamKey: 'monaco',
      headToHead: { totalMatches: 2, homeWins: 1, draws: 1, awayWins: 0, avgGoalsPerGame: 3.0, last3Meetings: [{ date: '2024-10-02', score: 'Aston Villa 1 - 0 Bayern', competition: 'UCL' }] },
      odds: { homeWin: 2.05, draw: 3.65, awayWin: 3.40, doubleChance1X: 1.32, doubleChanceX2: 1.75, doubleChance12: 1.27, over15Goals: 1.18, under15Goals: 4.60, over25Goals: 1.62, under25Goals: 2.25, bttsYes: 1.55, bttsNo: 2.40, homeWinOrDrawAndOver15: 1.58, awayWinOrDrawAndOver15: 2.10, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.15, homeTeamOver15: 1.82, awayTeamOver05: 1.30, awayTeamOver15: 2.40 }
    },
    {
      shortCode: 'w-bar-lyo',
      league: "UEFA Women's Champions League",
      leagueCode: 'UWCL',
      country: 'Europe',
      competitionType: 'cup',
      gender: 'women',
      matchTime: '18:45',
      venue: 'Estadi Johan Cruyff, Barcelona',
      homeTeamKey: 'barcelona_femeni',
      awayTeamKey: 'lyon_feminin',
      headToHead: { totalMatches: 6, homeWins: 2, draws: 0, awayWins: 4, avgGoalsPerGame: 3.8, last3Meetings: [{ date: '2024-05-25', score: 'Barça Femení 2 - 0 Lyon Féminin', competition: 'UWCL' }] },
      odds: { homeWin: 1.58, draw: 4.20, awayWin: 5.20, doubleChance1X: 1.16, doubleChanceX2: 2.35, doubleChance12: 1.22, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.42, under25Goals: 2.80, bttsYes: 1.50, bttsNo: 2.50, homeWinOrDrawAndOver15: 1.36, awayWinOrDrawAndOver15: 2.65, awayWinOrDrawAndBtts: 2.80, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.08, homeTeamOver15: 1.48, awayTeamOver05: 1.40, awayTeamOver15: 2.90 }
    },
    {
      shortCode: 'w-wob-ars',
      league: "UEFA Women's Champions League",
      leagueCode: 'UWCL',
      country: 'Europe',
      competitionType: 'cup',
      gender: 'women',
      matchTime: '21:00',
      venue: 'AOK Stadion, Wolfsburg',
      homeTeamKey: 'wolfsburg_women',
      awayTeamKey: 'arsenal_women',
      headToHead: { totalMatches: 6, homeWins: 3, draws: 2, awayWins: 1, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2023-05-01', score: 'Arsenal Women 2 - 3 Wolfsburg Women', competition: 'UWCL' }] },
      odds: { homeWin: 2.35, draw: 3.50, awayWin: 2.80, doubleChance1X: 1.42, doubleChanceX2: 1.58, doubleChance12: 1.28, over15Goals: 1.15, under15Goals: 5.20, over25Goals: 1.50, under25Goals: 2.50, bttsYes: 1.45, bttsNo: 2.65, homeWinOrDrawAndOver15: 1.72, awayWinOrDrawAndOver15: 1.92, awayWinOrDrawAndBtts: 2.35, homeWinOrDrawAndBtts: 2.30, homeTeamOver05: 1.18, homeTeamOver15: 1.95, awayTeamOver05: 1.24, awayTeamOver15: 2.15 }
    },
    {
      shortCode: 'sev-vil',
      league: 'Copa del Rey (Spain)',
      leagueCode: 'CUPS',
      country: 'Spain',
      competitionType: 'cup',
      matchTime: '19:00',
      venue: 'Ramón Sánchez-Pizjuán, Seville',
      homeTeamKey: 'sevilla',
      awayTeamKey: 'villarreal',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 2, awayWins: 3, avgGoalsPerGame: 3.0, last3Meetings: [{ date: '2024-08-23', score: 'Sevilla 1 - 2 Villarreal', competition: 'La Liga' }] },
      odds: { homeWin: 2.45, draw: 3.45, awayWin: 2.80, doubleChance1X: 1.44, doubleChanceX2: 1.55, doubleChance12: 1.30, over15Goals: 1.22, under15Goals: 4.10, over25Goals: 1.72, under25Goals: 2.10, bttsYes: 1.60, bttsNo: 2.25, homeWinOrDrawAndOver15: 1.80, awayWinOrDrawAndOver15: 1.95, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.35, homeTeamOver05: 1.22, homeTeamOver15: 2.15, awayTeamOver05: 1.26, awayTeamOver15: 2.30 }
    },
    {
      shortCode: 'lev-stu',
      league: 'DFB-Pokal (Germany)',
      leagueCode: 'CUPS',
      country: 'Germany',
      competitionType: 'cup',
      matchTime: '20:45',
      venue: 'BayArena, Leverkusen',
      homeTeamKey: 'leverkusen',
      awayTeamKey: 'stuttgart',
      headToHead: { totalMatches: 10, homeWins: 6, draws: 4, awayWins: 0, avgGoalsPerGame: 3.6, last3Meetings: [{ date: '2024-11-01', score: 'Leverkusen 0 - 0 Stuttgart', competition: 'Bundesliga' }] },
      odds: { homeWin: 1.75, draw: 4.00, awayWin: 4.20, doubleChance1X: 1.22, doubleChanceX2: 2.05, doubleChance12: 1.24, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.48, under25Goals: 2.60, bttsYes: 1.50, bttsNo: 2.50, homeWinOrDrawAndOver15: 1.44, awayWinOrDrawAndOver15: 2.40, awayWinOrDrawAndBtts: 2.55, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.10, homeTeamOver15: 1.58, awayTeamOver05: 1.34, awayTeamOver15: 2.60 }
    }
  ],

  // ==========================================
  // ROUND 3 (WEDNESDAY Champions League & Cup Blockbusters Night 2)
  // ==========================================
  [
    {
      shortCode: 'bar-mci',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Estadi Olímpic Lluís Companys, Barcelona',
      homeTeamKey: 'barcelona',
      awayTeamKey: 'man_city',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 2, awayWins: 2, avgGoalsPerGame: 3.8, last3Meetings: [{ date: '2024-07-30', score: 'Barcelona 2 - 2 Man City', competition: 'Club Friendly' }] },
      odds: { homeWin: 2.50, draw: 3.80, awayWin: 2.55, doubleChance1X: 1.50, doubleChanceX2: 1.52, doubleChance12: 1.26, over15Goals: 1.10, under15Goals: 6.50, over25Goals: 1.38, under25Goals: 3.00, bttsYes: 1.36, bttsNo: 3.00, homeWinOrDrawAndOver15: 1.75, awayWinOrDrawAndOver15: 1.78, awayWinOrDrawAndBtts: 2.15, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.16, homeTeamOver15: 1.85, awayTeamOver05: 1.16, awayTeamOver15: 1.88 }
    },
    {
      shortCode: 'liv-lev',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Anfield, Liverpool',
      homeTeamKey: 'liverpool',
      awayTeamKey: 'leverkusen',
      headToHead: { totalMatches: 4, homeWins: 3, draws: 0, awayWins: 1, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2024-11-05', score: 'Liverpool 4 - 0 Leverkusen', competition: 'UCL' }] },
      odds: { homeWin: 1.72, draw: 4.10, awayWin: 4.40, doubleChance1X: 1.20, doubleChanceX2: 2.10, doubleChance12: 1.23, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.48, under25Goals: 2.60, bttsYes: 1.50, bttsNo: 2.50, homeWinOrDrawAndOver15: 1.42, awayWinOrDrawAndOver15: 2.45, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.08, homeTeamOver15: 1.52, awayTeamOver05: 1.35, awayTeamOver15: 2.65 }
    },
    {
      shortCode: 'atm-che',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Riyadh Air Metropolitano, Madrid',
      homeTeamKey: 'atletico_madrid',
      awayTeamKey: 'chelsea',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 3, awayWins: 2, avgGoalsPerGame: 2.5, last3Meetings: [{ date: '2021-03-17', score: 'Chelsea 2 - 0 Atlético Madrid', competition: 'UCL' }] },
      odds: { homeWin: 2.10, draw: 3.40, awayWin: 3.50, doubleChance1X: 1.30, doubleChanceX2: 1.72, doubleChance12: 1.32, over15Goals: 1.26, under15Goals: 3.70, over25Goals: 1.85, under25Goals: 1.95, bttsYes: 1.72, bttsNo: 2.05, homeWinOrDrawAndOver15: 1.68, awayWinOrDrawAndOver15: 2.35, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.20, homeTeamOver15: 2.00, awayTeamOver05: 1.40, awayTeamOver15: 2.95 }
    },
    {
      shortCode: 'bvb-mil',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Signal Iduna Park, Dortmund',
      homeTeamKey: 'dortmund',
      awayTeamKey: 'milan',
      headToHead: { totalMatches: 6, homeWins: 3, draws: 1, awayWins: 2, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2023-11-28', score: 'Milan 1 - 3 Dortmund', competition: 'UCL' }] },
      odds: { homeWin: 2.00, draw: 3.65, awayWin: 3.50, doubleChance1X: 1.30, doubleChanceX2: 1.80, doubleChance12: 1.28, over15Goals: 1.18, under15Goals: 4.60, over25Goals: 1.60, under25Goals: 2.30, bttsYes: 1.55, bttsNo: 2.40, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.15, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.14, homeTeamOver15: 1.78, awayTeamOver05: 1.30, awayTeamOver15: 2.40 }
    },
    {
      shortCode: 'ata-tot',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Gewiss Stadium, Bergamo',
      homeTeamKey: 'atalanta',
      awayTeamKey: 'tottenham',
      headToHead: { totalMatches: 2, homeWins: 1, draws: 0, awayWins: 1, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2024-08-14', score: 'Real Madrid 2 - 0 Atalanta', competition: 'UEFA Super Cup' }] },
      odds: { homeWin: 2.25, draw: 3.75, awayWin: 2.95, doubleChance1X: 1.40, doubleChanceX2: 1.65, doubleChance12: 1.26, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.42, under25Goals: 2.80, bttsYes: 1.40, bttsNo: 2.80, homeWinOrDrawAndOver15: 1.62, awayWinOrDrawAndOver15: 1.95, awayWinOrDrawAndBtts: 2.30, homeWinOrDrawAndBtts: 2.20, homeTeamOver05: 1.15, homeTeamOver15: 1.80, awayTeamOver05: 1.22, awayTeamOver15: 2.05 }
    },
    {
      shortCode: 'ben-rma',
      league: 'UEFA Champions League',
      leagueCode: 'UCL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Estádio da Luz, Lisbon',
      homeTeamKey: 'benfica',
      awayTeamKey: 'real_madrid',
      headToHead: { totalMatches: 4, homeWins: 1, draws: 0, awayWins: 3, avgGoalsPerGame: 3.8, last3Meetings: [{ date: '2012-07-27', score: 'Benfica 5 - 2 Real Madrid', competition: 'Club Friendly' }] },
      odds: { homeWin: 4.80, draw: 4.20, awayWin: 1.65, doubleChance1X: 2.20, doubleChanceX2: 1.18, doubleChance12: 1.22, over15Goals: 1.15, under15Goals: 5.20, over25Goals: 1.50, under25Goals: 2.50, bttsYes: 1.52, bttsNo: 2.45, homeWinOrDrawAndOver15: 2.50, awayWinOrDrawAndOver15: 1.44, awayWinOrDrawAndBtts: 2.25, homeWinOrDrawAndBtts: 2.90, homeTeamOver05: 1.42, homeTeamOver15: 3.10, awayTeamOver05: 1.10, awayTeamOver15: 1.55 }
    },
    {
      shortCode: 'w-che-wob',
      league: "UEFA Women's Champions League",
      leagueCode: 'UWCL',
      country: 'Europe',
      competitionType: 'cup',
      gender: 'women',
      matchTime: '18:45',
      venue: 'Stamford Bridge, London',
      homeTeamKey: 'chelsea_women',
      awayTeamKey: 'wolfsburg_women',
      headToHead: { totalMatches: 6, homeWins: 3, draws: 1, awayWins: 2, avgGoalsPerGame: 3.7, last3Meetings: [{ date: '2021-12-16', score: 'Wolfsburg 4 - 0 Chelsea', competition: 'UWCL' }] },
      odds: { homeWin: 1.85, draw: 3.80, awayWin: 3.80, doubleChance1X: 1.25, doubleChanceX2: 1.92, doubleChance12: 1.25, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.45, under25Goals: 2.70, bttsYes: 1.45, bttsNo: 2.65, homeWinOrDrawAndOver15: 1.48, awayWinOrDrawAndOver15: 2.25, awayWinOrDrawAndBtts: 2.60, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.12, homeTeamOver15: 1.68, awayTeamOver05: 1.32, awayTeamOver15: 2.50 }
    },
    {
      shortCode: 'w-rma-mci',
      league: "UEFA Women's Champions League",
      leagueCode: 'UWCL',
      country: 'Europe',
      competitionType: 'cup',
      gender: 'women',
      matchTime: '21:00',
      venue: 'Estadio Alfredo Di Stéfano, Madrid',
      homeTeamKey: 'real_madrid_fem',
      awayTeamKey: 'man_city_women',
      headToHead: { totalMatches: 4, homeWins: 2, draws: 1, awayWins: 1, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2022-08-21', score: 'Real Madrid Fem 1 - 0 Man City Women', competition: 'UWCL' }] },
      odds: { homeWin: 2.65, draw: 3.60, awayWin: 2.45, doubleChance1X: 1.55, doubleChanceX2: 1.46, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.80, over25Goals: 1.55, under25Goals: 2.40, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 1.85, awayWinOrDrawAndOver15: 1.75, awayWinOrDrawAndBtts: 2.30, homeWinOrDrawAndBtts: 2.40, homeTeamOver05: 1.22, homeTeamOver15: 2.05, awayTeamOver05: 1.20, awayTeamOver15: 1.95 }
    },
    {
      shortCode: 'mun-tot',
      league: 'EFL Carabao Cup (England)',
      leagueCode: 'CUPS',
      country: 'England',
      competitionType: 'cup',
      matchTime: '20:00',
      venue: 'Old Trafford, Manchester',
      homeTeamKey: 'man_united',
      awayTeamKey: 'tottenham',
      headToHead: { totalMatches: 10, homeWins: 4, draws: 2, awayWins: 4, avgGoalsPerGame: 3.4, last3Meetings: [{ date: '2024-09-29', score: 'Man United 0 - 3 Tottenham', competition: 'Premier League' }] },
      odds: { homeWin: 2.35, draw: 3.75, awayWin: 2.80, doubleChance1X: 1.44, doubleChanceX2: 1.58, doubleChance12: 1.26, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.42, under25Goals: 2.80, bttsYes: 1.40, bttsNo: 2.80, homeWinOrDrawAndOver15: 1.68, awayWinOrDrawAndOver15: 1.88, awayWinOrDrawAndBtts: 2.30, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.16, homeTeamOver15: 1.85, awayTeamOver05: 1.20, awayTeamOver15: 1.98 }
    },
    {
      shortCode: 'nap-fio',
      league: 'Coppa Italia (Italy)',
      leagueCode: 'CUPS',
      country: 'Italy',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Stadio Diego Armando Maradona, Naples',
      homeTeamKey: 'napoli',
      awayTeamKey: 'fiorentina',
      headToHead: { totalMatches: 8, homeWins: 5, draws: 1, awayWins: 2, avgGoalsPerGame: 3.0, last3Meetings: [{ date: '2024-05-17', score: 'Fiorentina 2 - 2 Napoli', competition: 'Serie A' }] },
      odds: { homeWin: 1.70, draw: 3.80, awayWin: 4.80, doubleChance1X: 1.18, doubleChanceX2: 2.15, doubleChance12: 1.26, over15Goals: 1.24, under15Goals: 3.90, over25Goals: 1.75, under25Goals: 2.05, bttsYes: 1.75, bttsNo: 2.00, homeWinOrDrawAndOver15: 1.48, awayWinOrDrawAndOver15: 2.60, awayWinOrDrawAndBtts: 2.85, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.12, homeTeamOver15: 1.70, awayTeamOver05: 1.50, awayTeamOver15: 3.60 }
    }
  ],

  // ==========================================
  // ROUND 4 (THURSDAY UEFA Europa League & Global Battles)
  // ==========================================
  [
    {
      shortCode: 'mun-por',
      league: 'UEFA Europa League',
      leagueCode: 'UEL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Old Trafford, Manchester',
      homeTeamKey: 'man_united',
      awayTeamKey: 'porto',
      headToHead: { totalMatches: 6, homeWins: 2, draws: 3, awayWins: 1, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2024-10-03', score: 'Porto 3 - 3 Man United', competition: 'Europa League' }] },
      odds: { homeWin: 2.00, draw: 3.65, awayWin: 3.50, doubleChance1X: 1.30, doubleChanceX2: 1.80, doubleChance12: 1.28, over15Goals: 1.18, under15Goals: 4.60, over25Goals: 1.62, under25Goals: 2.25, bttsYes: 1.55, bttsNo: 2.40, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.15, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.14, homeTeamOver15: 1.78, awayTeamOver05: 1.30, awayTeamOver15: 2.40 }
    },
    {
      shortCode: 'tot-rom',
      league: 'UEFA Europa League',
      leagueCode: 'UEL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Tottenham Hotspur Stadium, London',
      homeTeamKey: 'tottenham',
      awayTeamKey: 'roma',
      headToHead: { totalMatches: 4, homeWins: 2, draws: 1, awayWins: 1, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2024-11-28', score: 'Tottenham 2 - 2 Roma', competition: 'Europa League' }] },
      odds: { homeWin: 1.78, draw: 4.00, awayWin: 4.20, doubleChance1X: 1.22, doubleChanceX2: 2.05, doubleChance12: 1.24, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.48, under25Goals: 2.60, bttsYes: 1.50, bttsNo: 2.50, homeWinOrDrawAndOver15: 1.45, awayWinOrDrawAndOver15: 2.40, awayWinOrDrawAndBtts: 2.60, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.10, homeTeamOver15: 1.60, awayTeamOver05: 1.34, awayTeamOver15: 2.65 }
    },
    {
      shortCode: 'ath-laz',
      league: 'UEFA Europa League',
      leagueCode: 'UEL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'San Mamés, Bilbao',
      homeTeamKey: 'athletic_club',
      awayTeamKey: 'lazio',
      headToHead: { totalMatches: 2, homeWins: 1, draws: 1, awayWins: 0, avgGoalsPerGame: 2.5, last3Meetings: [{ date: '2024-11-07', score: 'Ludogorets 1 - 2 Athletic Club', competition: 'Europa League' }] },
      odds: { homeWin: 1.95, draw: 3.50, awayWin: 3.80, doubleChance1X: 1.26, doubleChanceX2: 1.85, doubleChance12: 1.28, over15Goals: 1.25, under15Goals: 3.80, over25Goals: 1.82, under25Goals: 1.98, bttsYes: 1.72, bttsNo: 2.05, homeWinOrDrawAndOver15: 1.60, awayWinOrDrawAndOver15: 2.35, awayWinOrDrawAndBtts: 2.70, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.16, homeTeamOver15: 1.85, awayTeamOver05: 1.40, awayTeamOver15: 2.90 }
    },
    {
      shortCode: 'rso-fra',
      league: 'UEFA Europa League',
      leagueCode: 'UEL',
      country: 'Europe',
      competitionType: 'cup',
      matchTime: '21:00',
      venue: 'Reale Arena, San Sebastián',
      homeTeamKey: 'real_sociedad',
      awayTeamKey: 'frankfurt',
      headToHead: { totalMatches: 2, homeWins: 1, draws: 0, awayWins: 1, avgGoalsPerGame: 3.0, last3Meetings: [{ date: '2024-10-24', score: 'Maccabi Tel Aviv 1 - 2 Real Sociedad', competition: 'Europa League' }] },
      odds: { homeWin: 2.10, draw: 3.50, awayWin: 3.40, doubleChance1X: 1.32, doubleChanceX2: 1.72, doubleChance12: 1.30, over15Goals: 1.22, under15Goals: 4.10, over25Goals: 1.72, under25Goals: 2.10, bttsYes: 1.62, bttsNo: 2.20, homeWinOrDrawAndOver15: 1.68, awayWinOrDrawAndOver15: 2.15, awayWinOrDrawAndBtts: 2.50, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.18, homeTeamOver15: 1.95, awayTeamOver05: 1.32, awayTeamOver15: 2.50 }
    },
    {
      shortCode: 'itt-ahl',
      league: 'Saudi Pro League',
      leagueCode: 'GLOBAL',
      country: 'Saudi Arabia',
      competitionType: 'league',
      matchTime: '19:30',
      venue: 'King Abdullah Sports City, Jeddah',
      homeTeamKey: 'al_ittihad',
      awayTeamKey: 'al_ahli',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 2, awayWins: 3, avgGoalsPerGame: 3.1, last3Meetings: [{ date: '2024-10-31', score: 'Al Ittihad 1 - 0 Al Ahli', competition: 'Saudi Pro League' }] },
      odds: { homeWin: 2.20, draw: 3.65, awayWin: 3.10, doubleChance1X: 1.36, doubleChanceX2: 1.65, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.80, over25Goals: 1.55, under25Goals: 2.40, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 1.65, awayWinOrDrawAndOver15: 2.05, awayWinOrDrawAndBtts: 2.40, homeWinOrDrawAndBtts: 2.20, homeTeamOver05: 1.16, homeTeamOver15: 1.85, awayTeamOver05: 1.28, awayTeamOver15: 2.30 }
    },
    {
      shortCode: 'ast-new',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '20:00',
      venue: 'Villa Park, Birmingham',
      homeTeamKey: 'aston_villa',
      awayTeamKey: 'newcastle',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 2, awayWins: 3, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2024-01-30', score: 'Aston Villa 1 - 3 Newcastle', competition: 'Premier League' }] },
      odds: { homeWin: 2.25, draw: 3.65, awayWin: 2.95, doubleChance1X: 1.38, doubleChanceX2: 1.62, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.90, over25Goals: 1.50, under25Goals: 2.50, bttsYes: 1.45, bttsNo: 2.65, homeWinOrDrawAndOver15: 1.65, awayWinOrDrawAndOver15: 1.95, awayWinOrDrawAndBtts: 2.35, homeWinOrDrawAndBtts: 2.20, homeTeamOver05: 1.18, homeTeamOver15: 1.90, awayTeamOver05: 1.25, awayTeamOver15: 2.20 }
    },
    {
      shortCode: 'w-ars-che',
      league: "UEFA Women's Champions League",
      leagueCode: 'UWCL',
      country: 'Europe',
      competitionType: 'cup',
      gender: 'women',
      matchTime: '20:00',
      venue: 'Emirates Stadium, London',
      homeTeamKey: 'arsenal_women',
      awayTeamKey: 'chelsea_women',
      headToHead: { totalMatches: 10, homeWins: 3, draws: 2, awayWins: 5, avgGoalsPerGame: 3.3, last3Meetings: [{ date: '2024-10-12', score: 'Arsenal Women 1 - 2 Chelsea Women', competition: 'WSL' }] },
      odds: { homeWin: 2.55, draw: 3.60, awayWin: 2.55, doubleChance1X: 1.50, doubleChanceX2: 1.50, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.80, over25Goals: 1.52, under25Goals: 2.45, bttsYes: 1.46, bttsNo: 2.60, homeWinOrDrawAndOver15: 1.78, awayWinOrDrawAndOver15: 1.78, awayWinOrDrawAndBtts: 2.30, homeWinOrDrawAndBtts: 2.30, homeTeamOver05: 1.22, homeTeamOver15: 2.00, awayTeamOver05: 1.22, awayTeamOver15: 2.00 }
    },
    {
      shortCode: 'vil-val',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '19:30',
      venue: 'Estadio de la Cerámica, Villarreal',
      homeTeamKey: 'villarreal',
      awayTeamKey: 'valencia',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 2, awayWins: 2, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2024-08-31', score: 'Valencia 1 - 1 Villarreal', competition: 'La Liga' }] },
      odds: { homeWin: 1.82, draw: 3.70, awayWin: 4.30, doubleChance1X: 1.22, doubleChanceX2: 2.00, doubleChance12: 1.27, over15Goals: 1.20, under15Goals: 4.40, over25Goals: 1.68, under25Goals: 2.15, bttsYes: 1.65, bttsNo: 2.15, homeWinOrDrawAndOver15: 1.50, awayWinOrDrawAndOver15: 2.40, awayWinOrDrawAndBtts: 2.70, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.12, homeTeamOver15: 1.72, awayTeamOver05: 1.42, awayTeamOver15: 3.10 }
    },
    {
      shortCode: 'scp-ben',
      league: 'Primeira Liga (Portugal)',
      leagueCode: 'GLOBAL',
      country: 'Portugal',
      competitionType: 'league',
      matchTime: '20:30',
      venue: 'Estádio José Alvalade, Lisbon',
      homeTeamKey: 'sporting_cp',
      awayTeamKey: 'benfica',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 2, awayWins: 3, avgGoalsPerGame: 3.4, last3Meetings: [{ date: '2024-04-06', score: 'Sporting 2 - 1 Benfica', competition: 'Primeira Liga' }] },
      odds: { homeWin: 2.10, draw: 3.50, awayWin: 3.40, doubleChance1X: 1.32, doubleChanceX2: 1.72, doubleChance12: 1.30, over15Goals: 1.20, under15Goals: 4.40, over25Goals: 1.68, under25Goals: 2.15, bttsYes: 1.58, bttsNo: 2.30, homeWinOrDrawAndOver15: 1.68, awayWinOrDrawAndOver15: 2.15, awayWinOrDrawAndBtts: 2.60, homeWinOrDrawAndBtts: 2.20, homeTeamOver05: 1.18, homeTeamOver15: 1.95, awayTeamOver05: 1.32, awayTeamOver15: 2.50 }
    },
    {
      shortCode: 'w-bar-che',
      league: "UEFA Women's Champions League",
      leagueCode: 'UWCL',
      country: 'Europe',
      competitionType: 'cup',
      gender: 'women',
      matchTime: '18:45',
      venue: 'Estadi Johan Cruyff, Barcelona',
      homeTeamKey: 'barcelona_femeni',
      awayTeamKey: 'chelsea_women',
      headToHead: { totalMatches: 6, homeWins: 4, draws: 1, awayWins: 1, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2024-04-27', score: 'Chelsea Women 0 - 2 Barça Femení', competition: 'UWCL' }] },
      odds: { homeWin: 1.42, draw: 4.80, awayWin: 6.50, doubleChance1X: 1.10, doubleChanceX2: 2.80, doubleChance12: 1.18, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.40, under25Goals: 2.90, bttsYes: 1.60, bttsNo: 2.25, homeWinOrDrawAndOver15: 1.28, awayWinOrDrawAndOver15: 3.00, awayWinOrDrawAndBtts: 3.20, homeWinOrDrawAndBtts: 1.98, homeTeamOver05: 1.05, homeTeamOver15: 1.34, awayTeamOver05: 1.50, awayTeamOver15: 3.40 }
    }
  ],

  // ==========================================
  // ROUND 5 (FRIDAY Night Football Opener)
  // ==========================================
  [
    {
      shortCode: 'mun-ful',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '20:00',
      venue: 'Old Trafford, Manchester',
      homeTeamKey: 'man_united',
      awayTeamKey: 'fulham',
      headToHead: { totalMatches: 8, homeWins: 6, draws: 1, awayWins: 1, avgGoalsPerGame: 2.9, last3Meetings: [{ date: '2024-08-16', score: 'Man United 1 - 0 Fulham', competition: 'Premier League' }] },
      odds: { homeWin: 1.60, draw: 4.20, awayWin: 5.25, doubleChance1X: 1.16, doubleChanceX2: 2.35, doubleChance12: 1.22, over15Goals: 1.18, under15Goals: 4.60, over25Goals: 1.58, under25Goals: 2.35, bttsYes: 1.62, bttsNo: 2.20, homeWinOrDrawAndOver15: 1.38, awayWinOrDrawAndOver15: 2.65, awayWinOrDrawAndBtts: 2.80, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.10, homeTeamOver15: 1.55, awayTeamOver05: 1.45, awayTeamOver15: 3.10 }
    },
    {
      shortCode: 'sev-val',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '21:00',
      venue: 'Ramón Sánchez-Pizjuán, Seville',
      homeTeamKey: 'sevilla',
      awayTeamKey: 'valencia',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 3, awayWins: 1, avgGoalsPerGame: 2.4, last3Meetings: [{ date: '2024-02-17', score: 'Valencia 0 - 0 Sevilla', competition: 'La Liga' }] },
      odds: { homeWin: 2.05, draw: 3.35, awayWin: 3.75, doubleChance1X: 1.28, doubleChanceX2: 1.80, doubleChance12: 1.32, over15Goals: 1.32, under15Goals: 3.25, over25Goals: 2.05, under25Goals: 1.75, bttsYes: 1.85, bttsNo: 1.90, homeWinOrDrawAndOver15: 1.75, awayWinOrDrawAndOver15: 2.40, awayWinOrDrawAndBtts: 2.80, homeWinOrDrawAndBtts: 2.40, homeTeamOver05: 1.20, homeTeamOver15: 2.05, awayTeamOver05: 1.45, awayTeamOver15: 3.40 }
    },
    {
      shortCode: 'dor-sge',
      league: 'Bundesliga (Germany)',
      leagueCode: 'BUNDESLIGA',
      country: 'Germany',
      competitionType: 'league',
      matchTime: '20:30',
      venue: 'Signal Iduna Park, Dortmund',
      homeTeamKey: 'dortmund',
      awayTeamKey: 'frankfurt',
      headToHead: { totalMatches: 8, homeWins: 5, draws: 2, awayWins: 1, avgGoalsPerGame: 3.8, last3Meetings: [{ date: '2024-08-24', score: 'Dortmund 2 - 0 Frankfurt', competition: 'Bundesliga' }] },
      odds: { homeWin: 1.75, draw: 4.20, awayWin: 4.20, doubleChance1X: 1.22, doubleChanceX2: 2.05, doubleChance12: 1.22, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.42, under25Goals: 2.80, bttsYes: 1.42, bttsNo: 2.75, homeWinOrDrawAndOver15: 1.44, awayWinOrDrawAndOver15: 2.35, awayWinOrDrawAndBtts: 2.50, homeWinOrDrawAndBtts: 2.02, homeTeamOver05: 1.10, homeTeamOver15: 1.55, awayTeamOver05: 1.32, awayTeamOver15: 2.50 }
    },
    {
      shortCode: 'mar-lyo',
      league: 'Ligue 1 (France)',
      leagueCode: 'GLOBAL',
      country: 'France',
      competitionType: 'league',
      matchTime: '21:00',
      venue: 'Stade Vélodrome, Marseille',
      homeTeamKey: 'marseille',
      awayTeamKey: 'lyon',
      headToHead: { totalMatches: 10, homeWins: 4, draws: 2, awayWins: 4, avgGoalsPerGame: 3.2, last3Meetings: [{ date: '2024-09-22', score: 'Lyon 2 - 3 Marseille', competition: 'Ligue 1' }] },
      odds: { homeWin: 1.95, draw: 3.80, awayWin: 3.60, doubleChance1X: 1.28, doubleChanceX2: 1.85, doubleChance12: 1.26, over15Goals: 1.15, under15Goals: 5.20, over25Goals: 1.50, under25Goals: 2.50, bttsYes: 1.45, bttsNo: 2.65, homeWinOrDrawAndOver15: 1.52, awayWinOrDrawAndOver15: 2.15, awayWinOrDrawAndBtts: 2.50, homeWinOrDrawAndBtts: 2.10, homeTeamOver05: 1.12, homeTeamOver15: 1.70, awayTeamOver05: 1.30, awayTeamOver15: 2.40 }
    },
    {
      shortCode: 'ata-rom',
      league: 'Serie A (Italy)',
      leagueCode: 'SERIEA',
      country: 'Italy',
      competitionType: 'league',
      matchTime: '20:45',
      venue: 'Gewiss Stadium, Bergamo',
      homeTeamKey: 'atalanta',
      awayTeamKey: 'roma',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 2, awayWins: 2, avgGoalsPerGame: 2.9, last3Meetings: [{ date: '2024-12-02', score: 'Roma 0 - 2 Atalanta', competition: 'Serie A' }] },
      odds: { homeWin: 1.75, draw: 3.80, awayWin: 4.50, doubleChance1X: 1.20, doubleChanceX2: 2.05, doubleChance12: 1.26, over15Goals: 1.22, under15Goals: 4.10, over25Goals: 1.72, under25Goals: 2.10, bttsYes: 1.70, bttsNo: 2.05, homeWinOrDrawAndOver15: 1.50, awayWinOrDrawAndOver15: 2.50, awayWinOrDrawAndBtts: 2.75, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.12, homeTeamOver15: 1.72, awayTeamOver05: 1.45, awayTeamOver15: 3.30 }
    },
    {
      shortCode: 'por-scp',
      league: 'Primeira Liga (Portugal)',
      leagueCode: 'GLOBAL',
      country: 'Portugal',
      competitionType: 'league',
      matchTime: '20:15',
      venue: 'Estádio do Dragão, Porto',
      homeTeamKey: 'porto',
      awayTeamKey: 'sporting_cp',
      headToHead: { totalMatches: 10, homeWins: 3, draws: 4, awayWins: 3, avgGoalsPerGame: 2.9, last3Meetings: [{ date: '2024-08-31', score: 'Sporting 2 - 0 Porto', competition: 'Primeira Liga' }] },
      odds: { homeWin: 2.45, draw: 3.40, awayWin: 2.85, doubleChance1X: 1.42, doubleChanceX2: 1.55, doubleChance12: 1.30, over15Goals: 1.24, under15Goals: 3.90, over25Goals: 1.80, under25Goals: 2.00, bttsYes: 1.65, bttsNo: 2.15, homeWinOrDrawAndOver15: 1.80, awayWinOrDrawAndOver15: 2.00, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.35, homeTeamOver05: 1.24, homeTeamOver15: 2.20, awayTeamOver05: 1.30, awayTeamOver15: 2.50 }
    },
    {
      shortCode: 'nas-hil',
      league: 'Saudi Pro League',
      leagueCode: 'GLOBAL',
      country: 'Saudi Arabia',
      competitionType: 'league',
      matchTime: '19:00',
      venue: 'Al-Awwal Park, Riyadh',
      homeTeamKey: 'al_nassr',
      awayTeamKey: 'al_hilal',
      headToHead: { totalMatches: 10, homeWins: 2, draws: 3, awayWins: 5, avgGoalsPerGame: 3.7, last3Meetings: [{ date: '2024-11-01', score: 'Al Nassr 1 - 1 Al Hilal', competition: 'Saudi Pro League' }] },
      odds: { homeWin: 3.10, draw: 3.80, awayWin: 2.10, doubleChance1X: 1.70, doubleChanceX2: 1.36, doubleChance12: 1.26, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.40, under25Goals: 2.90, bttsYes: 1.38, bttsNo: 2.90, homeWinOrDrawAndOver15: 2.05, awayWinOrDrawAndOver15: 1.55, awayWinOrDrawAndBtts: 2.45, homeWinOrDrawAndBtts: 2.45, homeTeamOver05: 1.22, homeTeamOver15: 2.10, awayTeamOver05: 1.12, awayTeamOver15: 1.65 }
    },
    {
      shortCode: 'w-ars-mci',
      league: "Women's Super League (WSL)",
      leagueCode: 'WSL',
      country: 'England',
      competitionType: 'league',
      gender: 'women',
      matchTime: '19:30',
      venue: 'Emirates Stadium, London',
      homeTeamKey: 'arsenal_women',
      awayTeamKey: 'man_city_women',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 2, awayWins: 3, avgGoalsPerGame: 3.2, last3Meetings: [{ date: '2024-09-22', score: 'Arsenal 2 - 2 Man City', competition: 'WSL' }] },
      odds: { homeWin: 2.45, draw: 3.60, awayWin: 2.70, doubleChance1X: 1.46, doubleChanceX2: 1.55, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.80, over25Goals: 1.52, under25Goals: 2.45, bttsYes: 1.46, bttsNo: 2.60, homeWinOrDrawAndOver15: 1.75, awayWinOrDrawAndOver15: 1.85, awayWinOrDrawAndBtts: 2.30, homeWinOrDrawAndBtts: 2.25, homeTeamOver05: 1.20, homeTeamOver15: 1.95, awayTeamOver05: 1.22, awayTeamOver15: 2.05 }
    },
    {
      shortCode: 'w-rma-bar',
      league: 'Liga F (Spain)',
      leagueCode: 'LIGA_F',
      country: 'Spain',
      competitionType: 'league',
      gender: 'women',
      matchTime: '19:00',
      venue: 'Estadio Alfredo Di Stéfano, Madrid',
      homeTeamKey: 'real_madrid_fem',
      awayTeamKey: 'barcelona_femeni',
      headToHead: { totalMatches: 12, homeWins: 0, draws: 0, awayWins: 12, avgGoalsPerGame: 4.3, last3Meetings: [{ date: '2024-11-16', score: 'Real Madrid Fem 0 - 4 Barça Femení', competition: 'Liga F' }] },
      odds: { homeWin: 11.00, draw: 6.50, awayWin: 1.18, doubleChance1X: 4.20, doubleChanceX2: 1.04, doubleChance12: 1.10, over15Goals: 1.06, under15Goals: 8.50, over25Goals: 1.28, under25Goals: 3.50, bttsYes: 1.75, bttsNo: 2.00, homeWinOrDrawAndOver15: 4.80, awayWinOrDrawAndOver15: 1.16, awayWinOrDrawAndBtts: 1.95, homeWinOrDrawAndBtts: 5.80, homeTeamOver05: 1.65, homeTeamOver15: 4.20, awayTeamOver05: 1.02, awayTeamOver15: 1.22 }
    },
    {
      shortCode: 'lev-rbl',
      league: 'Bundesliga (Germany)',
      leagueCode: 'BUNDESLIGA',
      country: 'Germany',
      competitionType: 'league',
      matchTime: '20:30',
      venue: 'BayArena, Leverkusen',
      homeTeamKey: 'leverkusen',
      awayTeamKey: 'leipzig',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 1, awayWins: 3, avgGoalsPerGame: 3.5, last3Meetings: [{ date: '2024-08-31', score: 'Leverkusen 2 - 3 Leipzig', competition: 'Bundesliga' }] },
      odds: { homeWin: 1.85, draw: 3.90, awayWin: 3.80, doubleChance1X: 1.26, doubleChanceX2: 1.92, doubleChance12: 1.24, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.45, under25Goals: 2.70, bttsYes: 1.44, bttsNo: 2.65, homeWinOrDrawAndOver15: 1.48, awayWinOrDrawAndOver15: 2.25, awayWinOrDrawAndBtts: 2.55, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.10, homeTeamOver15: 1.65, awayTeamOver05: 1.30, awayTeamOver15: 2.45 }
    }
  ],

  // ==========================================
  // ROUND 6 (SATURDAY Weekend Super Matchdays)
  // ==========================================
  [
    {
      shortCode: 'liv-mun',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '12:30',
      venue: 'Anfield, Liverpool',
      homeTeamKey: 'liverpool',
      awayTeamKey: 'man_united',
      headToHead: { totalMatches: 12, homeWins: 6, draws: 4, awayWins: 2, avgGoalsPerGame: 3.8, last3Meetings: [{ date: '2024-09-01', score: 'Man United 0 - 3 Liverpool', competition: 'Premier League' }] },
      odds: { homeWin: 1.55, draw: 4.60, awayWin: 5.40, doubleChance1X: 1.15, doubleChanceX2: 2.45, doubleChance12: 1.19, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.40, under25Goals: 2.90, bttsYes: 1.48, bttsNo: 2.55, homeWinOrDrawAndOver15: 1.32, awayWinOrDrawAndOver15: 2.70, awayWinOrDrawAndBtts: 2.85, homeWinOrDrawAndBtts: 1.95, homeTeamOver05: 1.06, homeTeamOver15: 1.42, awayTeamOver05: 1.40, awayTeamOver15: 2.90 }
    },
    {
      shortCode: 'ars-che',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '15:00',
      venue: 'Emirates Stadium, London',
      homeTeamKey: 'arsenal',
      awayTeamKey: 'chelsea',
      headToHead: { totalMatches: 10, homeWins: 6, draws: 2, awayWins: 2, avgGoalsPerGame: 3.2, last3Meetings: [{ date: '2024-11-10', score: 'Chelsea 1 - 1 Arsenal', competition: 'Premier League' }] },
      odds: { homeWin: 1.85, draw: 3.80, awayWin: 4.10, doubleChance1X: 1.24, doubleChanceX2: 1.95, doubleChance12: 1.26, over15Goals: 1.18, under15Goals: 4.60, over25Goals: 1.62, under25Goals: 2.25, bttsYes: 1.58, bttsNo: 2.30, homeWinOrDrawAndOver15: 1.50, awayWinOrDrawAndOver15: 2.30, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.14, homeTeamOver15: 1.72, awayTeamOver05: 1.38, awayTeamOver15: 2.80 }
    },
    {
      shortCode: 'mci-tot',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '17:30',
      venue: 'Etihad Stadium, Manchester',
      homeTeamKey: 'man_city',
      awayTeamKey: 'tottenham',
      headToHead: { totalMatches: 10, homeWins: 5, draws: 2, awayWins: 3, avgGoalsPerGame: 3.7, last3Meetings: [{ date: '2024-11-23', score: 'Man City 0 - 4 Tottenham', competition: 'Premier League' }] },
      odds: { homeWin: 1.50, draw: 4.80, awayWin: 5.60, doubleChance1X: 1.15, doubleChanceX2: 2.55, doubleChance12: 1.18, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.38, under25Goals: 3.00, bttsYes: 1.45, bttsNo: 2.65, homeWinOrDrawAndOver15: 1.36, awayWinOrDrawAndOver15: 2.80, awayWinOrDrawAndBtts: 3.10, homeWinOrDrawAndBtts: 2.02, homeTeamOver05: 1.06, homeTeamOver15: 1.40, awayTeamOver05: 1.40, awayTeamOver15: 2.80 }
    },
    {
      shortCode: 'rma-atm',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '21:00',
      venue: 'Santiago Bernabéu, Madrid',
      homeTeamKey: 'real_madrid',
      awayTeamKey: 'atletico_madrid',
      headToHead: { totalMatches: 12, homeWins: 5, draws: 5, awayWins: 2, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2024-09-29', score: 'Atlético Madrid 1 - 1 Real Madrid', competition: 'La Liga' }] },
      odds: { homeWin: 1.95, draw: 3.60, awayWin: 3.80, doubleChance1X: 1.28, doubleChanceX2: 1.85, doubleChance12: 1.28, over15Goals: 1.20, under15Goals: 4.40, over25Goals: 1.70, under25Goals: 2.10, bttsYes: 1.62, bttsNo: 2.20, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.30, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.20, homeTeamOver05: 1.15, homeTeamOver15: 1.82, awayTeamOver05: 1.38, awayTeamOver15: 2.85 }
    },
    {
      shortCode: 'bar-ath',
      league: 'La Liga (Spain)',
      leagueCode: 'LALIGA',
      country: 'Spain',
      competitionType: 'league',
      matchTime: '19:00',
      venue: 'Estadi Olímpic Lluís Companys, Barcelona',
      homeTeamKey: 'barcelona',
      awayTeamKey: 'athletic_club',
      headToHead: { totalMatches: 10, homeWins: 7, draws: 2, awayWins: 1, avgGoalsPerGame: 3.1, last3Meetings: [{ date: '2024-08-24', score: 'Barcelona 2 - 1 Athletic Club', competition: 'La Liga' }] },
      odds: { homeWin: 1.62, draw: 4.20, awayWin: 5.00, doubleChance1X: 1.18, doubleChanceX2: 2.30, doubleChance12: 1.22, over15Goals: 1.16, under15Goals: 4.90, over25Goals: 1.55, under25Goals: 2.40, bttsYes: 1.58, bttsNo: 2.30, homeWinOrDrawAndOver15: 1.40, awayWinOrDrawAndOver15: 2.60, awayWinOrDrawAndBtts: 2.80, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.08, homeTeamOver15: 1.55, awayTeamOver05: 1.42, awayTeamOver15: 3.00 }
    },
    {
      shortCode: 'rbl-bay',
      league: 'Bundesliga (Germany)',
      leagueCode: 'BUNDESLIGA',
      country: 'Germany',
      competitionType: 'league',
      matchTime: '15:30',
      venue: 'Red Bull Arena, Leipzig',
      homeTeamKey: 'leipzig',
      awayTeamKey: 'bayern_munich',
      headToHead: { totalMatches: 10, homeWins: 2, draws: 3, awayWins: 5, avgGoalsPerGame: 3.9, last3Meetings: [{ date: '2024-02-24', score: 'Bayern 2 - 1 Leipzig', competition: 'Bundesliga' }] },
      odds: { homeWin: 3.60, draw: 4.20, awayWin: 1.90, doubleChance1X: 1.90, doubleChanceX2: 1.28, doubleChance12: 1.22, over15Goals: 1.12, under15Goals: 6.00, over25Goals: 1.40, under25Goals: 2.90, bttsYes: 1.40, bttsNo: 2.80, homeWinOrDrawAndOver15: 2.10, awayWinOrDrawAndOver15: 1.55, awayWinOrDrawAndBtts: 2.25, homeWinOrDrawAndBtts: 2.65, homeTeamOver05: 1.26, homeTeamOver15: 2.25, awayTeamOver05: 1.11, awayTeamOver15: 1.62 }
    },
    {
      shortCode: 'mil-nap',
      league: 'Serie A (Italy)',
      leagueCode: 'SERIEA',
      country: 'Italy',
      competitionType: 'league',
      matchTime: '20:45',
      venue: 'San Siro, Milan',
      homeTeamKey: 'milan',
      awayTeamKey: 'napoli',
      headToHead: { totalMatches: 10, homeWins: 4, draws: 2, awayWins: 4, avgGoalsPerGame: 2.8, last3Meetings: [{ date: '2024-10-29', score: 'Milan 0 - 2 Napoli', competition: 'Serie A' }] },
      odds: { homeWin: 2.30, draw: 3.40, awayWin: 3.10, doubleChance1X: 1.38, doubleChanceX2: 1.62, doubleChance12: 1.32, over15Goals: 1.24, under15Goals: 3.90, over25Goals: 1.80, under25Goals: 2.00, bttsYes: 1.65, bttsNo: 2.15, homeWinOrDrawAndOver15: 1.78, awayWinOrDrawAndOver15: 2.15, awayWinOrDrawAndBtts: 2.50, homeWinOrDrawAndBtts: 2.35, homeTeamOver05: 1.22, homeTeamOver15: 2.10, awayTeamOver05: 1.32, awayTeamOver15: 2.60 }
    },
    {
      shortCode: 'juv-mil',
      league: 'Serie A (Italy)',
      leagueCode: 'SERIEA',
      country: 'Italy',
      competitionType: 'league',
      matchTime: '18:00',
      venue: 'Allianz Stadium, Turin',
      homeTeamKey: 'juventus',
      awayTeamKey: 'milan',
      headToHead: { totalMatches: 10, homeWins: 3, draws: 4, awayWins: 3, avgGoalsPerGame: 2.1, last3Meetings: [{ date: '2024-11-23', score: 'Milan 0 - 0 Juventus', competition: 'Serie A' }] },
      odds: { homeWin: 2.25, draw: 3.30, awayWin: 3.30, doubleChance1X: 1.34, doubleChanceX2: 1.65, doubleChance12: 1.33, over15Goals: 1.35, under15Goals: 3.15, over25Goals: 2.10, under25Goals: 1.72, bttsYes: 1.85, bttsNo: 1.90, homeWinOrDrawAndOver15: 1.82, awayWinOrDrawAndOver15: 2.25, awayWinOrDrawAndBtts: 2.75, homeWinOrDrawAndBtts: 2.45, homeTeamOver05: 1.25, homeTeamOver15: 2.25, awayTeamOver05: 1.42, awayTeamOver15: 3.00 }
    },
    {
      shortCode: 'ast-ars',
      league: 'Premier League (England)',
      leagueCode: 'EPL',
      country: 'England',
      competitionType: 'league',
      matchTime: '12:30',
      venue: 'Villa Park, Birmingham',
      homeTeamKey: 'aston_villa',
      awayTeamKey: 'arsenal',
      headToHead: { totalMatches: 8, homeWins: 3, draws: 0, awayWins: 5, avgGoalsPerGame: 3.0, last3Meetings: [{ date: '2024-08-24', score: 'Aston Villa 0 - 2 Arsenal', competition: 'Premier League' }] },
      odds: { homeWin: 3.80, draw: 3.75, awayWin: 1.92, doubleChance1X: 1.85, doubleChanceX2: 1.26, doubleChance12: 1.26, over15Goals: 1.22, under15Goals: 4.10, over25Goals: 1.68, under25Goals: 2.15, bttsYes: 1.62, bttsNo: 2.20, homeWinOrDrawAndOver15: 2.25, awayWinOrDrawAndOver15: 1.60, awayWinOrDrawAndBtts: 2.65, homeWinOrDrawAndBtts: 2.45, homeTeamOver05: 1.38, homeTeamOver15: 2.80, awayTeamOver05: 1.16, awayTeamOver15: 1.85 }
    },
    {
      shortCode: 'w-che-mci',
      league: "Women's Super League (WSL)",
      leagueCode: 'WSL',
      country: 'England',
      competitionType: 'league',
      gender: 'women',
      matchTime: '12:30',
      venue: 'Stamford Bridge, London',
      homeTeamKey: 'chelsea_women',
      awayTeamKey: 'man_city_women',
      headToHead: { totalMatches: 8, homeWins: 4, draws: 2, awayWins: 2, avgGoalsPerGame: 3.2, last3Meetings: [{ date: '2024-11-16', score: 'Chelsea Women 2 - 0 Man City Women', competition: 'WSL' }] },
      odds: { homeWin: 1.95, draw: 3.60, awayWin: 3.50, doubleChance1X: 1.30, doubleChanceX2: 1.82, doubleChance12: 1.28, over15Goals: 1.16, under15Goals: 4.80, over25Goals: 1.55, under25Goals: 2.40, bttsYes: 1.50, bttsNo: 2.50, homeWinOrDrawAndOver15: 1.55, awayWinOrDrawAndOver15: 2.20, awayWinOrDrawAndBtts: 2.55, homeWinOrDrawAndBtts: 2.15, homeTeamOver05: 1.14, homeTeamOver15: 1.78, awayTeamOver05: 1.32, awayTeamOver15: 2.50 }
    },
    {
      shortCode: 'w-lyo-wob',
      league: "UEFA Women's Champions League",
      leagueCode: 'UWCL',
      country: 'Europe',
      competitionType: 'cup',
      gender: 'women',
      matchTime: '16:00',
      venue: 'Groupama Stadium, Lyon',
      homeTeamKey: 'lyon_feminin',
      awayTeamKey: 'wolfsburg_women',
      headToHead: { totalMatches: 8, homeWins: 5, draws: 1, awayWins: 2, avgGoalsPerGame: 3.6, last3Meetings: [{ date: '2024-10-17', score: 'Wolfsburg Women 0 - 2 Lyon Féminin', competition: 'UWCL' }] },
      odds: { homeWin: 1.55, draw: 4.20, awayWin: 5.50, doubleChance1X: 1.15, doubleChanceX2: 2.45, doubleChance12: 1.20, over15Goals: 1.14, under15Goals: 5.50, over25Goals: 1.45, under25Goals: 2.70, bttsYes: 1.55, bttsNo: 2.35, homeWinOrDrawAndOver15: 1.35, awayWinOrDrawAndOver15: 2.75, awayWinOrDrawAndBtts: 2.90, homeWinOrDrawAndBtts: 2.05, homeTeamOver05: 1.08, homeTeamOver15: 1.48, awayTeamOver05: 1.42, awayTeamOver15: 3.00 }
    }
  ]
];
