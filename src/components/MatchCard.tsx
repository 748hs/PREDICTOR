import React, { useState } from 'react';
import { MatchFixture, BetSelection, TacticalRuleType } from '../types';
import { 
  Sparkles, 
  Shield, 
  Swords, 
  Plus, 
  Check, 
  ChevronRight, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Flame, 
  Clock, 
  HeartCrack, 
  Copy, 
  CheckCheck, 
  Activity, 
  ExternalLink, 
  Globe, 
  CalendarDays,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { createBetSelectionFromMatch } from '../utils/tacticalEngine';
import { formatSingleMatchText, copyTextToClipboard } from '../utils/copyHelpers';
import { formatMatchDate } from '../data/fixturesData';
import { getFlashscoreMatchUrl, getOfficialClubLinks } from '../utils/officialLinks';
import { createBetSelectionFromUserPrediction } from '../data/userPredictionsData';

interface MatchCardProps {
  match: MatchFixture;
  isSelectionActive: (selectionText: string) => boolean;
  onAddSelection: (selection: BetSelection) => void;
  onOpenDetailModal: (match: MatchFixture) => void;
  onOpenLiveCentre?: (match: MatchFixture) => void;
  onOpenExternalFeeds?: (match: MatchFixture) => void;
  onShowToast?: (msg: string) => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  match,
  isSelectionActive,
  onAddSelection,
  onOpenDetailModal,
  onOpenLiveCentre,
  onOpenExternalFeeds,
  onShowToast,
}) => {
  const { homeTeam, awayTeam, tacticalAnalysis, odds, goalPrediction, oddsMovement } = match;
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const isBanker = tacticalAnalysis.confidenceScore > 85;

  const homeLinks = getOfficialClubLinks(homeTeam);
  const awayLinks = getOfficialClubLinks(awayTeam);
  const flashscoreUrl = getFlashscoreMatchUrl(match);

  const handleCopyMatch = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = formatSingleMatchText(match);
    const success = await copyTextToClipboard(text);
    if (success) {
      setIsCopied(true);
      if (onShowToast) {
        onShowToast(`Copied ${homeTeam.shortName} vs ${awayTeam.shortName} prediction!`);
      }
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const getRuleBadgeColor = (ruleType: TacticalRuleType) => {
    switch (ruleType) {
      case 'AWAY_STRONG_VS_ATTACKING':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'AWAY_STRONG_VS_STRONG':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'AWAY_STRONG_VS_WEAK':
        return 'bg-sky-500/20 text-sky-300 border-sky-500/30';
      case 'HOME_STRONG_DOMINANCE':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      default:
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
    }
  };

  const recommendedSelectionObj = createBetSelectionFromMatch(match);
  const isRecommendedActive = isSelectionActive(tacticalAnalysis.recommendedSelection);

  const handleQuickAdd = (preferredMarket?: string) => {
    const sel = createBetSelectionFromMatch(match, preferredMarket);
    onAddSelection(sel);
  };

  const renderMovement = (key: string) => {
    if (!oddsMovement || !oddsMovement[key]) return null;
    if (oddsMovement[key] === 'up') {
      return (
        <span title="Odds increased on 10s live refresh" className="inline-flex items-center">
          <TrendingUp className="w-2.5 h-2.5 text-emerald-400 inline ml-1 animate-bounce" />
        </span>
      );
    }
    if (oddsMovement[key] === 'down') {
      return (
        <span title="Odds dropped on 10s live refresh" className="inline-flex items-center">
          <TrendingDown className="w-2.5 h-2.5 text-rose-400 inline ml-1 animate-bounce" />
        </span>
      );
    }
    return null;
  };

  const hasAnyOddsShift = oddsMovement && Object.keys(oddsMovement).length > 0;
  const volatility = match.volatilityAnalysis || match.tacticalAnalysis?.volatilityAnalysis;
  const isVolatile = Boolean(volatility?.isVolatile);

  return (
    <div
      id={`match-card-${match.id}`}
      className={`rounded-2xl p-4 sm:p-5 transition group flex flex-col justify-between relative ${
        isBanker
          ? 'bg-slate-900 border-2 border-amber-500/50 hover:border-amber-400/80 shadow-xl shadow-amber-950/20 ring-1 ring-amber-500/20'
          : isVolatile
          ? 'bg-slate-900 border-2 border-amber-500/40 hover:border-amber-400/60 shadow-lg shadow-slate-950/20 ring-1 ring-amber-500/20'
          : hasAnyOddsShift
          ? 'bg-slate-900 border border-emerald-500/50 hover:border-emerald-400/80 shadow-lg shadow-slate-950/20 ring-1 ring-emerald-500/20'
          : 'bg-slate-900 border border-slate-800 hover:border-slate-700/80 shadow-lg shadow-slate-950/20'
      }`}
    >
      
      {/* Header Info */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs text-slate-400 mb-3 pb-2.5 border-b border-slate-800/80">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            {isBanker && (
              <span
                id={`badge-banker-${match.id}`}
                className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-500/25 via-yellow-500/20 to-amber-500/25 text-amber-300 border border-amber-500/50 text-[10px] font-black tracking-wide uppercase shadow-sm"
                title={`High-Probability Banker Pick: ${tacticalAnalysis.confidenceScore}% confidence rating`}
              >
                <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400 animate-pulse shrink-0" />
                <span>BANKER</span>
                <span className="text-[9px] text-amber-200/90 font-mono font-bold">({tacticalAnalysis.confidenceScore}%)</span>
              </span>
            )}

            {isVolatile && (
              <span
                id={`badge-volatile-${match.id}`}
                className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/50 text-[10px] font-black tracking-wide uppercase shadow-sm"
                title={`⚠️ Volatile Match Alert: Home/Away gap is only ${volatility?.performanceGapPct}% (< 5% threshold). Risk of Draw / Stalemate.`}
              >
                <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
                <span>VOLATILE (Δ {volatility?.performanceGapPct}%)</span>
              </span>
            )}

            {hasAnyOddsShift && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-[10px] text-emerald-300 font-bold animate-pulse" title="Odds updated live in the last 10-second sync">
                <Activity className="w-3 h-3 text-emerald-400" />
                <span>10s LIVE SHIFT</span>
              </span>
            )}

            {/* Gender Identification Badge */}
            {(match.gender === 'women' || homeTeam.gender === 'women' || awayTeam.gender === 'women') ? (
              <span
                id={`badge-gender-women-${match.id}`}
                className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 text-[10px] font-extrabold tracking-wide uppercase shadow-sm"
                title="Women's Elite Football Match"
              >
                <span>👩</span>
                <span>WOMEN</span>
              </span>
            ) : (
              <span
                id={`badge-gender-men-${match.id}`}
                className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded-md bg-slate-800/90 text-slate-400 border border-slate-750 text-[10px] font-semibold tracking-wide uppercase"
                title="Men's Professional Football Match"
              >
                <span>👨</span>
                <span>MEN</span>
              </span>
            )}

            <span className="font-bold text-slate-200">{match.league}</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-800/90 text-emerald-300 font-mono font-bold text-[10px] border border-emerald-500/30">
              {match.matchday || 'Matchday'}
            </span>
            <span>•</span>
            <span className="text-slate-300 font-semibold flex items-center space-x-1" title={`Specific Game Date: ${formatMatchDate(match.matchDate, 'full')}`}>
              <CalendarDays className="w-3 h-3 text-emerald-400 shrink-0" />
              <span>{formatMatchDate(match.matchDate, 'game')}</span>
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleCopyMatch}
              className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-md border text-[11px] font-medium transition ${
                isCopied
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold'
                  : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/80 text-slate-300 hover:text-white'
              }`}
              title="Copy match prediction, odds, and tactical details"
            >
              {isCopied ? (
                <>
                  <CheckCheck className="w-3 h-3 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-slate-400" />
                  <span>Copy Game</span>
                </>
              )}
            </button>

            {/* Dynamic Match Status Pill */}
            {match.status === 'live' ? (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-rose-500/20 border border-rose-500/40 text-[10px] text-rose-300 font-black animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                <span>LIVE {match.liveMinute ? `${match.liveMinute}'` : ''}</span>
              </span>
            ) : match.status === 'halftime' ? (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-[10px] text-amber-300 font-bold">
                <span>HT BREAK</span>
              </span>
            ) : match.status === 'finished' ? (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[10px] text-slate-300 font-bold">
                <span>FULL TIME (FT)</span>
              </span>
            ) : (
              <div className="flex items-center space-x-1.5">
                <div className="flex items-center space-x-1 font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-900/30 text-[11px]">
                  <Clock className="w-3 h-3 text-emerald-400" />
                  <span>{match.matchTime}</span>
                </div>
                {match.timeUntilKickoff && (
                  <span className="hidden sm:inline text-[10px] text-slate-400 font-medium">
                    {match.timeUntilKickoff}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Teams Matchup Header */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center mb-3">
          
          {/* Home Team */}
          <div className="sm:col-span-5 flex items-center space-x-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-white shadow-md shrink-0"
              style={{ backgroundColor: homeTeam.logoColor }}
            >
              {homeTeam.code}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-1.5">
                <h3 className="font-bold text-sm sm:text-base text-white truncate">{homeTeam.name}</h3>
                <span className="text-[11px] text-slate-400 font-mono">({homeTeam.overallRating})</span>
              </div>

              {/* Standing Position & Points */}
              {homeTeam.standing && (
                <div className="flex items-center space-x-1.5 text-[10px] text-slate-300 mt-0.5">
                  <span className="font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">
                    #{homeTeam.standing.position}
                  </span>
                  <span className="font-semibold text-slate-200">
                    {homeTeam.standing.points} pts
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">
                    GD {homeTeam.standing.goalDifference > 0 ? `+${homeTeam.standing.goalDifference}` : homeTeam.standing.goalDifference}
                  </span>
                </div>
              )}
              
              {/* Form pills (strict last 5 games) */}
              <div className="flex items-center space-x-1 mt-1">
                <span className="text-[10px] text-cyan-300 font-semibold mr-1" title="Strict Rolling 5-Game Form (Freshest to Oldest)">
                  5-Form:
                </span>
                {homeTeam.last5Matches.slice(0, 5).map((m, i) => (
                  <span
                    key={i}
                    title={`Game ${i + 1} (${i === 0 ? 'Latest, 35% weight' : i === 1 ? '25% weight' : i === 2 ? '18% weight' : i === 3 ? '14% weight' : '8% weight'}): ${m.result} (${m.teamGoals}-${m.opponentGoals} vs ${m.opponent})`}
                    className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center transition-transform hover:scale-110 ${
                      m.result === 'W' ? 'bg-emerald-500 text-slate-950 shadow-xs' : m.result === 'D' ? 'bg-amber-500 text-slate-950' : 'bg-rose-500 text-white'
                    } ${i === 0 ? 'ring-1 ring-white/60' : ''}`}
                  >
                    {m.result}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* VS or Live/FT Score Center */}
          <div className="sm:col-span-2 text-center py-1 sm:py-0">
            {match.status === 'live' || match.status === 'halftime' ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenLiveCentre) onOpenLiveCentre(match);
                }}
                className="group inline-flex flex-col items-center justify-center px-3.5 py-1 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-700/60 shadow-inner transition cursor-pointer"
                title="Click to open Live Match Centre & Goal Manager"
              >
                <span className="text-base sm:text-lg font-black text-rose-200 font-mono tracking-wider group-hover:scale-105 transition-transform">
                  {match.liveScore ? `${match.liveScore.home} - ${match.liveScore.away}` : '0 - 0'}
                </span>
                <span className="text-[9px] font-bold text-rose-400 uppercase tracking-tight flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                  <span>{match.status === 'halftime' ? 'HT' : `${match.liveMinute || 78}'`}</span>
                  <span className="text-[8px] opacity-70 underline ml-0.5">Edit</span>
                </span>
              </button>
            ) : match.status === 'finished' ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenLiveCentre) onOpenLiveCentre(match);
                }}
                className="inline-flex flex-col items-center justify-center px-3.5 py-1 rounded-xl bg-slate-800/90 hover:bg-slate-750 border border-slate-700 transition cursor-pointer"
                title="Click to view match events or adjust score"
              >
                <span className="text-base sm:text-lg font-black text-white font-mono tracking-wider">
                  {match.liveScore ? `${match.liveScore.home} - ${match.liveScore.away}` : 'FT'}
                </span>
                <span className="text-[9px] font-bold text-emerald-400 tracking-tight">
                  FT RESULT
                </span>
              </button>
            ) : (
              <div className="flex flex-col items-center">
                <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-[11px] font-extrabold text-slate-400 border border-slate-700">
                  VS
                </span>
              </div>
            )}
          </div>

          {/* Away Team */}
          <div className="sm:col-span-5 flex items-center sm:flex-row-reverse space-x-3 sm:space-x-reverse text-left sm:text-right">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-white shadow-md shrink-0"
              style={{ backgroundColor: awayTeam.logoColor }}
            >
              {awayTeam.code}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center sm:justify-end space-x-1.5">
                <span className="text-[11px] text-slate-400 font-mono">({awayTeam.overallRating})</span>
                <h3 className="font-bold text-sm sm:text-base text-white truncate">{awayTeam.name}</h3>
              </div>

              {/* Standing Position & Points */}
              {awayTeam.standing && (
                <div className="flex items-center sm:justify-end space-x-1.5 text-[10px] text-slate-300 mt-0.5">
                  <span className="text-slate-400">
                    GD {awayTeam.standing.goalDifference > 0 ? `+${awayTeam.standing.goalDifference}` : awayTeam.standing.goalDifference}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="font-semibold text-slate-200">
                    {awayTeam.standing.points} pts
                  </span>
                  <span className="font-bold text-sky-400 bg-sky-950/60 px-1.5 py-0.5 rounded border border-sky-800/40">
                    #{awayTeam.standing.position}
                  </span>
                </div>
              )}
              
              {/* Form pills (strict last 5 games) */}
              <div className="flex items-center sm:justify-end space-x-1 mt-1">
                <span className="text-[10px] text-cyan-300 font-semibold mr-1" title="Strict Rolling 5-Game Form (Freshest to Oldest)">
                  5-Form:
                </span>
                {awayTeam.last5Matches.slice(0, 5).map((m, i) => (
                  <span
                    key={i}
                    title={`Game ${i + 1} (${i === 0 ? 'Latest, 35% weight' : i === 1 ? '25% weight' : i === 2 ? '18% weight' : i === 3 ? '14% weight' : '8% weight'}): ${m.result} (${m.teamGoals}-${m.opponentGoals} vs ${m.opponent})`}
                    className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center transition-transform hover:scale-110 ${
                      m.result === 'W' ? 'bg-emerald-500 text-slate-950 shadow-xs' : m.result === 'D' ? 'bg-amber-500 text-slate-950' : 'bg-rose-500 text-white'
                    } ${i === 0 ? 'ring-1 ring-white/60' : ''}`}
                  >
                    {m.result}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Official Club & Flashscore Verification Strip */}
        <div className="bg-slate-950/70 rounded-xl px-2.5 py-1.5 border border-slate-800/80 mb-3 flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
          <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
            <span className="inline-flex items-center space-x-1 text-slate-400 text-[10px]">
              <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="hidden xs:inline">Flashscore Hub:</span>
            </span>

            {/* Flashscore Live Match Link */}
            <a
              href={getFlashscoreMatchUrl(match, 'summary')}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border border-rose-800/50 text-[10px] font-bold transition"
              title={`View ${homeTeam.shortName} vs ${awayTeam.shortName} live score & timeline on Flashscore.com`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              <span>Scorecard</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-70" />
            </a>

            {/* Flashscore H2H Link */}
            <a
              href={getFlashscoreMatchUrl(match, 'h2h')}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750 text-[10px] font-medium transition"
              title={`View head-to-head match history on Flashscore`}
            >
              <span>H2H</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>

            {/* Flashscore Odds Link */}
            <a
              href={getFlashscoreMatchUrl(match, 'odds')}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750 text-[10px] font-medium transition"
              title={`Compare live sportsbook odds on Flashscore`}
            >
              <span>Odds</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>

            {/* Home Team Official Schedule */}
            <a
              href={homeLinks.fixturesUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750 text-[10px] font-medium transition truncate max-w-[90px]"
              title={`Official ${homeTeam.name} fixture calendar & app schedule`}
            >
              <Globe className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
              <span className="truncate">{homeTeam.shortName}</span>
            </a>

            {/* Away Team Official Schedule */}
            <a
              href={awayLinks.fixturesUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750 text-[10px] font-medium transition truncate max-w-[90px]"
              title={`Official ${awayTeam.name} fixture calendar & app schedule`}
            >
              <Globe className="w-2.5 h-2.5 text-sky-400 shrink-0" />
              <span className="truncate">{awayTeam.shortName}</span>
            </a>
          </div>

          <div className="text-[10px] text-slate-400 font-mono flex items-center space-x-1">
            <Clock className="w-2.5 h-2.5 text-emerald-400" />
            <span>{match.matchTime} Local</span>
          </div>
        </div>

        {/* Live In-Play Goal Scorers Ticker */}
        {match.liveEvents && match.liveEvents.length > 0 && (
          <div className="bg-rose-950/30 border border-rose-800/40 rounded-xl p-2 px-3 mb-3 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none py-0.5">
              <span className="shrink-0 px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-black uppercase flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                <span>GOALS</span>
              </span>
              <div className="flex items-center space-x-2 text-[11px] text-slate-200 font-medium whitespace-nowrap">
                {match.liveEvents.filter(e => e.type === 'goal').map((g, idx, arr) => (
                  <span key={idx} className="flex items-center space-x-1">
                    <span className="text-emerald-400 font-mono font-bold">{g.minute}'</span>
                    <span className="text-slate-200">{g.playerName}</span>
                    <span className="text-slate-400 text-[10px]">({g.teamName})</span>
                    {idx < arr.length - 1 && (
                      <span className="text-slate-600 ml-1">•</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {onOpenLiveCentre && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLiveCentre(match);
                }}
                className="shrink-0 ml-2 px-2 py-0.5 rounded-md bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold transition shadow-xs"
              >
                Match Centre
              </button>
            )}
          </div>
        )}

        {/* Goal Prediction & xG Banner */}
        {match.goalPrediction && (
          <div className="bg-slate-950/80 rounded-xl p-2 px-3 border border-slate-800 mb-3 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold uppercase">
                Goal Prediction
              </span>
              <span className="font-mono font-bold text-white text-xs">
                {match.goalPrediction.predictedScore}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                ({match.goalPrediction.expectedTotalGoals.toFixed(1)} xG)
              </span>
            </div>

            <div className="flex items-center space-x-2 text-[10px] text-slate-300">
              <span>O1.5: <strong className="text-emerald-400">{match.goalPrediction.over15ProbabilityPct}%</strong></span>
              <span className="text-slate-600">•</span>
              <span>BTTS: <strong className="text-amber-400">{match.goalPrediction.bttsProbabilityPct}%</strong></span>
            </div>
          </div>
        )}

        {/* Tactical Strengths Bar (ATK, MID, DEF) */}
        <div className="bg-slate-950/60 rounded-xl p-2.5 border border-slate-800/80 mb-3.5 space-y-2">
          <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
            
            {/* Attack */}
            <div className="bg-slate-900/90 rounded-lg p-1.5 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">ATTACK</span>
              <div className="flex justify-between items-center font-bold px-1 mt-0.5">
                <span className={homeTeam.attackRating >= awayTeam.attackRating ? 'text-emerald-400' : 'text-slate-300'}>
                  {homeTeam.attackRating}
                </span>
                <span className="text-slate-400 text-[9px]">vs</span>
                <span className={awayTeam.attackRating >= homeTeam.attackRating ? 'text-emerald-400' : 'text-slate-300'}>
                  {awayTeam.attackRating}
                </span>
              </div>
            </div>

            {/* Midfield */}
            <div className="bg-slate-900/90 rounded-lg p-1.5 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">MIDFIELD</span>
              <div className="flex justify-between items-center font-bold px-1 mt-0.5">
                <span className={homeTeam.midfieldRating >= awayTeam.midfieldRating ? 'text-emerald-400' : 'text-slate-300'}>
                  {homeTeam.midfieldRating}
                </span>
                <span className="text-slate-400 text-[9px]">vs</span>
                <span className={awayTeam.midfieldRating >= homeTeam.midfieldRating ? 'text-emerald-400' : 'text-slate-300'}>
                  {awayTeam.midfieldRating}
                </span>
              </div>
            </div>

            {/* Defence */}
            <div className="bg-slate-900/90 rounded-lg p-1.5 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">DEFENCE</span>
              <div className="flex justify-between items-center font-bold px-1 mt-0.5">
                <span className={homeTeam.defenceRating >= awayTeam.defenceRating ? 'text-emerald-400' : 'text-slate-300'}>
                  {homeTeam.defenceRating}
                </span>
                <span className="text-slate-400 text-[9px]">vs</span>
                <span className={awayTeam.defenceRating >= homeTeam.defenceRating ? 'text-emerald-400' : 'text-slate-300'}>
                  {awayTeam.defenceRating}
                </span>
              </div>
            </div>

          </div>

          {/* Star player showcase */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-1 border-t border-slate-800/60">
            <div className="truncate max-w-[48%]">
              <span className="text-slate-400">Key: </span>
              <strong className="text-slate-300 font-semibold">{homeTeam.keyPlayers[0]?.name}</strong>
              <span className="text-[10px] text-emerald-400 ml-1">({homeTeam.keyPlayers[0]?.rating})</span>
            </div>
            <div className="truncate max-w-[48%] text-right">
              <span className="text-slate-400">Key: </span>
              <strong className="text-slate-300 font-semibold">{awayTeam.keyPlayers[0]?.name}</strong>
              <span className="text-[10px] text-emerald-400 ml-1">({awayTeam.keyPlayers[0]?.rating})</span>
            </div>
          </div>
        </div>

        {/* Squad Lineup & Injury Quick Banner */}
        <div className="mb-3 flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950/90 border border-slate-800 text-[10px]">
          <div className="flex items-center space-x-1.5 text-slate-300 truncate">
            <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="font-medium truncate">
              {homeTeam.formation?.shape || '4-3-3'} vs {awayTeam.formation?.shape || '4-3-3'}
            </span>
          </div>

          <div className="flex items-center space-x-1.5 shrink-0">
            {((homeTeam.injuries?.length || 0) + (homeTeam.suspensions?.length || 0) + (awayTeam.injuries?.length || 0) + (awayTeam.suspensions?.length || 0)) > 0 ? (
              <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold flex items-center space-x-1">
                <HeartCrack className="w-3 h-3 text-rose-400" />
                <span>
                  {(homeTeam.injuries?.length || 0) + (homeTeam.suspensions?.length || 0) + (awayTeam.injuries?.length || 0) + (awayTeam.suspensions?.length || 0)} Out (Inj/Cards)
                </span>
              </span>
            ) : (
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-medium">
                Lineups 100% Fit
              </span>
            )}
          </div>
        </div>

        {/* 🟡 User Uploaded Prediction Box */}
        {match.userPrediction && (
          <div className="rounded-xl p-3 mb-3 bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900/60 border border-amber-500/40 shadow-xs relative">
            <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
              <div className="flex items-center space-x-1.5 flex-wrap gap-1">
                <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-black bg-amber-400 text-slate-950 uppercase tracking-wider">
                  <span>🟡 MY PREDICTION</span>
                </span>
                <span className="text-[10px] text-slate-300 font-medium">
                  AI Mark: <strong className="text-white font-mono">{match.userPrediction.systemMark}</strong>
                </span>
                <span className="text-[10px] text-slate-400 capitalize">
                  ({match.userPrediction.agreementStatus.replace('_', ' ')})
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (match.userPrediction) {
                    const sel = createBetSelectionFromUserPrediction(match.userPrediction, 'combo');
                    onAddSelection(sel);
                  }
                }}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-bold transition shadow-xs ${
                  isSelectionActive(match.userPrediction.userPredictionText)
                    ? 'bg-amber-400 text-slate-950 font-black'
                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold'
                }`}
              >
                {isSelectionActive(match.userPrediction.userPredictionText) ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Added Pick</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3" />
                    <span>Add Pick</span>
                  </>
                )}
              </button>
            </div>
            
            <p className="text-xs font-extrabold text-amber-200 leading-snug">
              {match.userPrediction.userPredictionText}
            </p>
          </div>
        )}

        {/* ⚠️ Volatile Match Risk Banner (<5% gap) */}
        {isVolatile && volatility && (
          <div className="rounded-xl p-3 mb-3 bg-amber-950/40 border border-amber-500/50 shadow-sm">
            <div className="flex items-center justify-between gap-1.5 mb-1">
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
                <span className="text-[10px] font-black text-amber-300 uppercase tracking-wide">
                  ⚠️ Volatile Match Alert (Δ {volatility.performanceGapPct}% Gap)
                </span>
              </div>
              <span className="text-[10px] font-bold text-amber-200 bg-amber-500/20 px-1.5 py-0.2 rounded border border-amber-500/30">
                ~{volatility.stalemateProbabilityPct}% Draw Risk
              </span>
            </div>
            
            <p className="text-[11px] text-slate-300 leading-snug">
              Narrow performance margin under 5% creates high deadlock variance. <strong className="text-amber-300">Avoid straight 1X2 singles</strong>; prefer <span className="text-emerald-400 font-semibold">{volatility.suggestedSafeMarket}</span> to protect your slip.
            </p>
          </div>
        )}

        {/* Primary Tactical System Recommendation Box */}
        <div
          className={`rounded-xl p-3.5 mb-3.5 relative overflow-hidden transition ${
            isBanker
              ? 'bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-950 border border-amber-500/50 shadow-inner'
              : 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-emerald-500/30'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
            <div className="flex items-center space-x-1.5 flex-wrap gap-1">
              {isBanker && (
                <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-black bg-amber-500 text-slate-950 uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-2.5 h-2.5 fill-slate-950 text-slate-950" />
                  <span>BANKER</span>
                </span>
              )}
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${getRuleBadgeColor(tacticalAnalysis.ruleType)}`}>
                {tacticalAnalysis.ruleTitle}
              </span>
            </div>

            {tacticalAnalysis.awayRiskShieldActive && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold">
                <Shield className="w-3 h-3" />
                <span>Zero-Risk Away Shield</span>
              </span>
            )}
            
            <span
              className={`text-[11px] font-bold ${
                isBanker
                  ? 'text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/30 flex items-center space-x-1'
                  : 'text-emerald-400'
              }`}
            >
              {isBanker && <Flame className="w-3 h-3 text-amber-400 fill-amber-400 inline shrink-0" />}
              <span>Confidence: {tacticalAnalysis.confidenceScore}%</span>
            </span>
          </div>

          {tacticalAnalysis.awayRiskShieldActive && tacticalAnalysis.awayShieldReason && (
            <div className="mb-2 p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-[10px] text-emerald-300 flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="line-clamp-1">{tacticalAnalysis.awayShieldReason}</span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 mt-1">
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] text-slate-400 block">SYSTEM PICK</span>
                {isBanker && (
                  <span className="text-[9px] font-extrabold text-amber-400 uppercase tracking-wider">
                    • HIGH-PROBABILITY
                  </span>
                )}
              </div>
              <p className="text-sm font-extrabold text-white">
                {tacticalAnalysis.recommendedSelection}
              </p>
            </div>
            
            <button
              onClick={() => handleQuickAdd()}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg font-bold text-xs transition shadow-md ${
                isRecommendedActive
                  ? 'bg-emerald-500 text-slate-950'
                  : isBanker
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {isRecommendedActive ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>{tacticalAnalysis.odds.toFixed(2)}x</span>
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {tacticalAnalysis.reasoning}
          </p>
        </div>

      </div>

      {/* Quick Market Betting Odds Grid */}
      <div>
        <div className="grid grid-cols-4 gap-1.5 text-center text-xs mb-3">
          
          {/* 1X / Home or Draw */}
          <button
            onClick={() => handleQuickAdd('double_chance')}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-300 transition"
          >
            <span className="block text-[10px] text-slate-400">DC (1X/X2)</span>
            <span className="font-bold text-white text-xs">
              {match.awayTeam.overallRating >= match.homeTeam.overallRating ? odds.doubleChanceX2.toFixed(2) : odds.doubleChance1X.toFixed(2)}
              {renderMovement('doubleChanceX2')}
            </span>
          </button>

          {/* Over 1.5 Goals */}
          <button
            onClick={() => handleQuickAdd('over_15')}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-300 transition"
          >
            <span className="block text-[10px] text-slate-400">Over 1.5</span>
            <span className="font-bold text-emerald-400 text-xs">
              {odds.over15Goals.toFixed(2)}
              {renderMovement('over15Goals')}
            </span>
          </button>

          {/* BTTS - Yes */}
          <button
            onClick={() => handleQuickAdd('btts')}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-300 transition"
          >
            <span className="block text-[10px] text-slate-400">BTTS</span>
            <span className="font-bold text-amber-400 text-xs">
              {odds.bttsYes.toFixed(2)}
              {renderMovement('bttsYes')}
            </span>
          </button>

          {/* DC & Over 1.5 Combo */}
          <button
            onClick={() => handleQuickAdd('win_draw_over15')}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-300 transition"
          >
            <span className="block text-[10px] text-slate-400">DC+O1.5</span>
            <span className="font-bold text-sky-400 text-xs">
              {match.awayTeam.overallRating >= match.homeTeam.overallRating ? odds.awayWinOrDrawAndOver15.toFixed(2) : odds.homeWinOrDrawAndOver15.toFixed(2)}
              {renderMovement('awayWinOrDrawAndOver15')}
            </span>
          </button>

        </div>

        {/* Action Button: Detailed Match Analysis Modal, External Feeds & Quick Copy */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onOpenDetailModal(match)}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 hover:text-white flex items-center justify-center space-x-2 transition group shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 group-hover:rotate-12 transition-transform" />
            <span>Tactical Pitch & Lineups</span>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {onOpenExternalFeeds && (
            <button
              type="button"
              onClick={() => onOpenExternalFeeds(match)}
              className="py-2.5 px-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-amber-500/30 hover:border-amber-500/60 text-amber-300 hover:text-amber-200 text-xs font-bold flex items-center space-x-1.5 transition shrink-0 shadow-sm"
              title="View live updates from Flashscore & compare Betway / Bet365 odds"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span className="hidden sm:inline">Feeds</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyMatch}
            className={`py-2.5 px-3 rounded-xl border flex items-center justify-center space-x-1.5 text-xs font-semibold transition shrink-0 ${
              isCopied
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-800/90 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
            }`}
            title="Copy full match details and prediction"
          >
            {isCopied ? (
              <>
                <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
};
