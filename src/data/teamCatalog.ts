import { TeamTactics } from '../types';

export const ALL_TEAMS: Record<string, TeamTactics> = {
  // --- SPAIN: LA LIGA ---
  barcelona: {
    id: 'barcelona',
    name: 'FC Barcelona',
    shortName: 'Barcelona',
    code: 'BAR',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#004D98',
    secondaryColor: '#A50044',
    standing: { position: 2, played: 24, won: 18, drawn: 4, lost: 2, goalsFor: 62, goalsAgainst: 24, goalDifference: 38, points: 58, formLast5: 'W-W-W-D-W', zone: 'title_race' },
    overallRating: 89, attackRating: 92, midfieldRating: 90, defenceRating: 84, homeAdvantageRating: 6,
    avgGoalsScored: 2.7, avgGoalsConceded: 1.1, bttsRatePct: 62, over15RatePct: 92, over25RatePct: 76, cleanSheetPct: 38,
    tacticalStyle: 'High Line, Rapid Flank Transitions, High Press',
    keyPlayers: [
      { name: 'Lamine Yamal', position: 'FWD', rating: 91, goalsSeason: 11, assistsSeason: 14, status: 'in_form', impactSummary: 'Generational 1v1 threat.' },
      { name: 'Robert Lewandowski', position: 'FWD', rating: 89, goalsSeason: 22, assistsSeason: 5, status: 'key_man', impactSummary: 'Elite box predator.' },
      { name: 'Pedri', position: 'MID', rating: 90, goalsSeason: 6, assistsSeason: 9, status: 'in_form', impactSummary: 'Metronomic midfield orchestrator.' }
    ],
    last5Matches: [
      { opponent: 'Valencia', isHome: true, result: 'W', teamGoals: 4, opponentGoals: 1, date: '2026-08-10', competition: 'La Liga' },
      { opponent: 'Villarreal', isHome: false, result: 'W', teamGoals: 3, opponentGoals: 2, date: '2026-08-03', competition: 'La Liga' },
      { opponent: 'Milan', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-07-28', competition: 'Club Friendly' }
    ]
  },
  real_madrid: {
    id: 'real_madrid',
    name: 'Real Madrid CF',
    shortName: 'Real Madrid',
    code: 'RMA',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#FEBE10',
    secondaryColor: '#00529F',
    standing: { position: 1, played: 24, won: 19, drawn: 5, lost: 0, goalsFor: 65, goalsAgainst: 21, goalDifference: 44, points: 62, formLast5: 'W-W-W-W-D', zone: 'title_race' },
    overallRating: 92, attackRating: 95, midfieldRating: 91, defenceRating: 87, homeAdvantageRating: 7,
    avgGoalsScored: 2.8, avgGoalsConceded: 0.9, bttsRatePct: 54, over15RatePct: 90, over25RatePct: 74, cleanSheetPct: 46,
    tacticalStyle: 'Devastating Counter-Attack & Dynamic Individual Brilliance',
    keyPlayers: [
      { name: 'Kylian Mbappé', position: 'FWD', rating: 94, goalsSeason: 26, assistsSeason: 8, status: 'in_form', impactSummary: 'World-class pace and finishing.' },
      { name: 'Vinícius Júnior', position: 'FWD', rating: 93, goalsSeason: 20, assistsSeason: 14, status: 'key_man', impactSummary: 'Best 1v1 dribbler in world football.' },
      { name: 'Jude Bellingham', position: 'MID', rating: 91, goalsSeason: 16, assistsSeason: 11, status: 'fit', impactSummary: 'Dominant box-crashing midfielder.' }
    ],
    last5Matches: [
      { opponent: 'Atalanta', isHome: true, result: 'W', teamGoals: 3, opponentGoals: 0, date: '2026-08-12', competition: 'UEFA Super Cup' },
      { opponent: 'Chelsea', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-04', competition: 'Club Friendly' }
    ]
  },
  atletico_madrid: {
    id: 'atletico_madrid',
    name: 'Atlético de Madrid',
    shortName: 'Atlético',
    code: 'ATM',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#CB3524',
    secondaryColor: '#272E61',
    standing: { position: 3, played: 24, won: 16, drawn: 5, lost: 3, goalsFor: 49, goalsAgainst: 22, goalDifference: 27, points: 53, formLast5: 'W-W-D-W-L', zone: 'champions_league' },
    overallRating: 88, attackRating: 89, midfieldRating: 87, defenceRating: 89, homeAdvantageRating: 7,
    avgGoalsScored: 2.1, avgGoalsConceded: 0.9, bttsRatePct: 48, over15RatePct: 82, over25RatePct: 62, cleanSheetPct: 48,
    tacticalStyle: 'Combative Defensive Block & Direct Rapid Transitions (Álvarez/Griezmann)',
    keyPlayers: [
      { name: 'Antoine Griezmann', position: 'FWD', rating: 90, goalsSeason: 15, assistsSeason: 12, status: 'key_man', impactSummary: 'Tactical genius roaming between lines.' },
      { name: 'Julián Álvarez', position: 'FWD', rating: 88, goalsSeason: 16, assistsSeason: 6, status: 'in_form', impactSummary: 'Relentless presser and clinical finisher.' }
    ],
    last5Matches: [
      { opponent: 'Juventus', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-08-11', competition: 'Club Friendly' },
      { opponent: 'Getafe', isHome: false, result: 'W', teamGoals: 3, opponentGoals: 0, date: '2026-08-03', competition: 'La Liga' }
    ]
  },
  sevilla: {
    id: 'sevilla',
    name: 'Sevilla FC',
    shortName: 'Sevilla',
    code: 'SEV',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#D4001F',
    secondaryColor: '#FFFFFF',
    standing: { position: 11, played: 24, won: 8, drawn: 7, lost: 9, goalsFor: 34, goalsAgainst: 37, goalDifference: -3, points: 31, formLast5: 'W-D-W-L-D', zone: 'mid_table' },
    overallRating: 81, attackRating: 82, midfieldRating: 80, defenceRating: 79, homeAdvantageRating: 6,
    avgGoalsScored: 1.6, avgGoalsConceded: 1.5, bttsRatePct: 68, over15RatePct: 84, over25RatePct: 60, cleanSheetPct: 24,
    tacticalStyle: 'Aggressive Home Press, Wide Overlaps & Aerial Box Delivery',
    keyPlayers: [
      { name: 'Dodi Lukebakio', position: 'FWD', rating: 83, goalsSeason: 10, assistsSeason: 4, status: 'in_form', impactSummary: 'Dynamic direct winger.' },
      { name: 'Isaac Romero', position: 'FWD', rating: 81, goalsSeason: 8, assistsSeason: 5, status: 'key_man', impactSummary: 'High pressing forward.' }
    ],
    last5Matches: [
      { opponent: 'Getafe', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-09', competition: 'La Liga' }
    ]
  },
  athletic_club: {
    id: 'athletic_club',
    name: 'Athletic Club Bilbao',
    shortName: 'Athletic Club',
    code: 'ATH',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#EE2524',
    secondaryColor: '#000000',
    standing: { position: 5, played: 24, won: 13, drawn: 6, lost: 5, goalsFor: 42, goalsAgainst: 26, goalDifference: 16, points: 45, formLast5: 'W-W-D-W-D', zone: 'europa_league' },
    overallRating: 85, attackRating: 87, midfieldRating: 84, defenceRating: 85, homeAdvantageRating: 8,
    avgGoalsScored: 1.9, avgGoalsConceded: 1.1, bttsRatePct: 56, over15RatePct: 84, over25RatePct: 58, cleanSheetPct: 42,
    tacticalStyle: 'Fierce San Mamés High Press, Explosive Williams Brothers on Flanks',
    keyPlayers: [
      { name: 'Nico Williams', position: 'FWD', rating: 89, goalsSeason: 12, assistsSeason: 15, status: 'key_man', impactSummary: 'Lightning winger with elite 1v1 take-ons.' },
      { name: 'Iñaki Williams', position: 'FWD', rating: 84, goalsSeason: 14, assistsSeason: 6, status: 'in_form', impactSummary: 'Powerful runner stretching backlines.' }
    ],
    last5Matches: [
      { opponent: 'Osasuna', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-10', competition: 'La Liga' }
    ]
  },
  real_sociedad: {
    id: 'real_sociedad',
    name: 'Real Sociedad',
    shortName: 'Real Sociedad',
    code: 'RSO',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#0067B1',
    secondaryColor: '#FFFFFF',
    standing: { position: 6, played: 24, won: 12, drawn: 7, lost: 5, goalsFor: 38, goalsAgainst: 25, goalDifference: 13, points: 43, formLast5: 'W-D-W-L-W', zone: 'europa_league' },
    overallRating: 84, attackRating: 84, midfieldRating: 86, defenceRating: 83, homeAdvantageRating: 6,
    avgGoalsScored: 1.7, avgGoalsConceded: 1.1, bttsRatePct: 50, over15RatePct: 78, over25RatePct: 52, cleanSheetPct: 40,
    tacticalStyle: 'Structured Possession, Compact Press, Kubo & Oyarzabal Chemistry',
    keyPlayers: [
      { name: 'Takefusa Kubo', position: 'FWD', rating: 86, goalsSeason: 9, assistsSeason: 8, status: 'in_form', impactSummary: 'Creative inverted winger.' },
      { name: 'Mikel Oyarzabal', position: 'FWD', rating: 85, goalsSeason: 13, assistsSeason: 5, status: 'key_man', impactSummary: 'Clutch captain and leader.' }
    ],
    last5Matches: [
      { opponent: 'Union Berlin', isHome: true, result: 'W', teamGoals: 1, opponentGoals: 0, date: '2026-08-09', competition: 'Club Friendly' }
    ]
  },
  villarreal: {
    id: 'villarreal',
    name: 'Villarreal CF',
    shortName: 'Villarreal',
    code: 'VIL',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#FFE600',
    secondaryColor: '#005CA9',
    standing: { position: 7, played: 24, won: 11, drawn: 6, lost: 7, goalsFor: 44, goalsAgainst: 38, goalDifference: 6, points: 39, formLast5: 'W-W-D-L-W', zone: 'mid_table' },
    overallRating: 83, attackRating: 86, midfieldRating: 82, defenceRating: 80, homeAdvantageRating: 5,
    avgGoalsScored: 2.0, avgGoalsConceded: 1.6, bttsRatePct: 72, over15RatePct: 88, over25RatePct: 68, cleanSheetPct: 22,
    tacticalStyle: 'High-Scoring Vertical Transitions, Ayoze Pérez and Baena Creativity',
    keyPlayers: [
      { name: 'Álex Baena', position: 'MID', rating: 86, goalsSeason: 6, assistsSeason: 14, status: 'key_man', impactSummary: 'Top assist generator in La Liga.' },
      { name: 'Ayoze Pérez', position: 'FWD', rating: 83, goalsSeason: 12, assistsSeason: 4, status: 'in_form', impactSummary: 'Clinical in-box opportunist.' }
    ],
    last5Matches: [
      { opponent: 'Arsenal', isHome: false, result: 'L', teamGoals: 1, opponentGoals: 3, date: '2026-08-08', competition: 'Club Friendly' }
    ]
  },
  girona: {
    id: 'girona',
    name: 'Girona FC',
    shortName: 'Girona',
    code: 'GIR',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#CC0000',
    secondaryColor: '#FFFFFF',
    standing: { position: 8, played: 24, won: 10, drawn: 6, lost: 8, goalsFor: 40, goalsAgainst: 34, goalDifference: 6, points: 36, formLast5: 'L-W-D-W-L', zone: 'mid_table' },
    overallRating: 82, attackRating: 84, midfieldRating: 82, defenceRating: 80, homeAdvantageRating: 5,
    avgGoalsScored: 1.8, avgGoalsConceded: 1.5, bttsRatePct: 64, over15RatePct: 86, over25RatePct: 64, cleanSheetPct: 26,
    tacticalStyle: 'Fluid Positional Play, Dynamic Cutbacks & High Press',
    keyPlayers: [
      { name: 'Viktor Tsygankov', position: 'FWD', rating: 84, goalsSeason: 9, assistsSeason: 8, status: 'key_man', impactSummary: 'Clever winger with wicked left foot.' },
      { name: 'Yangel Herrera', position: 'MID', rating: 81, goalsSeason: 5, assistsSeason: 3, status: 'fit', impactSummary: 'Midfield ball winner.' }
    ],
    last5Matches: [
      { opponent: 'Bournemouth', isHome: true, result: 'L', teamGoals: 2, opponentGoals: 3, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  mallorca: {
    id: 'mallorca',
    name: 'RCD Mallorca',
    shortName: 'Mallorca',
    code: 'MLL',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#E20613',
    secondaryColor: '#000000',
    standing: { position: 14, played: 24, won: 6, drawn: 9, lost: 9, goalsFor: 25, goalsAgainst: 33, goalDifference: -8, points: 27, formLast5: 'D-W-W-D-D', zone: 'mid_table' },
    overallRating: 75, attackRating: 73, midfieldRating: 75, defenceRating: 77, homeAdvantageRating: 5,
    avgGoalsScored: 1.1, avgGoalsConceded: 1.4, bttsRatePct: 48, over15RatePct: 70, over25RatePct: 42, cleanSheetPct: 28,
    tacticalStyle: 'Low-Block 5-4-1 Defensive Structure, Long Balls & Set-Pieces',
    keyPlayers: [
      { name: 'Vedat Muriqi', position: 'FWD', rating: 78, goalsSeason: 10, assistsSeason: 3, status: 'fit', impactSummary: 'Physical target man.' }
    ],
    last5Matches: [
      { opponent: 'Bologna', isHome: true, result: 'D', teamGoals: 1, opponentGoals: 1, date: '2026-08-08', competition: 'Club Friendly' }
    ]
  },
  valencia: {
    id: 'valencia',
    name: 'Valencia CF',
    shortName: 'Valencia',
    code: 'VAL',
    country: 'Spain',
    league: 'La Liga',
    logoColor: '#F38118',
    secondaryColor: '#000000',
    standing: { position: 12, played: 24, won: 8, drawn: 6, lost: 10, goalsFor: 31, goalsAgainst: 36, goalDifference: -5, points: 30, formLast5: 'L-L-W-D-W', zone: 'mid_table' },
    overallRating: 79, attackRating: 79, midfieldRating: 80, defenceRating: 79, homeAdvantageRating: 6,
    avgGoalsScored: 1.4, avgGoalsConceded: 1.5, bttsRatePct: 58, over15RatePct: 78, over25RatePct: 54, cleanSheetPct: 26,
    tacticalStyle: 'Mestalla High Intensity, Youthful Wingers & Direct Counters',
    keyPlayers: [
      { name: 'Hugo Duro', position: 'FWD', rating: 81, goalsSeason: 13, assistsSeason: 3, status: 'in_form', impactSummary: 'Relentless pressing centre-forward.' },
      { name: 'Javi Guerra', position: 'MID', rating: 81, goalsSeason: 5, assistsSeason: 4, status: 'fit', impactSummary: 'Graceful box-to-box midfielder.' }
    ],
    last5Matches: [
      { opponent: 'Frankfurt', isHome: true, result: 'W', teamGoals: 3, opponentGoals: 2, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },

  // --- ENGLAND: PREMIER LEAGUE ---
  man_city: {
    id: 'man_city',
    name: 'Manchester City',
    shortName: 'Man City',
    code: 'MCI',
    country: 'England',
    league: 'Premier League',
    logoColor: '#6CABDD',
    secondaryColor: '#1C2C5B',
    standing: { position: 1, played: 26, won: 20, drawn: 5, lost: 1, goalsFor: 71, goalsAgainst: 25, goalDifference: 46, points: 65, formLast5: 'W-W-D-W-W', zone: 'title_race' },
    overallRating: 92, attackRating: 94, midfieldRating: 93, defenceRating: 88, homeAdvantageRating: 6,
    avgGoalsScored: 2.9, avgGoalsConceded: 0.9, bttsRatePct: 56, over15RatePct: 92, over25RatePct: 78, cleanSheetPct: 44,
    tacticalStyle: 'Positional Play, Total Control & Overloading Half-Spaces',
    keyPlayers: [
      { name: 'Erling Haaland', position: 'FWD', rating: 93, goalsSeason: 28, assistsSeason: 4, status: 'in_form', impactSummary: 'Unstoppable finisher.' },
      { name: 'Kevin De Bruyne', position: 'MID', rating: 90, goalsSeason: 8, assistsSeason: 16, status: 'key_man', impactSummary: 'Pinpoint vision and crosser.' },
      { name: 'Phil Foden', position: 'FWD', rating: 89, goalsSeason: 18, assistsSeason: 10, status: 'fit', impactSummary: 'Explosive dribbler.' }
    ],
    last5Matches: [
      { opponent: 'Man United', isHome: false, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-10', competition: 'FA Community Shield' }
    ]
  },
  arsenal: {
    id: 'arsenal',
    name: 'Arsenal FC',
    shortName: 'Arsenal',
    code: 'ARS',
    country: 'England',
    league: 'Premier League',
    logoColor: '#EF0107',
    secondaryColor: '#063672',
    standing: { position: 2, played: 26, won: 19, drawn: 6, lost: 1, goalsFor: 63, goalsAgainst: 22, goalDifference: 41, points: 63, formLast5: 'W-W-L-W-W', zone: 'title_race' },
    overallRating: 90, attackRating: 89, midfieldRating: 90, defenceRating: 92, homeAdvantageRating: 6,
    avgGoalsScored: 2.4, avgGoalsConceded: 0.7, bttsRatePct: 44, over15RatePct: 82, over25RatePct: 62, cleanSheetPct: 52,
    tacticalStyle: 'Stifling Defensive Rigidity, Set-Piece Mastery, Symmetrical Overloads',
    keyPlayers: [
      { name: 'Bukayo Saka', position: 'FWD', rating: 90, goalsSeason: 16, assistsSeason: 14, status: 'key_man', impactSummary: 'Unstoppable 1v1 creator.' },
      { name: 'Martin Ødegaard', position: 'MID', rating: 89, goalsSeason: 12, assistsSeason: 13, status: 'in_form', impactSummary: 'Press-resistant playmaker.' },
      { name: 'William Saliba', position: 'DEF', rating: 91, goalsSeason: 2, assistsSeason: 1, status: 'in_form', impactSummary: 'Rolls-royce defender.' }
    ],
    last5Matches: [
      { opponent: 'Lyon', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-08-11', competition: 'Emirates Cup' }
    ]
  },
  liverpool: {
    id: 'liverpool',
    name: 'Liverpool FC',
    shortName: 'Liverpool',
    code: 'LIV',
    country: 'England',
    league: 'Premier League',
    logoColor: '#C8102E',
    secondaryColor: '#00B2A9',
    standing: { position: 3, played: 26, won: 18, drawn: 6, lost: 2, goalsFor: 66, goalsAgainst: 27, goalDifference: 39, points: 60, formLast5: 'W-W-W-W-W', zone: 'champions_league' },
    overallRating: 90, attackRating: 92, midfieldRating: 89, defenceRating: 88, homeAdvantageRating: 7,
    avgGoalsScored: 2.5, avgGoalsConceded: 1.1, bttsRatePct: 64, over15RatePct: 90, over25RatePct: 72, cleanSheetPct: 36,
    tacticalStyle: 'Arne Slot Controlled Possession, Relentless Counter-Press & Dynamic Wing Attacks',
    keyPlayers: [
      { name: 'Luis Díaz', position: 'FWD', rating: 89, goalsSeason: 17, assistsSeason: 9, status: 'key_man', impactSummary: 'Electric wide forward with lethal 1v1 dribbling.' },
      { name: 'Cody Gakpo', position: 'FWD', rating: 87, goalsSeason: 15, assistsSeason: 8, status: 'in_form', impactSummary: 'Clinical versatile Dutch attacker.' },
      { name: 'Virgil van Dijk', position: 'DEF', rating: 90, goalsSeason: 4, assistsSeason: 2, status: 'key_man', impactSummary: 'Club captain and elite aerial commander.' },
      { name: 'Alexis Mac Allister', position: 'MID', rating: 88, goalsSeason: 7, assistsSeason: 10, status: 'in_form', impactSummary: 'Midfield metronome and tempo controller.' }
    ],
    last5Matches: [
      { opponent: 'Sevilla', isHome: true, result: 'W', teamGoals: 4, opponentGoals: 1, date: '2026-08-11', competition: 'Club Friendly' }
    ]
  },
  chelsea: {
    id: 'chelsea',
    name: 'Chelsea FC',
    shortName: 'Chelsea',
    code: 'CHE',
    country: 'England',
    league: 'Premier League',
    logoColor: '#034694',
    secondaryColor: '#EE242C',
    standing: { position: 6, played: 26, won: 12, drawn: 6, lost: 8, goalsFor: 52, goalsAgainst: 41, goalDifference: 11, points: 42, formLast5: 'D-L-L-W-W', zone: 'europa_league' },
    overallRating: 84, attackRating: 86, midfieldRating: 84, defenceRating: 80, homeAdvantageRating: 5,
    avgGoalsScored: 2.1, avgGoalsConceded: 1.6, bttsRatePct: 70, over15RatePct: 88, over25RatePct: 68, cleanSheetPct: 22,
    tacticalStyle: 'High-Tempo Build Up, Explosive Inverted Wingers, Vulnerable Rest Defence',
    keyPlayers: [
      { name: 'Cole Palmer', position: 'FWD', rating: 90, goalsSeason: 22, assistsSeason: 12, status: 'key_man', impactSummary: 'Clutch creative talisman.' },
      { name: 'Nicolas Jackson', position: 'FWD', rating: 82, goalsSeason: 14, assistsSeason: 6, status: 'fit', impactSummary: 'Athletic channel runner.' }
    ],
    last5Matches: [
      { opponent: 'Inter', isHome: true, result: 'D', teamGoals: 1, opponentGoals: 1, date: '2026-08-11', competition: 'Club Friendly' }
    ]
  },
  man_united: {
    id: 'man_united',
    name: 'Manchester United',
    shortName: 'Man United',
    code: 'MUN',
    country: 'England',
    league: 'Premier League',
    logoColor: '#DA291C',
    secondaryColor: '#FBE122',
    standing: { position: 5, played: 26, won: 14, drawn: 4, lost: 8, goalsFor: 46, goalsAgainst: 38, goalDifference: 8, points: 46, formLast5: 'W-L-W-W-D', zone: 'europa_league' },
    overallRating: 84, attackRating: 85, midfieldRating: 85, defenceRating: 82, homeAdvantageRating: 6,
    avgGoalsScored: 1.9, avgGoalsConceded: 1.5, bttsRatePct: 66, over15RatePct: 86, over25RatePct: 64, cleanSheetPct: 28,
    tacticalStyle: 'Direct Wing Penetrations, Bruno Fernandes Key Passes & Aggressive Press',
    keyPlayers: [
      { name: 'Bruno Fernandes', position: 'MID', rating: 88, goalsSeason: 14, assistsSeason: 13, status: 'key_man', impactSummary: 'Captains match flow and creates xA.' },
      { name: 'Alejandro Garnacho', position: 'FWD', rating: 84, goalsSeason: 12, assistsSeason: 7, status: 'in_form', impactSummary: 'Dynamic direct runner.' }
    ],
    last5Matches: [
      { opponent: 'Fulham', isHome: true, result: 'W', teamGoals: 1, opponentGoals: 0, date: '2026-08-12', competition: 'Premier League' }
    ]
  },
  tottenham: {
    id: 'tottenham',
    name: 'Tottenham Hotspur',
    shortName: 'Tottenham',
    code: 'TOT',
    country: 'England',
    league: 'Premier League',
    logoColor: '#132257',
    secondaryColor: '#FFFFFF',
    standing: { position: 4, played: 26, won: 15, drawn: 5, lost: 6, goalsFor: 58, goalsAgainst: 42, goalDifference: 16, points: 50, formLast5: 'W-W-L-D-W', zone: 'champions_league' },
    overallRating: 85, attackRating: 88, midfieldRating: 85, defenceRating: 80, homeAdvantageRating: 6,
    avgGoalsScored: 2.3, avgGoalsConceded: 1.7, bttsRatePct: 76, over15RatePct: 92, over25RatePct: 76, cleanSheetPct: 20,
    tacticalStyle: 'Ange-Ball High Line, Inverted Fullbacks, Ultra Aggressive Front-Foot Style',
    keyPlayers: [
      { name: 'Son Heung-min', position: 'FWD', rating: 88, goalsSeason: 17, assistsSeason: 10, status: 'key_man', impactSummary: 'Lethal both-footed finishing.' },
      { name: 'Dominic Solanke', position: 'FWD', rating: 84, goalsSeason: 15, assistsSeason: 4, status: 'fit', impactSummary: 'Dominant box target.' }
    ],
    last5Matches: [
      { opponent: 'Bayern', isHome: true, result: 'L', teamGoals: 2, opponentGoals: 3, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  aston_villa: {
    id: 'aston_villa',
    name: 'Aston Villa',
    shortName: 'Aston Villa',
    code: 'AVL',
    country: 'England',
    league: 'Premier League',
    logoColor: '#95BFE5',
    secondaryColor: '#670E36',
    standing: { position: 7, played: 26, won: 13, drawn: 5, lost: 8, goalsFor: 49, goalsAgainst: 39, goalDifference: 10, points: 44, formLast5: 'W-L-W-D-W', zone: 'mid_table' },
    overallRating: 84, attackRating: 86, midfieldRating: 84, defenceRating: 82, homeAdvantageRating: 6,
    avgGoalsScored: 2.0, avgGoalsConceded: 1.5, bttsRatePct: 68, over15RatePct: 88, over25RatePct: 66, cleanSheetPct: 28,
    tacticalStyle: 'Unai Emery High Offside Trap, Quick Breaking Transitions & Watkins Runs',
    keyPlayers: [
      { name: 'Ollie Watkins', position: 'FWD', rating: 87, goalsSeason: 19, assistsSeason: 13, status: 'key_man', impactSummary: 'Unstoppable transition striker.' },
      { name: 'Morgan Rogers', position: 'MID', rating: 83, goalsSeason: 8, assistsSeason: 7, status: 'in_form', impactSummary: 'Powerful driving ball carrier.' }
    ],
    last5Matches: [
      { opponent: 'Dortmund', isHome: false, result: 'L', teamGoals: 0, opponentGoals: 2, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  newcastle: {
    id: 'newcastle',
    name: 'Newcastle United',
    shortName: 'Newcastle',
    code: 'NEW',
    country: 'England',
    league: 'Premier League',
    logoColor: '#241F20',
    secondaryColor: '#41B6E6',
    standing: { position: 8, played: 26, won: 12, drawn: 6, lost: 8, goalsFor: 50, goalsAgainst: 40, goalDifference: 10, points: 42, formLast5: 'W-W-D-L-W', zone: 'mid_table' },
    overallRating: 84, attackRating: 87, midfieldRating: 84, defenceRating: 82, homeAdvantageRating: 7,
    avgGoalsScored: 2.1, avgGoalsConceded: 1.5, bttsRatePct: 65, over15RatePct: 88, over25RatePct: 68, cleanSheetPct: 30,
    tacticalStyle: 'St James\' Park High Intensity Pressing & Isak/Gordon Speed Breaks',
    keyPlayers: [
      { name: 'Alexander Isak', position: 'FWD', rating: 88, goalsSeason: 21, assistsSeason: 5, status: 'key_man', impactSummary: 'Graceful and clinical striker.' },
      { name: 'Anthony Gordon', position: 'FWD', rating: 85, goalsSeason: 11, assistsSeason: 10, status: 'in_form', impactSummary: 'Direct speed and high press engine.' }
    ],
    last5Matches: [
      { opponent: 'Brest', isHome: true, result: 'W', teamGoals: 1, opponentGoals: 0, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  brighton: {
    id: 'brighton',
    name: 'Brighton & Hove Albion',
    shortName: 'Brighton',
    code: 'BHA',
    country: 'England',
    league: 'Premier League',
    logoColor: '#0057B8',
    secondaryColor: '#FFCD00',
    standing: { position: 9, played: 26, won: 10, drawn: 8, lost: 8, goalsFor: 44, goalsAgainst: 40, goalDifference: 4, points: 38, formLast5: 'W-W-W-D-L', zone: 'mid_table' },
    overallRating: 82, attackRating: 84, midfieldRating: 82, defenceRating: 80, homeAdvantageRating: 5,
    avgGoalsScored: 1.8, avgGoalsConceded: 1.5, bttsRatePct: 70, over15RatePct: 86, over25RatePct: 64, cleanSheetPct: 24,
    tacticalStyle: 'Hurzeler High Press, Mitoma 1v1 Overloads, High Goal Matches',
    keyPlayers: [
      { name: 'Kaoru Mitoma', position: 'FWD', rating: 85, goalsSeason: 9, assistsSeason: 8, status: 'key_man', impactSummary: 'Master of 1v1 dribbling.' },
      { name: 'João Pedro', position: 'FWD', rating: 83, goalsSeason: 12, assistsSeason: 5, status: 'in_form', impactSummary: 'Skillful deep-lying attacker.' }
    ],
    last5Matches: [
      { opponent: 'Villarreal', isHome: true, result: 'W', teamGoals: 4, opponentGoals: 0, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  wolves: {
    id: 'wolves',
    name: 'Wolverhampton Wanderers',
    shortName: 'Wolves',
    code: 'WOL',
    country: 'England',
    league: 'Premier League',
    logoColor: '#FDB913',
    secondaryColor: '#231F20',
    standing: { position: 13, played: 26, won: 8, drawn: 5, lost: 13, goalsFor: 35, goalsAgainst: 47, goalDifference: -12, points: 29, formLast5: 'L-W-L-L-L', zone: 'mid_table' },
    overallRating: 76, attackRating: 77, midfieldRating: 76, defenceRating: 75, homeAdvantageRating: 4,
    avgGoalsScored: 1.3, avgGoalsConceded: 1.7, bttsRatePct: 62, over15RatePct: 80, over25RatePct: 56, cleanSheetPct: 18,
    tacticalStyle: 'Compact 5-3-2 Mid-Block, Fast Direct Counters',
    keyPlayers: [
      { name: 'Matheus Cunha', position: 'FWD', rating: 82, goalsSeason: 12, assistsSeason: 7, status: 'key_man', impactSummary: 'Creative powerhouse.' }
    ],
    last5Matches: [
      { opponent: 'Rayo Vallecano', isHome: true, result: 'L', teamGoals: 0, opponentGoals: 1, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  ipswich: {
    id: 'ipswich',
    name: 'Ipswich Town',
    shortName: 'Ipswich',
    code: 'IPS',
    country: 'England',
    league: 'Premier League',
    logoColor: '#002B49',
    secondaryColor: '#E03A3E',
    standing: { position: 18, played: 26, won: 3, drawn: 8, lost: 15, goalsFor: 26, goalsAgainst: 52, goalDifference: -26, points: 17, formLast5: 'W-W-L-W-W', zone: 'relegation' },
    overallRating: 73, attackRating: 74, midfieldRating: 72, defenceRating: 71, homeAdvantageRating: 4,
    avgGoalsScored: 1.2, avgGoalsConceded: 1.9, bttsRatePct: 66, over15RatePct: 86, over25RatePct: 62, cleanSheetPct: 14,
    tacticalStyle: 'Energetic High Pressing, High Defensive Line',
    keyPlayers: [
      { name: 'Liam Delap', position: 'FWD', rating: 78, goalsSeason: 9, assistsSeason: 2, status: 'fit', impactSummary: 'Aggressive powerful striker.' }
    ],
    last5Matches: [
      { opponent: 'Nice', isHome: true, result: 'W', teamGoals: 1, opponentGoals: 0, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  fulham: {
    id: 'fulham',
    name: 'Fulham FC',
    shortName: 'Fulham',
    code: 'FUL',
    country: 'England',
    league: 'Premier League',
    logoColor: '#FFFFFF',
    secondaryColor: '#000000',
    standing: { position: 11, played: 26, won: 9, drawn: 6, lost: 11, goalsFor: 37, goalsAgainst: 41, goalDifference: -4, points: 33, formLast5: 'W-L-W-D-L', zone: 'mid_table' },
    overallRating: 78, attackRating: 79, midfieldRating: 79, defenceRating: 78, homeAdvantageRating: 5,
    avgGoalsScored: 1.4, avgGoalsConceded: 1.5, bttsRatePct: 58, over15RatePct: 80, over25RatePct: 54, cleanSheetPct: 26,
    tacticalStyle: 'Marco Silva High-Tempo Flank Crosses & Iwobi Creativity',
    keyPlayers: [
      { name: 'Emile Smith Rowe', position: 'MID', rating: 82, goalsSeason: 6, assistsSeason: 5, status: 'in_form', impactSummary: 'Intelligent half-space runner.' }
    ],
    last5Matches: [
      { opponent: 'Hoffenheim', isHome: false, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },

  // --- GERMANY: BUNDESLIGA ---
  bayern_munich: {
    id: 'bayern_munich',
    name: 'FC Bayern München',
    shortName: 'Bayern',
    code: 'BAY',
    country: 'Germany',
    league: 'Bundesliga',
    logoColor: '#DC052D',
    secondaryColor: '#0066B2',
    standing: { position: 1, played: 22, won: 17, drawn: 5, lost: 0, goalsFor: 64, goalsAgainst: 22, goalDifference: 42, points: 56, formLast5: 'W-W-D-L-W', zone: 'title_race' },
    overallRating: 91, attackRating: 94, midfieldRating: 89, defenceRating: 87, homeAdvantageRating: 7,
    avgGoalsScored: 2.9, avgGoalsConceded: 1.0, bttsRatePct: 60, over15RatePct: 94, over25RatePct: 80, cleanSheetPct: 40,
    tacticalStyle: 'Overwhelming Attacking Overloads, Vertical Precision & High Press',
    keyPlayers: [
      { name: 'Harry Kane', position: 'FWD', rating: 93, goalsSeason: 36, assistsSeason: 10, status: 'in_form', impactSummary: 'Complete number 9.' },
      { name: 'Jamal Musiala', position: 'MID', rating: 91, goalsSeason: 15, assistsSeason: 12, status: 'key_man', impactSummary: 'Unbelievable close-control dribbler.' },
      { name: 'Michael Olise', position: 'FWD', rating: 87, goalsSeason: 12, assistsSeason: 11, status: 'in_form', impactSummary: 'Creative inverted winger.' }
    ],
    last5Matches: [
      { opponent: 'Tottenham', isHome: true, result: 'W', teamGoals: 3, opponentGoals: 2, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  dortmund: {
    id: 'dortmund',
    name: 'Borussia Dortmund',
    shortName: 'Dortmund',
    code: 'BVB',
    country: 'Germany',
    league: 'Bundesliga',
    logoColor: '#FDE100',
    secondaryColor: '#000000',
    standing: { position: 4, played: 22, won: 12, drawn: 5, lost: 5, goalsFor: 48, goalsAgainst: 30, goalDifference: 18, points: 41, formLast5: 'W-D-W-L-W', zone: 'champions_league' },
    overallRating: 86, attackRating: 87, midfieldRating: 85, defenceRating: 83, homeAdvantageRating: 7,
    avgGoalsScored: 2.3, avgGoalsConceded: 1.3, bttsRatePct: 64, over15RatePct: 88, over25RatePct: 70, cleanSheetPct: 32,
    tacticalStyle: 'Fast Transition Offence, Yellow Wall Fortress, Dynamic Wing Play',
    keyPlayers: [
      { name: 'Serhou Guirassy', position: 'FWD', rating: 86, goalsSeason: 18, assistsSeason: 4, status: 'fit', impactSummary: 'Dominant target man.' },
      { name: 'Julian Brandt', position: 'MID', rating: 85, goalsSeason: 9, assistsSeason: 13, status: 'in_form', impactSummary: 'Primary creative engine.' }
    ],
    last5Matches: [
      { opponent: 'Aston Villa', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  leverkusen: {
    id: 'leverkusen',
    name: 'Bayer 04 Leverkusen',
    shortName: 'Leverkusen',
    code: 'B04',
    country: 'Germany',
    league: 'Bundesliga',
    logoColor: '#E32221',
    secondaryColor: '#000000',
    standing: { position: 2, played: 22, won: 15, drawn: 6, lost: 1, goalsFor: 55, goalsAgainst: 24, goalDifference: 31, points: 51, formLast5: 'W-W-W-D-W', zone: 'title_race' },
    overallRating: 89, attackRating: 91, midfieldRating: 90, defenceRating: 86, homeAdvantageRating: 6,
    avgGoalsScored: 2.5, avgGoalsConceded: 1.1, bttsRatePct: 62, over15RatePct: 90, over25RatePct: 74, cleanSheetPct: 38,
    tacticalStyle: 'Xabi Alonso 3-4-2-1 Precision Masterclass, Wirtz Magic & Wingback Power',
    keyPlayers: [
      { name: 'Florian Wirtz', position: 'MID', rating: 92, goalsSeason: 17, assistsSeason: 16, status: 'key_man', impactSummary: 'World-class midfield maestro.' },
      { name: 'Jeremie Frimpong', position: 'DEF', rating: 87, goalsSeason: 11, assistsSeason: 9, status: 'in_form', impactSummary: 'Explosive right wing-back.' }
    ],
    last5Matches: [
      { opponent: 'Stuttgart', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 2, date: '2026-08-10', competition: 'German Super Cup' }
    ]
  },
  leipzig: {
    id: 'leipzig',
    name: 'RB Leipzig',
    shortName: 'RB Leipzig',
    code: 'RBL',
    country: 'Germany',
    league: 'Bundesliga',
    logoColor: '#E20613',
    secondaryColor: '#001F5B',
    standing: { position: 3, played: 22, won: 14, drawn: 4, lost: 4, goalsFor: 46, goalsAgainst: 25, goalDifference: 21, points: 46, formLast5: 'W-W-D-W-L', zone: 'champions_league' },
    overallRating: 85, attackRating: 87, midfieldRating: 85, defenceRating: 83, homeAdvantageRating: 6,
    avgGoalsScored: 2.2, avgGoalsConceded: 1.2, bttsRatePct: 58, over15RatePct: 86, over25RatePct: 66, cleanSheetPct: 36,
    tacticalStyle: 'Red Bull Fast Vertical Counter-Press, Šeško & Openda Strike Force',
    keyPlayers: [
      { name: 'Benjamin Šeško', position: 'FWD', rating: 85, goalsSeason: 16, assistsSeason: 4, status: 'key_man', impactSummary: 'Towering explosive striker.' },
      { name: 'Loïs Openda', position: 'FWD', rating: 86, goalsSeason: 20, assistsSeason: 7, status: 'in_form', impactSummary: 'Rapid channel runner.' }
    ],
    last5Matches: [
      { opponent: 'PSG', isHome: true, result: 'D', teamGoals: 1, opponentGoals: 1, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  frankfurt: {
    id: 'frankfurt',
    name: 'Eintracht Frankfurt',
    shortName: 'Frankfurt',
    code: 'SGE',
    country: 'Germany',
    league: 'Bundesliga',
    logoColor: '#E1000F',
    secondaryColor: '#000000',
    standing: { position: 5, played: 22, won: 11, drawn: 6, lost: 5, goalsFor: 44, goalsAgainst: 33, goalDifference: 11, points: 39, formLast5: 'W-D-W-L-W', zone: 'europa_league' },
    overallRating: 82, attackRating: 84, midfieldRating: 81, defenceRating: 80, homeAdvantageRating: 7,
    avgGoalsScored: 2.0, avgGoalsConceded: 1.5, bttsRatePct: 70, over15RatePct: 88, over25RatePct: 68, cleanSheetPct: 24,
    tacticalStyle: 'Furious High Press & Marmoush Direct Pace',
    keyPlayers: [
      { name: 'Omar Marmoush', position: 'FWD', rating: 86, goalsSeason: 17, assistsSeason: 11, status: 'key_man', impactSummary: 'Sensational Bundesliga attacker.' }
    ],
    last5Matches: [
      { opponent: 'Valencia', isHome: false, result: 'L', teamGoals: 2, opponentGoals: 3, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  stuttgart: {
    id: 'stuttgart',
    name: 'VfB Stuttgart',
    shortName: 'Stuttgart',
    code: 'VFB',
    country: 'Germany',
    league: 'Bundesliga',
    logoColor: '#E30613',
    secondaryColor: '#FFFFFF',
    standing: { position: 3, played: 22, won: 13, drawn: 5, lost: 4, goalsFor: 49, goalsAgainst: 28, goalDifference: 21, points: 44, formLast5: 'W-W-D-W-L', zone: 'champions_league' },
    overallRating: 84, attackRating: 86, midfieldRating: 83, defenceRating: 82, homeAdvantageRating: 6,
    avgGoalsScored: 2.2, avgGoalsConceded: 1.3, bttsRatePct: 65, over15RatePct: 88, over25RatePct: 70, cleanSheetPct: 30,
    tacticalStyle: 'Hoeness Fluid Attacking 4-2-3-1, High Pressing, Demirović & Undav Strike Synergy',
    keyPlayers: [
      { name: 'Deniz Undav', position: 'FWD', rating: 85, goalsSeason: 16, assistsSeason: 8, status: 'key_man', impactSummary: 'Dynamic deep-lying striker.' },
      { name: 'Ermedin Demirović', position: 'FWD', rating: 83, goalsSeason: 14, assistsSeason: 5, status: 'in_form', impactSummary: 'Physical target poacher.' }
    ],
    last5Matches: [
      { opponent: 'Leverkusen', isHome: false, result: 'D', teamGoals: 2, opponentGoals: 2, date: '2026-08-10', competition: 'German Super Cup' }
    ]
  },

  // --- ITALY: SERIE A ---
  inter: {
    id: 'inter',
    name: 'FC Internazionale Milano',
    shortName: 'Inter Milan',
    code: 'INT',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#010E80',
    secondaryColor: '#000000',
    standing: { position: 1, played: 25, won: 20, drawn: 4, lost: 1, goalsFor: 62, goalsAgainst: 17, goalDifference: 45, points: 64, formLast5: 'W-W-W-D-W', zone: 'title_race' },
    overallRating: 90, attackRating: 89, midfieldRating: 91, defenceRating: 90, homeAdvantageRating: 6,
    avgGoalsScored: 2.5, avgGoalsConceded: 0.8, bttsRatePct: 48, over15RatePct: 86, over25RatePct: 64, cleanSheetPct: 50,
    tacticalStyle: 'Masterclass 3-5-2 Fluid Rotations, Midfield Dominance & Lethal Two-Striker System',
    keyPlayers: [
      { name: 'Lautaro Martínez', position: 'FWD', rating: 91, goalsSeason: 25, assistsSeason: 6, status: 'key_man', impactSummary: 'Capocannoniere striker.' },
      { name: 'Marcus Thuram', position: 'FWD', rating: 86, goalsSeason: 14, assistsSeason: 11, status: 'in_form', impactSummary: 'Power and pace.' },
      { name: 'Nicolò Barella', position: 'MID', rating: 89, goalsSeason: 6, assistsSeason: 9, status: 'in_form', impactSummary: 'Relentless box-to-box midfielder.' }
    ],
    last5Matches: [
      { opponent: 'Chelsea', isHome: false, result: 'D', teamGoals: 1, opponentGoals: 1, date: '2026-08-11', competition: 'Club Friendly' }
    ]
  },
  juventus: {
    id: 'juventus',
    name: 'Juventus FC',
    shortName: 'Juventus',
    code: 'JUV',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#000000',
    secondaryColor: '#FFFFFF',
    standing: { position: 3, played: 25, won: 14, drawn: 8, lost: 3, goalsFor: 44, goalsAgainst: 22, goalDifference: 22, points: 50, formLast5: 'W-D-W-W-D', zone: 'champions_league' },
    overallRating: 87, attackRating: 86, midfieldRating: 87, defenceRating: 88, homeAdvantageRating: 6,
    avgGoalsScored: 1.9, avgGoalsConceded: 0.9, bttsRatePct: 50, over15RatePct: 80, over25RatePct: 52, cleanSheetPct: 46,
    tacticalStyle: 'Modern Possession Football, High Counter-Press, Defensive Structural Integrity',
    keyPlayers: [
      { name: 'Dušan Vlahović', position: 'FWD', rating: 87, goalsSeason: 19, assistsSeason: 4, status: 'key_man', impactSummary: 'Pure number 9.' },
      { name: 'Teun Koopmeiners', position: 'MID', rating: 86, goalsSeason: 12, assistsSeason: 8, status: 'in_form', impactSummary: 'Tactical intelligence.' }
    ],
    last5Matches: [
      { opponent: 'Atletico Madrid', isHome: false, result: 'L', teamGoals: 0, opponentGoals: 2, date: '2026-08-11', competition: 'Club Friendly' }
    ]
  },
  milan: {
    id: 'milan',
    name: 'AC Milan',
    shortName: 'AC Milan',
    code: 'MIL',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#FB090B',
    secondaryColor: '#000000',
    standing: { position: 4, played: 25, won: 14, drawn: 6, lost: 5, goalsFor: 51, goalsAgainst: 33, goalDifference: 18, points: 48, formLast5: 'W-W-L-D-W', zone: 'champions_league' },
    overallRating: 86, attackRating: 88, midfieldRating: 85, defenceRating: 83, homeAdvantageRating: 6,
    avgGoalsScored: 2.1, avgGoalsConceded: 1.3, bttsRatePct: 62, over15RatePct: 88, over25RatePct: 68, cleanSheetPct: 32,
    tacticalStyle: 'Explosive Flank Power with Rafael Leão and Christian Pulisic',
    keyPlayers: [
      { name: 'Rafael Leão', position: 'FWD', rating: 88, goalsSeason: 14, assistsSeason: 13, status: 'key_man', impactSummary: 'Electric 1v1 dribbler.' },
      { name: 'Christian Pulisic', position: 'FWD', rating: 86, goalsSeason: 15, assistsSeason: 9, status: 'in_form', impactSummary: 'Dynamic in-box scoring winger.' }
    ],
    last5Matches: [
      { opponent: 'Monza', isHome: true, result: 'W', teamGoals: 3, opponentGoals: 1, date: '2026-08-13', competition: 'Trofeo Berlusconi' }
    ]
  },
  napoli: {
    id: 'napoli',
    name: 'SSC Napoli',
    shortName: 'Napoli',
    code: 'NAP',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#003C82',
    secondaryColor: '#FFFFFF',
    standing: { position: 2, played: 25, won: 17, drawn: 4, lost: 4, goalsFor: 48, goalsAgainst: 20, goalDifference: 28, points: 55, formLast5: 'W-W-W-D-W', zone: 'title_race' },
    overallRating: 87, attackRating: 88, midfieldRating: 86, defenceRating: 88, homeAdvantageRating: 7,
    avgGoalsScored: 2.0, avgGoalsConceded: 0.8, bttsRatePct: 44, over15RatePct: 80, over25RatePct: 56, cleanSheetPct: 52,
    tacticalStyle: 'Antonio Conte Relentless Defensive Rigidity & Lukaku Target Man Power',
    keyPlayers: [
      { name: 'Romelu Lukaku', position: 'FWD', rating: 86, goalsSeason: 16, assistsSeason: 7, status: 'key_man', impactSummary: 'Physical focal point in the box.' },
      { name: 'Khvicha Kvaratskhelia', position: 'FWD', rating: 88, goalsSeason: 13, assistsSeason: 10, status: 'in_form', impactSummary: 'Hypnotic dribbler.' }
    ],
    last5Matches: [
      { opponent: 'Modena', isHome: true, result: 'W', teamGoals: 1, opponentGoals: 0, date: '2026-08-10', competition: 'Coppa Italia' }
    ]
  },
  atalanta: {
    id: 'atalanta',
    name: 'Atalanta BC',
    shortName: 'Atalanta',
    code: 'ATA',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#005CA9',
    secondaryColor: '#000000',
    standing: { position: 5, played: 25, won: 13, drawn: 6, lost: 6, goalsFor: 54, goalsAgainst: 31, goalDifference: 23, points: 45, formLast5: 'L-W-W-W-D', zone: 'europa_league' },
    overallRating: 85, attackRating: 88, midfieldRating: 85, defenceRating: 82, homeAdvantageRating: 7,
    avgGoalsScored: 2.3, avgGoalsConceded: 1.3, bttsRatePct: 66, over15RatePct: 90, over25RatePct: 72, cleanSheetPct: 30,
    tacticalStyle: 'Gasperini All-Out Man-to-Man Pressing, High-Octane Attacking Overloads',
    keyPlayers: [
      { name: 'Mateo Retegui', position: 'FWD', rating: 85, goalsSeason: 18, assistsSeason: 3, status: 'key_man', impactSummary: 'Lethal penalty area poacher.' },
      { name: 'Ademola Lookman', position: 'FWD', rating: 87, goalsSeason: 16, assistsSeason: 8, status: 'in_form', impactSummary: 'Ballon d\'Or nominated match winner.' }
    ],
    last5Matches: [
      { opponent: 'Real Madrid', isHome: false, result: 'L', teamGoals: 0, opponentGoals: 3, date: '2026-08-12', competition: 'UEFA Super Cup' }
    ]
  },
  roma: {
    id: 'roma',
    name: 'AS Roma',
    shortName: 'Roma',
    code: 'ROM',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#8E1F2F',
    secondaryColor: '#F0BC42',
    standing: { position: 6, played: 25, won: 12, drawn: 7, lost: 6, goalsFor: 42, goalsAgainst: 29, goalDifference: 13, points: 43, formLast5: 'W-D-W-L-D', zone: 'europa_league' },
    overallRating: 84, attackRating: 85, midfieldRating: 84, defenceRating: 82, homeAdvantageRating: 7,
    avgGoalsScored: 1.8, avgGoalsConceded: 1.2, bttsRatePct: 58, over15RatePct: 82, over25RatePct: 58, cleanSheetPct: 34,
    tacticalStyle: 'Direct Wing Crosses, Dybala Half-Space Playmaking & Dovbyk Penalty Box Power',
    keyPlayers: [
      { name: 'Paulo Dybala', position: 'FWD', rating: 87, goalsSeason: 12, assistsSeason: 9, status: 'key_man', impactSummary: 'Magical creative second striker.' },
      { name: 'Artem Dovbyk', position: 'FWD', rating: 84, goalsSeason: 15, assistsSeason: 3, status: 'in_form', impactSummary: 'Dominant physical target striker.' }
    ],
    last5Matches: [
      { opponent: 'Everton', isHome: false, result: 'D', teamGoals: 1, opponentGoals: 1, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  fiorentina: {
    id: 'fiorentina',
    name: 'ACF Fiorentina',
    shortName: 'Fiorentina',
    code: 'FIO',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#4F2683',
    secondaryColor: '#FFFFFF',
    standing: { position: 7, played: 25, won: 11, drawn: 7, lost: 7, goalsFor: 39, goalsAgainst: 31, goalDifference: 8, points: 40, formLast5: 'W-W-D-L-W', zone: 'mid_table' },
    overallRating: 82, attackRating: 83, midfieldRating: 82, defenceRating: 80, homeAdvantageRating: 6,
    avgGoalsScored: 1.7, avgGoalsConceded: 1.3, bttsRatePct: 62, over15RatePct: 84, over25RatePct: 60, cleanSheetPct: 28,
    tacticalStyle: 'Palladino High Possession, Dynamic Wing Play with Kean & Guðmundsson',
    keyPlayers: [
      { name: 'Moise Kean', position: 'FWD', rating: 83, goalsSeason: 14, assistsSeason: 2, status: 'in_form', impactSummary: 'Explosive pace and box strength.' },
      { name: 'Albert Guðmundsson', position: 'MID', rating: 83, goalsSeason: 8, assistsSeason: 7, status: 'key_man', impactSummary: 'Silky technical playmaker.' }
    ],
    last5Matches: [
      { opponent: 'Freiburg', isHome: false, result: 'D', teamGoals: 2, opponentGoals: 2, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  lazio: {
    id: 'lazio',
    name: 'SS Lazio',
    shortName: 'Lazio',
    code: 'LAZ',
    country: 'Italy',
    league: 'Serie A',
    logoColor: '#87D8F7',
    secondaryColor: '#FFFFFF',
    standing: { position: 8, played: 25, won: 11, drawn: 6, lost: 8, goalsFor: 38, goalsAgainst: 32, goalDifference: 6, points: 39, formLast5: 'W-D-L-W-D', zone: 'mid_table' },
    overallRating: 82, attackRating: 83, midfieldRating: 82, defenceRating: 81, homeAdvantageRating: 6,
    avgGoalsScored: 1.6, avgGoalsConceded: 1.3, bttsRatePct: 56, over15RatePct: 80, over25RatePct: 54, cleanSheetPct: 32,
    tacticalStyle: 'Baroni High-Intensity Pressing & Fast Vertical Wing Counters',
    keyPlayers: [
      { name: 'Mattia Zaccagni', position: 'FWD', rating: 83, goalsSeason: 10, assistsSeason: 7, status: 'key_man', impactSummary: 'Inverted left winger and captain.' },
      { name: 'Valentín Castellanos', position: 'FWD', rating: 81, goalsSeason: 11, assistsSeason: 4, status: 'in_form', impactSummary: 'Relentless pressing centre-forward.' }
    ],
    last5Matches: [
      { opponent: 'Cadiz', isHome: false, result: 'W', teamGoals: 1, opponentGoals: 0, date: '2026-08-10', competition: 'Trofeo Carranza' }
    ]
  },

  // --- FRANCE & GLOBAL ---
  psg: {
    id: 'psg',
    name: 'Paris Saint-Germain',
    shortName: 'PSG',
    code: 'PSG',
    country: 'France',
    league: 'Ligue 1',
    logoColor: '#004170',
    secondaryColor: '#DA291C',
    standing: { position: 1, played: 23, won: 18, drawn: 4, lost: 1, goalsFor: 60, goalsAgainst: 20, goalDifference: 40, points: 58, formLast5: 'D-D-W-W-W', zone: 'title_race' },
    overallRating: 89, attackRating: 91, midfieldRating: 88, defenceRating: 86, homeAdvantageRating: 6,
    avgGoalsScored: 2.6, avgGoalsConceded: 1.0, bttsRatePct: 58, over15RatePct: 90, over25RatePct: 74, cleanSheetPct: 42,
    tacticalStyle: 'Fast Collective Pressing, Wide Inverted Wingers, Rapid Ball Circulation',
    keyPlayers: [
      { name: 'Ousmane Dembélé', position: 'FWD', rating: 87, goalsSeason: 10, assistsSeason: 16, status: 'key_man', impactSummary: 'Unpredictable two-footed winger.' },
      { name: 'Bradley Barcola', position: 'FWD', rating: 86, goalsSeason: 14, assistsSeason: 10, status: 'in_form', impactSummary: 'Explosive acceleration.' }
    ],
    last5Matches: [
      { opponent: 'RB Leipzig', isHome: false, result: 'D', teamGoals: 1, opponentGoals: 1, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  monaco: {
    id: 'monaco',
    name: 'AS Monaco',
    shortName: 'Monaco',
    code: 'ASM',
    country: 'France',
    league: 'Ligue 1',
    logoColor: '#ED1B24',
    secondaryColor: '#FFFFFF',
    standing: { position: 2, played: 23, won: 14, drawn: 5, lost: 4, goalsFor: 46, goalsAgainst: 26, goalDifference: 20, points: 47, formLast5: 'W-W-D-W-L', zone: 'champions_league' },
    overallRating: 84, attackRating: 86, midfieldRating: 83, defenceRating: 82, homeAdvantageRating: 5,
    avgGoalsScored: 2.1, avgGoalsConceded: 1.2, bttsRatePct: 60, over15RatePct: 86, over25RatePct: 64, cleanSheetPct: 34,
    tacticalStyle: 'Hütter High-Octane Direct Football, Dynamic Wingplay & Fast Breaks',
    keyPlayers: [
      { name: 'Maghnes Akliouche', position: 'MID', rating: 84, goalsSeason: 8, assistsSeason: 7, status: 'in_form', impactSummary: 'Silky technical playmaker.' },
      { name: 'Breel Embolo', position: 'FWD', rating: 82, goalsSeason: 11, assistsSeason: 4, status: 'fit', impactSummary: 'Physical powerhouse striker.' }
    ],
    last5Matches: [
      { opponent: 'Barcelona', isHome: false, result: 'W', teamGoals: 3, opponentGoals: 0, date: '2026-08-12', competition: 'Joan Gamper Trophy' }
    ]
  },
  marseille: {
    id: 'marseille',
    name: 'Olympique de Marseille',
    shortName: 'Marseille',
    code: 'OM',
    country: 'France',
    league: 'Ligue 1',
    logoColor: '#009CDC',
    secondaryColor: '#FFFFFF',
    standing: { position: 3, played: 23, won: 13, drawn: 4, lost: 6, goalsFor: 45, goalsAgainst: 28, goalDifference: 17, points: 43, formLast5: 'W-W-W-L-D', zone: 'champions_league' },
    overallRating: 83, attackRating: 86, midfieldRating: 83, defenceRating: 80, homeAdvantageRating: 7,
    avgGoalsScored: 2.2, avgGoalsConceded: 1.4, bttsRatePct: 68, over15RatePct: 88, over25RatePct: 68, cleanSheetPct: 26,
    tacticalStyle: 'De Zerbi Positional Build-Up, Relentless Box Entrances (Greenwood/Wahi)',
    keyPlayers: [
      { name: 'Mason Greenwood', position: 'FWD', rating: 85, goalsSeason: 15, assistsSeason: 6, status: 'key_man', impactSummary: 'Deadly two-footed finishing.' }
    ],
    last5Matches: [
      { opponent: 'Augsburg', isHome: false, result: 'W', teamGoals: 3, opponentGoals: 1, date: '2026-08-10', competition: 'Club Friendly' }
    ]
  },
  lyon: {
    id: 'lyon',
    name: 'Olympique Lyonnais',
    shortName: 'Lyon',
    code: 'OL',
    country: 'France',
    league: 'Ligue 1',
    logoColor: '#002B7F',
    secondaryColor: '#DA291C',
    standing: { position: 4, played: 23, won: 12, drawn: 5, lost: 6, goalsFor: 44, goalsAgainst: 31, goalDifference: 13, points: 41, formLast5: 'W-W-D-W-L', zone: 'europa_league' },
    overallRating: 83, attackRating: 85, midfieldRating: 83, defenceRating: 80, homeAdvantageRating: 6,
    avgGoalsScored: 1.9, avgGoalsConceded: 1.3, bttsRatePct: 65, over15RatePct: 86, over25RatePct: 66, cleanSheetPct: 26,
    tacticalStyle: 'Sage Aggressive High Pressing, Cherki Dribbling Magic & Lacazette Finishing',
    keyPlayers: [
      { name: 'Rayan Cherki', position: 'MID', rating: 84, goalsSeason: 7, assistsSeason: 11, status: 'in_form', impactSummary: 'Hyper-creative technical dribbler.' },
      { name: 'Alexandre Lacazette', position: 'FWD', rating: 84, goalsSeason: 16, assistsSeason: 4, status: 'key_man', impactSummary: 'Veteran captain and clutch box finisher.' }
    ],
    last5Matches: [
      { opponent: 'Arsenal', isHome: false, result: 'L', teamGoals: 0, opponentGoals: 2, date: '2026-08-11', competition: 'Emirates Cup' }
    ]
  },
  al_hilal: {
    id: 'al_hilal',
    name: 'Al-Hilal SFC',
    shortName: 'Al Hilal',
    code: 'HIL',
    country: 'Saudi Arabia',
    league: 'Saudi Pro League',
    logoColor: '#0055A5',
    secondaryColor: '#FFFFFF',
    standing: { position: 1, played: 24, won: 22, drawn: 2, lost: 0, goalsFor: 70, goalsAgainst: 18, goalDifference: 52, points: 68, formLast5: 'W-W-W-D-W', zone: 'title_race' },
    overallRating: 85, attackRating: 88, midfieldRating: 86, defenceRating: 83, homeAdvantageRating: 6,
    avgGoalsScored: 2.8, avgGoalsConceded: 0.8, bttsRatePct: 52, over15RatePct: 92, over25RatePct: 76, cleanSheetPct: 48,
    tacticalStyle: 'Overwhelming Dominance, High Line Press, European Elite Star Power',
    keyPlayers: [
      { name: 'Aleksandar Mitrović', position: 'FWD', rating: 86, goalsSeason: 28, assistsSeason: 6, status: 'key_man', impactSummary: 'Unstoppable physical presence.' },
      { name: 'Rúben Neves', position: 'MID', rating: 85, goalsSeason: 6, assistsSeason: 12, status: 'in_form', impactSummary: 'Dead-ball specialist.' }
    ],
    last5Matches: [
      { opponent: 'Al Ahli', isHome: false, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-13', competition: 'Saudi Super Cup' }
    ]
  },
  al_nassr: {
    id: 'al_nassr',
    name: 'Al-Nassr FC',
    shortName: 'Al Nassr',
    code: 'NAS',
    country: 'Saudi Arabia',
    league: 'Saudi Pro League',
    logoColor: '#FFDD00',
    secondaryColor: '#003B73',
    standing: { position: 2, played: 24, won: 19, drawn: 3, lost: 2, goalsFor: 64, goalsAgainst: 24, goalDifference: 40, points: 60, formLast5: 'W-W-D-W-W', zone: 'title_race' },
    overallRating: 84, attackRating: 89, midfieldRating: 84, defenceRating: 80, homeAdvantageRating: 6,
    avgGoalsScored: 2.6, avgGoalsConceded: 1.1, bttsRatePct: 62, over15RatePct: 90, over25RatePct: 74, cleanSheetPct: 36,
    tacticalStyle: 'Cristiano Ronaldo Box Supremacy, Sadio Mané Wing Raids & High Goal Output',
    keyPlayers: [
      { name: 'Cristiano Ronaldo', position: 'FWD', rating: 89, goalsSeason: 31, assistsSeason: 8, status: 'key_man', impactSummary: 'The undisputed goal machine.' },
      { name: 'Sadio Mané', position: 'FWD', rating: 85, goalsSeason: 14, assistsSeason: 9, status: 'in_form', impactSummary: 'Relentless winger.' }
    ],
    last5Matches: [
      { opponent: 'Al Taawoun', isHome: false, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-08-14', competition: 'Saudi Super Cup' }
    ]
  },
  al_ittihad: {
    id: 'al_ittihad',
    name: 'Al-Ittihad Club',
    shortName: 'Al Ittihad',
    code: 'ITT',
    country: 'Saudi Arabia',
    league: 'Saudi Pro League',
    logoColor: '#FEE100',
    secondaryColor: '#000000',
    standing: { position: 3, played: 24, won: 17, drawn: 4, lost: 3, goalsFor: 56, goalsAgainst: 26, goalDifference: 30, points: 55, formLast5: 'W-W-W-D-W', zone: 'champions_league' },
    overallRating: 84, attackRating: 87, midfieldRating: 85, defenceRating: 81, homeAdvantageRating: 6,
    avgGoalsScored: 2.3, avgGoalsConceded: 1.1, bttsRatePct: 58, over15RatePct: 88, over25RatePct: 70, cleanSheetPct: 38,
    tacticalStyle: 'Benzema Central Playmaking, Moussa Diaby Blistering Wing Pace & Kanté Dominance',
    keyPlayers: [
      { name: 'Karim Benzema', position: 'FWD', rating: 88, goalsSeason: 20, assistsSeason: 9, status: 'key_man', impactSummary: 'Elite Ballon d\'Or champion striker.' },
      { name: 'Moussa Diaby', position: 'FWD', rating: 84, goalsSeason: 10, assistsSeason: 12, status: 'in_form', impactSummary: 'Electric pace and cutbacks.' }
    ],
    last5Matches: [
      { opponent: 'Inter Milan', isHome: false, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-08-07', competition: 'Club Friendly' }
    ]
  },
  al_ahli: {
    id: 'al_ahli',
    name: 'Al-Ahli Saudi FC',
    shortName: 'Al Ahli',
    code: 'AHL',
    country: 'Saudi Arabia',
    league: 'Saudi Pro League',
    logoColor: '#007A3D',
    secondaryColor: '#FFFFFF',
    standing: { position: 4, played: 24, won: 15, drawn: 5, lost: 4, goalsFor: 52, goalsAgainst: 28, goalDifference: 24, points: 50, formLast5: 'W-D-W-L-W', zone: 'champions_league' },
    overallRating: 83, attackRating: 86, midfieldRating: 84, defenceRating: 80, homeAdvantageRating: 6,
    avgGoalsScored: 2.2, avgGoalsConceded: 1.2, bttsRatePct: 62, over15RatePct: 86, over25RatePct: 66, cleanSheetPct: 32,
    tacticalStyle: 'Mahrez Left-Foot Magic, Firmino False Nine Links & High Wing Press',
    keyPlayers: [
      { name: 'Riyad Mahrez', position: 'FWD', rating: 86, goalsSeason: 13, assistsSeason: 15, status: 'key_man', impactSummary: 'Silky touch and lethal inswinging delivery.' },
      { name: 'Ivan Toney', position: 'FWD', rating: 84, goalsSeason: 16, assistsSeason: 4, status: 'in_form', impactSummary: 'Dominant physical box presence and penalty specialist.' }
    ],
    last5Matches: [
      { opponent: 'Al Hilal', isHome: true, result: 'L', teamGoals: 1, opponentGoals: 2, date: '2026-08-13', competition: 'Saudi Super Cup' }
    ]
  },
  inter_miami: {
    id: 'inter_miami',
    name: 'Inter Miami CF',
    shortName: 'Inter Miami',
    code: 'MIA',
    country: 'USA',
    league: 'MLS',
    logoColor: '#F7B5CD',
    secondaryColor: '#231F20',
    standing: { position: 1, played: 25, won: 16, drawn: 5, lost: 4, goalsFor: 58, goalsAgainst: 33, goalDifference: 25, points: 53, formLast5: 'W-L-W-W-W', zone: 'title_race' },
    overallRating: 82, attackRating: 88, midfieldRating: 84, defenceRating: 74, homeAdvantageRating: 5,
    avgGoalsScored: 2.4, avgGoalsConceded: 1.7, bttsRatePct: 76, over15RatePct: 94, over25RatePct: 82, cleanSheetPct: 18,
    tacticalStyle: 'Ultra Attacking, Messi-Centric Playmaking, High Line Vulnerabilities',
    keyPlayers: [
      { name: 'Lionel Messi', position: 'FWD', rating: 93, goalsSeason: 22, assistsSeason: 18, status: 'in_form', impactSummary: 'The Greatest of All Time.' },
      { name: 'Luis Suárez', position: 'FWD', rating: 84, goalsSeason: 19, assistsSeason: 8, status: 'key_man', impactSummary: 'Master of box movement.' }
    ],
    last5Matches: [
      { opponent: 'Toronto FC', isHome: true, result: 'W', teamGoals: 4, opponentGoals: 3, date: '2026-08-08', competition: 'Leagues Cup' }
    ]
  },
  sporting_cp: {
    id: 'sporting_cp',
    name: 'Sporting Clube de Portugal',
    shortName: 'Sporting CP',
    code: 'SCP',
    country: 'Portugal',
    league: 'Primeira Liga',
    logoColor: '#006633',
    secondaryColor: '#FFFFFF',
    standing: { position: 1, played: 22, won: 19, drawn: 2, lost: 1, goalsFor: 62, goalsAgainst: 16, goalDifference: 46, points: 59, formLast5: 'W-W-W-W-W', zone: 'title_race' },
    overallRating: 86, attackRating: 90, midfieldRating: 85, defenceRating: 84, homeAdvantageRating: 7,
    avgGoalsScored: 2.8, avgGoalsConceded: 0.8, bttsRatePct: 48, over15RatePct: 92, over25RatePct: 76, cleanSheetPct: 48,
    tacticalStyle: 'Gyökeres Relentless Power, Inverted Wingers & Fast Box Delivery',
    keyPlayers: [
      { name: 'Viktor Gyökeres', position: 'FWD', rating: 89, goalsSeason: 29, assistsSeason: 9, status: 'key_man', impactSummary: 'Physical freight train striker.' }
    ],
    last5Matches: [
      { opponent: 'Porto', isHome: false, result: 'L', teamGoals: 3, opponentGoals: 4, date: '2026-08-03', competition: 'Supertaça' }
    ]
  },
  porto: {
    id: 'porto',
    name: 'FC Porto',
    shortName: 'Porto',
    code: 'FCP',
    country: 'Portugal',
    league: 'Primeira Liga',
    logoColor: '#0038A8',
    secondaryColor: '#FFFFFF',
    standing: { position: 2, played: 22, won: 17, drawn: 3, lost: 2, goalsFor: 50, goalsAgainst: 18, goalDifference: 32, points: 54, formLast5: 'W-W-W-D-W', zone: 'champions_league' },
    overallRating: 84, attackRating: 85, midfieldRating: 84, defenceRating: 83, homeAdvantageRating: 7,
    avgGoalsScored: 2.2, avgGoalsConceded: 0.9, bttsRatePct: 52, over15RatePct: 84, over25RatePct: 62, cleanSheetPct: 44,
    tacticalStyle: 'High Pressing Aggression, Galeno Speed, Compact Defence',
    keyPlayers: [
      { name: 'Wenderson Galeno', position: 'FWD', rating: 84, goalsSeason: 12, assistsSeason: 8, status: 'key_man', impactSummary: 'Explosive Brazilian winger.' }
    ],
    last5Matches: [
      { opponent: 'Sporting CP', isHome: true, result: 'W', teamGoals: 4, opponentGoals: 3, date: '2026-08-03', competition: 'Supertaça' }
    ]
  },

  // ==========================================
  // --- WOMEN'S FOOTBALL POWERHOUSES (WSL, LIGA F, UWCL, PREMIÈRE LIGUE) ---
  // ==========================================
  barcelona_femeni: {
    id: 'barcelona_femeni',
    name: 'FC Barcelona Femení',
    shortName: 'Barça Femení',
    code: 'FCBF',
    country: 'Spain',
    league: 'Liga F / UWCL',
    gender: 'women',
    logoColor: '#004D98',
    secondaryColor: '#ED1B24',
    standing: { position: 1, played: 26, won: 25, drawn: 1, lost: 0, goalsFor: 112, goalsAgainst: 10, goalDifference: 102, points: 76, formLast5: 'W-W-W-W-W', zone: 'title_race' },
    overallRating: 95, attackRating: 97, midfieldRating: 96, defenceRating: 91, homeAdvantageRating: 8,
    avgGoalsScored: 4.1, avgGoalsConceded: 0.4, bttsRatePct: 35, over15RatePct: 96, over25RatePct: 88, cleanSheetPct: 68,
    tacticalStyle: 'Tiki-Taka Total Dominance, Bonmatí-Putellas Playmaking, Relentless Flank Overload',
    keyPlayers: [
      { name: 'Aitana Bonmatí', position: 'MID', rating: 95, goalsSeason: 19, assistsSeason: 18, status: 'key_man', impactSummary: 'Ballon dOr Féminin winner & midfield genius.' },
      { name: 'Alexia Putellas', position: 'MID', rating: 94, goalsSeason: 16, assistsSeason: 14, status: 'key_man', impactSummary: 'Iconic captain with peerless passing range.' },
      { name: 'Salma Paralluelo', position: 'FWD', rating: 91, goalsSeason: 26, assistsSeason: 9, status: 'in_form', impactSummary: 'Blistering speed and clinical forward runs.' },
      { name: 'Caroline Graham Hansen', position: 'FWD', rating: 94, goalsSeason: 24, assistsSeason: 22, status: 'key_man', impactSummary: 'Lethal 1v1 dribbler and top crosser in Europe.' }
    ],
    last5Matches: [
      { opponent: 'Real Madrid Femenino', isHome: true, result: 'W', teamGoals: 4, opponentGoals: 0, date: '2026-08-14', competition: 'Liga F' },
      { opponent: 'Lyon Féminin', isHome: false, result: 'W', teamGoals: 2, opponentGoals: 0, date: '2026-05-25', competition: 'UWCL Final' }
    ]
  },

  chelsea_women: {
    id: 'chelsea_women',
    name: 'Chelsea FC Women',
    shortName: 'Chelsea Women',
    code: 'CHEW',
    country: 'England',
    league: "Women's Super League (WSL)",
    gender: 'women',
    logoColor: '#034694',
    secondaryColor: '#EE2524',
    standing: { position: 1, played: 22, won: 18, drawn: 3, lost: 1, goalsFor: 71, goalsAgainst: 18, goalDifference: 53, points: 57, formLast5: 'W-W-W-W-D', zone: 'title_race' },
    overallRating: 93, attackRating: 94, midfieldRating: 92, defenceRating: 90, homeAdvantageRating: 7,
    avgGoalsScored: 3.2, avgGoalsConceded: 0.8, bttsRatePct: 45, over15RatePct: 92, over25RatePct: 78, cleanSheetPct: 56,
    tacticalStyle: 'High-Power Blitz, Lauren James Magic & Physical Defensive Solidity',
    keyPlayers: [
      { name: 'Lauren James', position: 'FWD', rating: 93, goalsSeason: 21, assistsSeason: 12, status: 'key_man', impactSummary: 'World-class flair, impossible to dispossess.' },
      { name: 'Sam Kerr', position: 'FWD', rating: 92, goalsSeason: 18, assistsSeason: 7, status: 'in_form', impactSummary: 'Deadly aerial threat and box finisher.' },
      { name: 'Erin Cuthbert', position: 'MID', rating: 90, goalsSeason: 8, assistsSeason: 11, status: 'key_man', impactSummary: 'High-octane midfield dynamo and tackler.' },
      { name: 'Millie Bright', position: 'DEF', rating: 89, goalsSeason: 4, assistsSeason: 2, status: 'fit', impactSummary: 'Rock-solid captain and long-ball distributor.' }
    ],
    last5Matches: [
      { opponent: 'Arsenal Women', isHome: true, result: 'W', teamGoals: 3, opponentGoals: 1, date: '2026-08-15', competition: 'WSL' },
      { opponent: 'Man City Women', isHome: false, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-08', competition: 'WSL' }
    ]
  },

  lyon_feminin: {
    id: 'lyon_feminin',
    name: 'Olympique Lyonnais Féminin',
    shortName: 'Lyon Féminin',
    code: 'OLWF',
    country: 'France',
    league: 'Première Ligue / UWCL',
    gender: 'women',
    logoColor: '#DA0812',
    secondaryColor: '#122F67',
    standing: { position: 1, played: 22, won: 20, drawn: 1, lost: 1, goalsFor: 82, goalsAgainst: 13, goalDifference: 69, points: 61, formLast5: 'W-W-W-W-W', zone: 'title_race' },
    overallRating: 94, attackRating: 95, midfieldRating: 93, defenceRating: 92, homeAdvantageRating: 8,
    avgGoalsScored: 3.6, avgGoalsConceded: 0.6, bttsRatePct: 40, over15RatePct: 94, over25RatePct: 82, cleanSheetPct: 62,
    tacticalStyle: 'Dominant European Pedigree, Aerial Power (Renard) & High Direct Transition',
    keyPlayers: [
      { name: 'Ada Hegerberg', position: 'FWD', rating: 93, goalsSeason: 24, assistsSeason: 6, status: 'key_man', impactSummary: 'All-time UWCL top scorer and elite finisher.' },
      { name: 'Kadidiatou Diani', position: 'FWD', rating: 92, goalsSeason: 19, assistsSeason: 15, status: 'in_form', impactSummary: 'Explosive winger with tremendous burst pace.' },
      { name: 'Wendie Renard', position: 'DEF', rating: 91, goalsSeason: 9, assistsSeason: 3, status: 'key_man', impactSummary: 'Towering legend and set-piece monster.' },
      { name: 'Lindsey Horan', position: 'MID', rating: 91, goalsSeason: 11, assistsSeason: 10, status: 'fit', impactSummary: 'USWNT captain and midfield anchor.' }
    ],
    last5Matches: [
      { opponent: 'PSG Féminine', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-12', competition: 'Première Ligue' }
    ]
  },

  arsenal_women: {
    id: 'arsenal_women',
    name: 'Arsenal Women FC',
    shortName: 'Arsenal Women',
    code: 'ARSW',
    country: 'England',
    league: "Women's Super League (WSL)",
    gender: 'women',
    logoColor: '#EF0107',
    secondaryColor: '#063672',
    standing: { position: 2, played: 22, won: 17, drawn: 2, lost: 3, goalsFor: 64, goalsAgainst: 20, goalDifference: 44, points: 53, formLast5: 'W-W-L-W-W', zone: 'champions_league' },
    overallRating: 91, attackRating: 92, midfieldRating: 91, defenceRating: 89, homeAdvantageRating: 7,
    avgGoalsScored: 2.9, avgGoalsConceded: 0.9, bttsRatePct: 50, over15RatePct: 90, over25RatePct: 75, cleanSheetPct: 52,
    tacticalStyle: 'Positional Fluidity, High Pressing & Russo Channel Exploitation',
    keyPlayers: [
      { name: 'Alessia Russo', position: 'FWD', rating: 91, goalsSeason: 19, assistsSeason: 8, status: 'key_man', impactSummary: 'Complete number 9 with clinical holdup play.' },
      { name: 'Beth Mead', position: 'FWD', rating: 90, goalsSeason: 15, assistsSeason: 14, status: 'in_form', impactSummary: 'Euro 2022 golden boot winner with pinpoint deliveries.' },
      { name: 'Leah Williamson', position: 'DEF', rating: 90, goalsSeason: 3, assistsSeason: 6, status: 'key_man', impactSummary: 'England captain with supreme line-breaking vision.' },
      { name: 'Mariona Caldentey', position: 'FWD', rating: 89, goalsSeason: 12, assistsSeason: 11, status: 'in_form', impactSummary: 'Silky Spanish playmaker with UWCL pedigree.' }
    ],
    last5Matches: [
      { opponent: 'Chelsea Women', isHome: false, result: 'L', teamGoals: 1, opponentGoals: 3, date: '2026-08-15', competition: 'WSL' }
    ]
  },

  real_madrid_fem: {
    id: 'real_madrid_fem',
    name: 'Real Madrid Femenino',
    shortName: 'Real Madrid Fem',
    code: 'RMAF',
    country: 'Spain',
    league: 'Liga F / UWCL',
    gender: 'women',
    logoColor: '#FEBE10',
    secondaryColor: '#00529F',
    standing: { position: 2, played: 26, won: 20, drawn: 2, lost: 4, goalsFor: 74, goalsAgainst: 28, goalDifference: 46, points: 62, formLast5: 'W-W-W-L-W', zone: 'champions_league' },
    overallRating: 89, attackRating: 90, midfieldRating: 88, defenceRating: 86, homeAdvantageRating: 6,
    avgGoalsScored: 2.7, avgGoalsConceded: 1.0, bttsRatePct: 52, over15RatePct: 88, over25RatePct: 70, cleanSheetPct: 48,
    tacticalStyle: 'Direct Wing Overloads, Caroline Weir Vision & Rapid Flank Crosses',
    keyPlayers: [
      { name: 'Caroline Weir', position: 'MID', rating: 90, goalsSeason: 16, assistsSeason: 15, status: 'key_man', impactSummary: 'Scottish maestro with left-foot thunderbolts.' },
      { name: 'Olga Carmona', position: 'DEF', rating: 89, goalsSeason: 7, assistsSeason: 8, status: 'in_form', impactSummary: 'World Cup final match-winner and flying left back.' },
      { name: 'Athenea del Castillo', position: 'FWD', rating: 88, goalsSeason: 14, assistsSeason: 9, status: 'fit', impactSummary: 'Trickery, speed and aggressive 1v1 winger.' }
    ],
    last5Matches: [
      { opponent: 'Barça Femení', isHome: false, result: 'L', teamGoals: 0, opponentGoals: 4, date: '2026-08-14', competition: 'Liga F' }
    ]
  },

  wolfsburg_women: {
    id: 'wolfsburg_women',
    name: 'VfL Wolfsburg Women',
    shortName: 'Wolfsburg Women',
    code: 'WOBW',
    country: 'Germany',
    league: 'Frauen-Bundesliga / UWCL',
    gender: 'women',
    logoColor: '#65B32E',
    secondaryColor: '#000000',
    standing: { position: 2, played: 22, won: 17, drawn: 2, lost: 3, goalsFor: 67, goalsAgainst: 22, goalDifference: 45, points: 53, formLast5: 'W-W-W-D-W', zone: 'champions_league' },
    overallRating: 90, attackRating: 91, midfieldRating: 89, defenceRating: 88, homeAdvantageRating: 7,
    avgGoalsScored: 3.0, avgGoalsConceded: 1.0, bttsRatePct: 55, over15RatePct: 91, over25RatePct: 77, cleanSheetPct: 45,
    tacticalStyle: 'German High-Intensity Counter-Press, Alexandra Popp Aerial Bully & Fast Breaks',
    keyPlayers: [
      { name: 'Alexandra Popp', position: 'FWD', rating: 91, goalsSeason: 20, assistsSeason: 8, status: 'key_man', impactSummary: 'Fearless aerial predator and vocal leader.' },
      { name: 'Jule Brand', position: 'FWD', rating: 88, goalsSeason: 12, assistsSeason: 10, status: 'in_form', impactSummary: 'Towering rapid German international winger.' },
      { name: 'Svenja Huth', position: 'MID', rating: 87, goalsSeason: 6, assistsSeason: 13, status: 'fit', impactSummary: 'Veteran workhorse with sublime set-piece deliveries.' }
    ],
    last5Matches: [
      { opponent: 'Bayern Women', isHome: true, result: 'W', teamGoals: 2, opponentGoals: 1, date: '2026-08-10', competition: 'Frauen-Bundesliga' }
    ]
  },

  man_city_women: {
    id: 'man_city_women',
    name: 'Manchester City Women',
    shortName: 'Man City Women',
    code: 'MCW',
    country: 'England',
    league: "Women's Super League (WSL)",
    gender: 'women',
    logoColor: '#6CABDD',
    secondaryColor: '#1C2C5B',
    standing: { position: 2, played: 22, won: 18, drawn: 1, lost: 3, goalsFor: 69, goalsAgainst: 19, goalDifference: 50, points: 55, formLast5: 'W-W-W-L-W', zone: 'champions_league' },
    overallRating: 92, attackRating: 94, midfieldRating: 93, defenceRating: 89, homeAdvantageRating: 7,
    avgGoalsScored: 3.1, avgGoalsConceded: 0.8, bttsRatePct: 48, over15RatePct: 92, over25RatePct: 76, cleanSheetPct: 54,
    tacticalStyle: 'Guardiola-Style Positional Dominance, Bunny Shaw Finishing & Hemp Wide Explosiveness',
    keyPlayers: [
      { name: 'Khadija Bunny Shaw', position: 'FWD', rating: 94, goalsSeason: 25, assistsSeason: 7, status: 'key_man', impactSummary: 'Prolific WSL Golden Boot winner.' },
      { name: 'Lauren Hemp', position: 'FWD', rating: 91, goalsSeason: 14, assistsSeason: 16, status: 'in_form', impactSummary: 'Tireless winger with unstoppable deliveries.' },
      { name: 'Yui Hasegawa', position: 'MID', rating: 92, goalsSeason: 6, assistsSeason: 14, status: 'key_man', impactSummary: 'World-class Japanese metronome in deep midfield.' },
      { name: 'Alex Greenwood', position: 'DEF', rating: 90, goalsSeason: 4, assistsSeason: 8, status: 'fit', impactSummary: 'Elite ball-playing central defender.' }
    ],
    last5Matches: [
      { opponent: 'Chelsea Women', isHome: true, result: 'L', teamGoals: 1, opponentGoals: 2, date: '2026-08-08', competition: 'WSL' }
    ]
  },

  psg_fem: {
    id: 'psg_fem',
    name: 'Paris Saint-Germain Féminine',
    shortName: 'PSG Féminine',
    code: 'PSGF',
    country: 'France',
    league: 'Première Ligue / UWCL',
    gender: 'women',
    logoColor: '#004170',
    secondaryColor: '#DA291C',
    standing: { position: 2, played: 22, won: 18, drawn: 2, lost: 2, goalsFor: 68, goalsAgainst: 17, goalDifference: 51, points: 56, formLast5: 'W-W-D-W-L', zone: 'champions_league' },
    overallRating: 90, attackRating: 91, midfieldRating: 90, defenceRating: 88, homeAdvantageRating: 6,
    avgGoalsScored: 3.0, avgGoalsConceded: 0.8, bttsRatePct: 45, over15RatePct: 90, over25RatePct: 74, cleanSheetPct: 54,
    tacticalStyle: 'High-Paced Transition, Katoto Penalty Box Mastery & Dynamic Geyoro Engine',
    keyPlayers: [
      { name: 'Marie-Antoinette Katoto', position: 'FWD', rating: 91, goalsSeason: 22, assistsSeason: 5, status: 'key_man', impactSummary: 'Clinical goal machine with instinctive movement.' },
      { name: 'Grace Geyoro', position: 'MID', rating: 90, goalsSeason: 12, assistsSeason: 9, status: 'key_man', impactSummary: 'Box-to-box French midfielder and driving leader.' },
      { name: 'Sakina Karchaoui', position: 'DEF', rating: 89, goalsSeason: 5, assistsSeason: 11, status: 'in_form', impactSummary: 'Electric left-sided attacker and fullback.' }
    ],
    last5Matches: [
      { opponent: 'Lyon Féminin', isHome: false, result: 'L', teamGoals: 1, opponentGoals: 2, date: '2026-08-12', competition: 'Première Ligue' }
    ]
  }
};

