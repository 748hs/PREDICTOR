import { TeamTactics, MatchFixture } from '../types';

export interface ClubOfficialLinks {
  clubName: string;
  website: string;
  fixturesUrl: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  flashscoreTeamUrl: string;
}

/**
 * Official club websites and fixture pages for top clubs
 */
export const CLUB_OFFICIAL_LINKS: Record<string, ClubOfficialLinks> = {
  barcelona: {
    clubName: 'FC Barcelona',
    website: 'https://www.fcbarcelona.com',
    fixturesUrl: 'https://www.fcbarcelona.com/en/football/first-team/fixtures-and-results',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/barcelona/APjdGlSs/',
    appStoreUrl: 'https://apps.apple.com/app/fc-barcelona-official-app/id366405230',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.fcbarcelona'
  },
  barcelona_femeni: {
    clubName: 'FC Barcelona Femení',
    website: 'https://www.fcbarcelona.com',
    fixturesUrl: 'https://www.fcbarcelona.com/en/football/womens-football/fixtures-and-results',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/barcelona-women/8x1K1e4t/',
    appStoreUrl: 'https://apps.apple.com/app/fc-barcelona-official-app/id366405230'
  },
  real_madrid: {
    clubName: 'Real Madrid CF',
    website: 'https://www.realmadrid.com',
    fixturesUrl: 'https://www.realmadrid.com/en-US/football/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/real-madrid/W8mj7MDD/',
    appStoreUrl: 'https://apps.apple.com/app/real-madrid/id1102796445',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.mcentric.mcclient.MyMadrid'
  },
  real_madrid_fem: {
    clubName: 'Real Madrid Femenino',
    website: 'https://www.realmadrid.com',
    fixturesUrl: 'https://www.realmadrid.com/en-US/football/matches?team=women',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/real-madrid-women/A7h7Lz14/',
    appStoreUrl: 'https://apps.apple.com/app/real-madrid/id1102796445'
  },
  atletico_madrid: {
    clubName: 'Atlético de Madrid',
    website: 'https://en.atleticodemadrid.com',
    fixturesUrl: 'https://en.atleticodemadrid.com/calendar',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/atletico-madrid/W8mj7MDD/',
    appStoreUrl: 'https://apps.apple.com/app/atletico-de-madrid/id552309855'
  },
  sevilla: {
    clubName: 'Sevilla FC',
    website: 'https://sevillafc.es/en',
    fixturesUrl: 'https://sevillafc.es/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/sevilla/IRFh2U4k/'
  },
  athletic_club: {
    clubName: 'Athletic Club',
    website: 'https://www.athletic-club.eus/en',
    fixturesUrl: 'https://www.athletic-club.eus/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/athletic-bilbao/OAg1nJ9n/'
  },
  real_sociedad: {
    clubName: 'Real Sociedad',
    website: 'https://www.realsociedad.eus/en',
    fixturesUrl: 'https://www.realsociedad.eus/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/real-sociedad/U9eD2e9n/'
  },
  villarreal: {
    clubName: 'Villarreal CF',
    website: 'https://villarrealcf.es/en/',
    fixturesUrl: 'https://villarrealcf.es/en/fixtures-results/',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/villarreal/S8p3vK5p/'
  },
  valencia: {
    clubName: 'Valencia CF',
    website: 'https://www.valenciacf.com/en',
    fixturesUrl: 'https://www.valenciacf.com/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/valencia/W8mj7MDD/'
  },
  arsenal: {
    clubName: 'Arsenal FC',
    website: 'https://www.arsenal.com',
    fixturesUrl: 'https://www.arsenal.com/fixtures',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/arsenal/hA1ZmOcc/',
    appStoreUrl: 'https://apps.apple.com/app/arsenal-official-app/id333208570',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.arsenal.official'
  },
  arsenal_women: {
    clubName: 'Arsenal Women',
    website: 'https://www.arsenal.com',
    fixturesUrl: 'https://www.arsenal.com/women/fixtures',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/arsenal-women/6B0XkEaF/'
  },
  man_city: {
    clubName: 'Manchester City',
    website: 'https://www.mancity.com',
    fixturesUrl: 'https://www.mancity.com/fixtures/mens',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/manchester-city/W8mj7MDD/',
    appStoreUrl: 'https://apps.apple.com/app/man-city-official-app/id1454508930'
  },
  man_city_women: {
    clubName: 'Manchester City Women',
    website: 'https://www.mancity.com',
    fixturesUrl: 'https://www.mancity.com/fixtures/womens',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/manchester-city-women/O6fXkFaG/'
  },
  chelsea: {
    clubName: 'Chelsea FC',
    website: 'https://www.chelseafc.com',
    fixturesUrl: 'https://www.chelseafc.com/en/fixtures',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/chelsea/4fGZN2oK/',
    appStoreUrl: 'https://apps.apple.com/app/chelsea-fc-the-5th-stand/id1354060875'
  },
  chelsea_women: {
    clubName: 'Chelsea FC Women',
    website: 'https://www.chelseafc.com',
    fixturesUrl: 'https://www.chelseafc.com/en/fixtures/womens-fixtures',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/chelsea-women/W8mj7MDD/'
  },
  liverpool: {
    clubName: 'Liverpool FC',
    website: 'https://www.liverpoolfc.com',
    fixturesUrl: 'https://www.liverpoolfc.com/fixtures',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/liverpool/lVuCLgNX/',
    appStoreUrl: 'https://apps.apple.com/app/liverpool-fc-official-app/id1446700010'
  },
  man_united: {
    clubName: 'Manchester United',
    website: 'https://www.manutd.com',
    fixturesUrl: 'https://www.manutd.com/en/matches/fixtures-results',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/manchester-united/ppjDR086/',
    appStoreUrl: 'https://apps.apple.com/app/manchester-united-official-app/id1396263721'
  },
  tottenham: {
    clubName: 'Tottenham Hotspur',
    website: 'https://www.tottenhamhotspur.com',
    fixturesUrl: 'https://www.tottenhamhotspur.com/fixtures/men/',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/tottenham/UDgAGkcO/'
  },
  aston_villa: {
    clubName: 'Aston Villa',
    website: 'https://www.avfc.co.uk',
    fixturesUrl: 'https://www.avfc.co.uk/matches/',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/aston-villa/W8mj7MDD/'
  },
  newcastle: {
    clubName: 'Newcastle United',
    website: 'https://www.newcastleunited.com',
    fixturesUrl: 'https://www.newcastleunited.com/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/newcastle-utd/p6ahw5as/'
  },
  bayern_munich: {
    clubName: 'FC Bayern München',
    website: 'https://fcbayern.com',
    fixturesUrl: 'https://fcbayern.com/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/bayern-munich/z34ZwCLb/',
    appStoreUrl: 'https://apps.apple.com/app/fc-bayern-munich-official/id387641775'
  },
  dortmund: {
    clubName: 'Borussia Dortmund',
    website: 'https://www.bvb.de',
    fixturesUrl: 'https://www.bvb.de/eng/Matches/Overview',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/dortmund/tGCLrt0d/'
  },
  leverkusen: {
    clubName: 'Bayer 04 Leverkusen',
    website: 'https://www.bayer04.de',
    fixturesUrl: 'https://www.bayer04.de/en-us/matchday',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/bayer-leverkusen/S8p3vK5p/'
  },
  juventus: {
    clubName: 'Juventus FC',
    website: 'https://www.juventus.com',
    fixturesUrl: 'https://www.juventus.com/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/juventus/C4mCWm1P/'
  },
  inter: {
    clubName: 'Inter Milan',
    website: 'https://www.inter.it',
    fixturesUrl: 'https://www.inter.it/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/inter/lhQTtGN2/'
  },
  milan: {
    clubName: 'AC Milan',
    website: 'https://www.acmilan.com',
    fixturesUrl: 'https://www.acmilan.com/en/matches',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/ac-milan/8CMyVRmn/'
  },
  psg: {
    clubName: 'Paris Saint-Germain',
    website: 'https://en.psg.fr',
    fixturesUrl: 'https://en.psg.fr/teams/first-team/fixtures-and-results',
    flashscoreTeamUrl: 'https://www.flashscore.com/team/paris-sg/fcglNmSm/'
  }
};

/**
 * Returns Flashscore deep link for a specific match fixture and sub-tab
 */
export function getFlashscoreMatchUrl(
  match: MatchFixture, 
  subTab: 'summary' | 'h2h' | 'odds' | 'lineups' | 'standings' = 'summary'
): string {
  const query = `${match.homeTeam.name} vs ${match.awayTeam.name} ${subTab !== 'summary' ? subTab : ''}`.trim();
  return `https://www.flashscore.com/search/?q=${encodeURIComponent(query)}`;
}

/**
 * Flashscore Home & Live Scores links
 */
export function getFlashscoreTodayUrl(): string {
  return 'https://www.flashscore.com/';
}

export function getFlashscoreLiveNowUrl(): string {
  return 'https://www.flashscore.com/?d=0&s=2';
}

export interface FlashscoreStep {
  stepNumber: number;
  title: string;
  action: string;
  description: string;
  url: string;
  badge: string;
  iconName: string;
}

/**
 * Returns exact step-by-step workflow for tracking games and obtaining live updates on Flashscore
 */
export function getFlashscoreMatchSteps(match: MatchFixture): FlashscoreStep[] {
  return [
    {
      stepNumber: 1,
      title: 'Open Live Scorecard & Timeline',
      action: 'Open Match Summary',
      description: `View real-time goal notifications, minute-by-minute live commentary, and in-play referee decisions for ${match.homeTeam.shortName} vs ${match.awayTeam.shortName}.`,
      url: getFlashscoreMatchUrl(match, 'summary'),
      badge: 'LIVE TICKER',
      iconName: 'Activity'
    },
    {
      stepNumber: 2,
      title: 'Analyze Head-to-Head (H2H) & Form',
      action: 'Open H2H History',
      description: `Inspect last 5 matches, past direct encounters, home/away goal trends, and clean sheet records on Flashscore's official H2H engine.`,
      url: getFlashscoreMatchUrl(match, 'h2h'),
      badge: 'HISTORIC DATA',
      iconName: 'TrendingUp'
    },
    {
      stepNumber: 3,
      title: 'Check Confirmed Lineups & Missing Players',
      action: 'Open Team Lineups',
      description: `Verify starting XI formations, bench options, injury reports, and red card suspensions 1 hour before kickoff.`,
      url: getFlashscoreMatchUrl(match, 'lineups'),
      badge: 'OFFICIAL XI',
      iconName: 'Users'
    },
    {
      stepNumber: 4,
      title: 'Monitor Live Odds & Market Movements',
      action: 'Open Odds Comparison',
      description: `Compare 1X2, Over/Under 2.5, Asian Handicap, and Double Chance payout movements across global bookmakers in real time.`,
      url: getFlashscoreMatchUrl(match, 'odds'),
      badge: 'ODDS TRACKER',
      iconName: 'Percent'
    },
    {
      stepNumber: 5,
      title: 'Star ⭐ to My Games for Instant Sound Alerts',
      action: 'Follow in Flashscore App',
      description: `Click the Star (⭐) icon on Flashscore to receive instant push alerts, goal sounds, and half-time/full-time notifications on mobile and web.`,
      url: `https://www.flashscore.com/search/?q=${encodeURIComponent(match.homeTeam.name + ' ' + match.awayTeam.name)}`,
      badge: 'PUSH NOTIFICATIONS',
      iconName: 'Sparkles'
    }
  ];
}

/**
 * Returns Flashscore tournament/league hub url
 */
export function getFlashscoreLeagueUrl(leagueCode: string): string {
  switch (leagueCode.toUpperCase()) {
    case 'LALIGA':
      return 'https://www.flashscore.com/football/spain/laliga/fixtures/';
    case 'EPL':
      return 'https://www.flashscore.com/football/england/premier-league/fixtures/';
    case 'SERIEA':
      return 'https://www.flashscore.com/football/italy/serie-a/fixtures/';
    case 'BUNDESLIGA':
      return 'https://www.flashscore.com/football/germany/bundesliga/fixtures/';
    case 'WSL':
      return 'https://www.flashscore.com/football/england/wsl/fixtures/';
    case 'LIGA_F':
      return 'https://www.flashscore.com/football/spain/liga-f-women/fixtures/';
    case 'CUPS':
      return 'https://www.flashscore.com/football/europe/champions-league/fixtures/';
    default:
      return 'https://www.flashscore.com/football/';
  }
}

/**
 * Returns Sofascore search URL for cross-verification
 */
export function getSofascoreMatchUrl(match: MatchFixture): string {
  const query = `${match.homeTeam.name} ${match.awayTeam.name}`;
  return `https://www.sofascore.com/search?q=${encodeURIComponent(query)}`;
}

/**
 * Returns official club links (website, fixtures, app) for any team
 */
export function getOfficialClubLinks(team: TeamTactics | { id?: string; name: string }): ClubOfficialLinks {
  const teamId = (team as any).id?.toLowerCase() || '';
  if (CLUB_OFFICIAL_LINKS[teamId]) {
    return CLUB_OFFICIAL_LINKS[teamId];
  }

  // Find by name match
  const tName = team.name.toLowerCase();
  for (const key of Object.keys(CLUB_OFFICIAL_LINKS)) {
    const item = CLUB_OFFICIAL_LINKS[key];
    if (tName.includes(item.clubName.toLowerCase()) || item.clubName.toLowerCase().includes(tName)) {
      return item;
    }
  }

  // Fallback direct search on Google Sports / Club portal
  const cleanName = team.name.replace(/FC|CF|BSC|SV/gi, '').trim();
  return {
    clubName: team.name,
    website: `https://www.google.com/search?q=${encodeURIComponent(team.name + ' official website')}`,
    fixturesUrl: `https://www.google.com/search?q=${encodeURIComponent(team.name + ' official fixtures schedule app')}`,
    flashscoreTeamUrl: `https://www.flashscore.com/search/?q=${encodeURIComponent(team.name)}`
  };
}

/**
 * Returns official league portal link
 */
export function getOfficialLeaguePortalUrl(leagueCode: string): { name: string; url: string } {
  switch (leagueCode.toUpperCase()) {
    case 'LALIGA':
      return { name: 'LaLiga.com Official Schedule', url: 'https://www.laliga.com/en-GB/laliga-easports/results' };
    case 'EPL':
      return { name: 'PremierLeague.com Fixtures', url: 'https://www.premierleague.com/fixtures' };
    case 'SERIEA':
      return { name: 'LegaSerieA.it Match Calendar', url: 'https://www.legaseriea.it/en/serie-a' };
    case 'BUNDESLIGA':
      return { name: 'Bundesliga.com Matchday Hub', url: 'https://www.bundesliga.com/en/bundesliga/matchday' };
    case 'WSL':
      return { name: 'Barclays WSL Official Fixtures', url: 'https://womenscompetitions.thefa.com/en/Competitions/Barclays-WSL' };
    case 'LIGA_F':
      return { name: 'Liga F Official Calendar', url: 'https://www.ligaf.es/calendario' };
    case 'CUPS':
      return { name: 'UEFA.com Champions League Match Center', url: 'https://www.uefa.com/uefachampionsleague/fixtures-results/' };
    default:
      return { name: 'Official League Portal', url: 'https://www.flashscore.com/football/' };
  }
}
