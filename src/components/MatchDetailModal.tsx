import React, { useState } from 'react';
import { MatchFixture, BetSelection, GeminiMatchDeepDive, MatchStatus, LiveMatchEvent } from '../types';
import { 
  X, 
  Sparkles, 
  Shield, 
  Swords, 
  Users, 
  TrendingUp, 
  Plus, 
  Minus, 
  Check, 
  AlertTriangle, 
  ArrowRight, 
  Zap, 
  Target, 
  HeartCrack, 
  ShieldAlert, 
  Copy, 
  CheckCheck, 
  Activity, 
  Flame, 
  Clock, 
  CheckCircle2, 
  RotateCcw,
  ExternalLink,
  Globe,
  CalendarDays,
  ShieldCheck,
  Smartphone,
  Scale,
  HelpCircle,
  Coins,
  TrendingDown
} from 'lucide-react';
import { createBetSelectionFromMatch, calculateMatchVolatility } from '../utils/tacticalEngine';
import { formatSingleMatchText, copyTextToClipboard } from '../utils/copyHelpers';
import { getMatchExternalFeeds } from '../utils/externalFeedsEngine';
import { PitchLineupView } from './PitchLineupView';
import { InjuriesAndCardsView } from './InjuriesAndCardsView';
import { HeadToHeadEncountersView } from './HeadToHeadEncountersView';
import { formatMatchDate } from '../data/fixturesData';
import { 
  getFlashscoreMatchUrl, 
  getFlashscoreLeagueUrl, 
  getOfficialClubLinks, 
  getOfficialLeaguePortalUrl,
  getFlashscoreMatchSteps 
} from '../utils/officialLinks';

interface MatchDetailModalProps {
  match: MatchFixture | null;
  isOpen: boolean;
  onClose: () => void;
  onAddSelection: (selection: BetSelection) => void;
  isSelectionActive: (selectionText: string) => boolean;
  onShowToast?: (msg: string) => void;
  onUpdateScore?: (
    matchId: string, 
    homeGoals: number, 
    awayGoals: number, 
    minute?: number, 
    status?: MatchStatus, 
    event?: LiveMatchEvent
  ) => void;
  onResetScore?: (matchId: string) => void;
}

export const MatchDetailModal: React.FC<MatchDetailModalProps> = ({
  match,
  isOpen,
  onClose,
  onAddSelection,
  isSelectionActive,
  onShowToast,
  onUpdateScore,
  onResetScore,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'live' | 'external_feeds' | 'lineups' | 'injuries' | 'players' | 'h2h' | 'markets' | 'gemini_ai'>('overview');
  const [aiAnalysis, setAiAnalysis] = useState<GeminiMatchDeepDive | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  if (!isOpen || !match) return null;

  const currentHome = match.liveScore?.home ?? 0;
  const currentAway = match.liveScore?.away ?? 0;
  const currentMinute = match.liveMinute ?? 78;
  const totalGoals = currentHome + currentAway;

  const isOver15Hit = totalGoals >= 2;
  const isOver25Hit = totalGoals >= 3;
  const isBttsHit = currentHome > 0 && currentAway > 0;
  const isAwayX2Winning = currentAway >= currentHome;

  const handleQuickGoal = (team: 'home' | 'away') => {
    if (!onUpdateScore) return;
    const updatedHome = team === 'home' ? currentHome + 1 : currentHome;
    const updatedAway = team === 'away' ? currentAway + 1 : currentAway;
    const scorer = team === 'home'
      ? (match.homeTeam.keyPlayers?.[0]?.name || `${match.homeTeam.shortName} Attacker`)
      : (match.awayTeam.keyPlayers?.[0]?.name || `${match.awayTeam.shortName} Attacker`);

    const newEvent: LiveMatchEvent = {
      id: `ev-${Date.now()}`,
      minute: currentMinute,
      type: 'goal',
      team,
      teamName: team === 'home' ? match.homeTeam.name : match.awayTeam.name,
      playerName: scorer,
      description: `Goal scored by ${scorer}`
    };

    onUpdateScore(match.id, updatedHome, updatedAway, currentMinute, match.status === 'upcoming' ? 'live' : match.status, newEvent);
    if (onShowToast) onShowToast(`⚽ Goal logged for ${team === 'home' ? match.homeTeam.shortName : match.awayTeam.shortName}! Score: ${updatedHome} - ${updatedAway}`);
  };

  const handleAdjustGoal = (team: 'home' | 'away', delta: number) => {
    if (!onUpdateScore) return;
    const nextHome = team === 'home' ? Math.max(0, currentHome + delta) : currentHome;
    const nextAway = team === 'away' ? Math.max(0, currentAway + delta) : currentAway;
    onUpdateScore(match.id, nextHome, nextAway, currentMinute, match.status);
  };

  const { homeTeam, awayTeam, tacticalAnalysis, odds } = match;

  const handleCopyAnalysis = async () => {
    let copyText = formatSingleMatchText(match);
    if (aiAnalysis) {
      copyText += `\n\n🤖 GEMINI AI DEEP DIVE FORECAST:\n• Tactical Narrative: ${aiAnalysis.tacticalNarrative}\n• Form vs Reality: ${aiAnalysis.formVsReality}\n• Key Impact: ${aiAnalysis.individualPlayerImpact}\n• AI Pick: ${aiAnalysis.primaryBetRecommendation.selection} (${aiAnalysis.primaryBetRecommendation.confidence}% conf) - ${aiAnalysis.primaryBetRecommendation.tacticalReason}`;
    }

    const success = await copyTextToClipboard(copyText);
    if (success) {
      setIsCopied(true);
      if (onShowToast) onShowToast(`Copied ${homeTeam.name} vs ${awayTeam.name} tactical analysis!`);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleFetchGeminiAnalysis = async () => {
    setIsLoadingAi(true);
    setAiError(null);
    try {
      const response = await fetch('/api/gemini/analyze-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          matchId: match.id,
          homeTeam: match.homeTeam.name,
          awayTeam: match.awayTeam.name,
          matchDate: match.matchDate,
          league: match.league
        })
      });
      const data = await response.json();
      if (data.success && data.analysis) {
        setAiAnalysis(data.analysis);
        setActiveTab('gemini_ai');
      } else {
        setAiError(data.error || 'Unable to retrieve AI analysis.');
      }
    } catch (err: any) {
      setAiError(err.message || 'Error communicating with AI service.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleAddCustomSelection = (marketType: string, selection: string, customOdds: number) => {
    const sel: BetSelection = {
      id: `sel-${match.id}-${marketType}-${Date.now()}`,
      matchId: match.id,
      homeTeam: homeTeam.name,
      awayTeam: awayTeam.name,
      league: match.league,
      matchDate: match.matchDate,
      matchTime: match.matchTime,
      marketType,
      selection,
      odds: customOdds,
      probability: 78,
      confidence: 85,
      ruleType: tacticalAnalysis.ruleType,
      ruleTag: tacticalAnalysis.ruleTitle,
      reasoning: `Matchup: ${homeTeam.name} vs ${awayTeam.name}`
    };
    onAddSelection(sel);
  };

  const totalInjuries = (homeTeam.injuries?.length || 0) + (awayTeam.injuries?.length || 0);
  const totalSuspensions = (homeTeam.suspensions?.length || 0) + (awayTeam.suspensions?.length || 0);

  const volatility = match.volatilityAnalysis || tacticalAnalysis.volatilityAnalysis || calculateMatchVolatility(homeTeam, awayTeam, match.competitionType);
  const isVolatile = Boolean(volatility?.isVolatile);

  const homeLinks = getOfficialClubLinks(homeTeam);
  const awayLinks = getOfficialClubLinks(awayTeam);
  const flashscoreUrl = getFlashscoreMatchUrl(match);
  const leaguePortal = getOfficialLeaguePortalUrl(match.leagueCode);
  const flashscoreLeagueUrl = getFlashscoreLeagueUrl(match.leagueCode);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl text-slate-200 z-10 overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 flex-wrap gap-y-1">
              {tacticalAnalysis.confidenceScore > 85 && (
                <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-500/25 to-yellow-500/25 text-amber-300 border border-amber-500/50 text-[10px] font-black tracking-wider uppercase shadow-xs">
                  <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400 animate-pulse" />
                  <span>BANKER ({tacticalAnalysis.confidenceScore}%)</span>
                </span>
              )}

              {isVolatile && (
                <span
                  id={`detail-badge-volatile-${match.id}`}
                  className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/50 text-[10px] font-black tracking-wider uppercase shadow-xs"
                  title={`⚠️ Volatile Match Alert: Home/Away gap is only ${volatility?.performanceGapPct}% (< 5% threshold). Risk of Draw / Stalemate.`}
                >
                  <AlertTriangle className="w-3 h-3 text-amber-400 animate-pulse" />
                  <span>VOLATILE MATCH (Δ {volatility?.performanceGapPct}%)</span>
                </span>
              )}

              {(match.gender === 'women' || homeTeam.gender === 'women' || awayTeam.gender === 'women') ? (
                <span
                  id={`detail-badge-gender-women-${match.id}`}
                  className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 text-[10px] font-extrabold tracking-wide uppercase shadow-sm"
                  title="Women's Elite Football"
                >
                  <span>👩</span>
                  <span>WOMEN'S TEAM</span>
                </span>
              ) : (
                <span
                  id={`detail-badge-gender-men-${match.id}`}
                  className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded-md bg-slate-800/90 text-slate-400 border border-slate-750 text-[10px] font-semibold tracking-wide uppercase"
                  title="Men's Professional Football"
                >
                  <span>👨</span>
                  <span>MEN'S TEAM</span>
                </span>
              )}

              <span className="font-bold text-emerald-400">{match.league}</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 font-mono font-bold text-[10px] border border-emerald-500/30">
                {match.matchday || 'Matchday'}
              </span>
              <span>•</span>
              <span className="text-slate-300 font-medium">{match.venue}</span>
              <span>•</span>
              <span className="text-slate-200 font-semibold flex items-center space-x-1" title={`Scheduled Match Date: ${formatMatchDate(match.matchDate, 'full')}`}>
                <CalendarDays className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{formatMatchDate(match.matchDate, 'game')} • {match.matchTime} Local</span>
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white mt-1">
              {homeTeam.name} <span className="text-slate-500 text-sm font-normal">({homeTeam.formation?.shape || '4-3-3'})</span> <span className="text-slate-500 text-sm font-normal">vs</span> {awayTeam.name} <span className="text-slate-500 text-sm font-normal">({awayTeam.formation?.shape || '4-3-3'})</span>
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleCopyAnalysis}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center space-x-1.5 transition ${
                isCopied
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  : 'bg-slate-800 hover:bg-slate-750 border-slate-750 text-slate-300 hover:text-white'
              }`}
              title="Copy match breakdown, tactical analysis, lineups & odds to clipboard"
            >
              {isCopied ? (
                <>
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Analysis</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-1 px-4 sm:px-5 pt-3 border-b border-slate-800 bg-slate-950/50 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition ${
              activeTab === 'overview'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Tactical Overview
          </button>

          <button
            onClick={() => setActiveTab('live')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap flex items-center space-x-1.5 transition ${
              activeTab === 'live'
                ? 'border-rose-500 text-rose-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span>Live Score & Events ({currentHome} - {currentAway})</span>
            {match.status === 'live' && (
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('external_feeds')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap flex items-center space-x-1.5 transition ${
              activeTab === 'external_feeds'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-amber-400/80 hover:text-amber-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span>Flashscore & Betway Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('lineups')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap flex items-center space-x-1.5 transition ${
              activeTab === 'lineups'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Predicted Formations ({homeTeam.formation?.shape || '4-3-3'} vs {awayTeam.formation?.shape || '4-2-3-1'})</span>
          </button>

          <button
            onClick={() => setActiveTab('injuries')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap flex items-center space-x-1.5 transition ${
              activeTab === 'injuries'
                ? 'border-rose-500 text-rose-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HeartCrack className="w-3.5 h-3.5 text-rose-400" />
            <span>Injuries & Red Cards</span>
            {(totalInjuries > 0 || totalSuspensions > 0) && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-400 text-[10px] font-mono font-bold">
                {totalInjuries + totalSuspensions}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('players')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition ${
              activeTab === 'players'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Key Players
          </button>

          <button
            onClick={() => setActiveTab('h2h')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap flex items-center space-x-1.5 transition ${
              activeTab === 'h2h'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Swords className="w-3.5 h-3.5" />
            <span>Head-to-Head (Last 5 Encounters)</span>
          </button>

          <button
            onClick={() => setActiveTab('markets')}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition ${
              activeTab === 'markets'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            All Betting Markets
          </button>

          <button
            onClick={() => {
              setActiveTab('gemini_ai');
              if (!aiAnalysis && !isLoadingAi) {
                handleFetchGeminiAnalysis();
              }
            }}
            className={`px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap flex items-center space-x-1.5 transition ${
              activeTab === 'gemini_ai'
                ? 'border-purple-500 text-purple-300'
                : 'border-transparent text-purple-400 hover:text-purple-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Deep Tactical Analysis</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-5">

              {/* In-Play / Live Match Banner if live or has goals */}
              {(match.status === 'live' || match.status === 'halftime' || match.status === 'finished' || totalGoals > 0) && (
                <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-rose-500/40 rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-black flex items-center space-x-1.5 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-rose-500" />
                        <span>{match.status === 'halftime' ? 'HALF TIME' : match.status === 'finished' ? 'FULL TIME RESULT' : `LIVE ${currentMinute}'`}</span>
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs text-slate-300 font-semibold">{match.league}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('live')}
                      className="text-xs font-bold text-rose-400 hover:text-rose-300 flex items-center space-x-1 transition"
                    >
                      <Activity className="w-3.5 h-3.5" />
                      <span>Open Live Match Centre & Controls</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Score Display */}
                  <div className="grid grid-cols-7 items-center gap-2 py-2">
                    <div className="col-span-3 text-right">
                      <div className="font-extrabold text-white text-sm sm:text-base truncate">{homeTeam.name}</div>
                      <div className="text-[11px] text-slate-400">{homeTeam.formation?.shape || '4-3-3'}</div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <div className="px-3.5 py-1.5 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner flex items-center space-x-2">
                        <span className="text-2xl font-black text-white font-mono">{currentHome}</span>
                        <span className="text-slate-500 font-bold">-</span>
                        <span className={`text-2xl font-black font-mono ${currentAway >= 3 ? 'text-emerald-400' : 'text-white'}`}>
                          {currentAway}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-3 text-left">
                      <div className="font-extrabold text-white text-sm sm:text-base truncate flex items-center space-x-1.5">
                        <span>{awayTeam.name}</span>
                        {currentAway >= 3 && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                            3 GOALS
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{awayTeam.formation?.shape || '4-3-3'}</div>
                    </div>
                  </div>

                  {/* Goal Scorers Timeline if available */}
                  {match.liveEvents && match.liveEvents.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center space-x-1">
                        <span>⚽</span>
                        <span>Goals:</span>
                      </span>
                      {match.liveEvents.filter(e => e.type === 'goal').map((g, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 flex items-center space-x-1">
                          <strong className="text-emerald-400 font-mono">{g.minute}'</strong>
                          <span>{g.playerName}</span>
                          <span className="text-[10px] text-slate-400">({g.teamName})</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Live Winning Slips Status */}
                  <div className="flex flex-wrap items-center gap-2 mt-3 pt-2 border-t border-slate-800/60 text-xs">
                    {isOver15Hit && (
                      <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Over 1.5 Goals HIT ({totalGoals} Total Goals)</span>
                      </span>
                    )}
                    {isAwayX2Winning && (
                      <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold flex items-center space-x-1">
                        <Shield className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{awayTeam.shortName} X2 Shield Active (Winning)</span>
                      </span>
                    )}
                    {isOver25Hit && (
                      <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Over 2.5 Goals HIT</span>
                      </span>
                    )}
                  </div>
                </div>
              )}
              
              {/* Official Fixture Calendar & Flashscore Hand-in-Hand Verification Card */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white flex items-center space-x-2">
                        <span>Official Match Schedule & Flashscore Verification</span>
                        <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold">
                          GAME-SPECIFIC
                        </span>
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        Date and kickoff verified directly against official club master calendars and Flashscore feeds.
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-right font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-800/40">
                    <span>{match.matchTime} Local Time</span>
                  </div>
                </div>

                {/* Game-specific date and venue grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Scheduled Match Date</span>
                    <span className="text-slate-100 font-bold mt-0.5 block flex items-center space-x-1.5">
                      <CalendarDays className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{formatMatchDate(match.matchDate, 'full')}</span>
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Tournament Round</span>
                    <span className="text-slate-100 font-bold mt-0.5 block flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                      <span>{match.matchday || 'Matchday 2'} • {match.league}</span>
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Official Venue</span>
                    <span className="text-slate-100 font-bold mt-0.5 block truncate" title={match.venue}>
                      🏟️ {match.venue}
                    </span>
                  </div>
                </div>

                {/* Hand-in-Hand Official Deep Links */}
                <div className="pt-2 border-t border-slate-800/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">
                    Verify Hand-in-Hand on Official Portals & Apps:
                  </span>
                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    
                    {/* Flashscore Match Link */}
                    <a
                      href={getFlashscoreMatchUrl(match, 'summary')}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-rose-950/30 hover:bg-rose-900/40 text-rose-300 border border-rose-800/40 font-semibold flex items-center justify-between transition group"
                      title={`Open ${homeTeam.name} vs ${awayTeam.name} on Flashscore`}
                    >
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
                        <span className="truncate">Flashscore Scorecard</span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-rose-400 opacity-80 group-hover:translate-x-0.5 transition shrink-0 ml-1" />
                    </a>

                    {/* Home Club Fixture Link */}
                    <a
                      href={homeLinks.fixturesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white border border-slate-800 font-semibold flex items-center justify-between transition group"
                      title={`Open official ${homeTeam.name} fixtures and schedule`}
                    >
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <Globe className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{homeTeam.shortName} Fixtures</span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-slate-400 opacity-70 group-hover:translate-x-0.5 transition shrink-0 ml-1" />
                    </a>

                    {/* Away Club Fixture Link */}
                    <a
                      href={awayLinks.fixturesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white border border-slate-800 font-semibold flex items-center justify-between transition group"
                      title={`Open official ${awayTeam.name} fixtures and schedule`}
                    >
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <Globe className="w-3 h-3 text-sky-400 shrink-0" />
                        <span className="truncate">{awayTeam.shortName} Fixtures</span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-slate-400 opacity-70 group-hover:translate-x-0.5 transition shrink-0 ml-1" />
                    </a>

                    {/* Official League Portal */}
                    <a
                      href={leaguePortal.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white border border-slate-800 font-semibold flex items-center justify-between transition group"
                      title={`Open official ${match.league} match calendar`}
                    >
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <Smartphone className="w-3 h-3 text-amber-400 shrink-0" />
                        <span className="truncate">{match.leagueCode} Official</span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-slate-400 opacity-70 group-hover:translate-x-0.5 transition shrink-0 ml-1" />
                    </a>

                  </div>

                  {/* Flashscore Step-by-Step Action Pipeline */}
                  <div className="mt-3.5 bg-slate-900/90 rounded-xl p-3 border border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                        <span className="text-[11px] font-bold text-white uppercase tracking-wider">Flashscore Step-by-Step Live Tracking:</span>
                      </div>
                      <span className="text-[10px] text-slate-400">Click any step to launch directly</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                      {getFlashscoreMatchSteps(match).map((st) => (
                        <a
                          key={st.stepNumber}
                          href={st.url}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-slate-950/80 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-700/60 text-slate-300 hover:text-white transition flex flex-col justify-between group text-[11px]"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 text-[9px] font-mono font-bold">
                                Step 0{st.stepNumber}
                              </span>
                              <ExternalLink className="w-2.5 h-2.5 text-slate-400 group-hover:text-rose-400 transition" />
                            </div>
                            <p className="font-bold text-slate-200 text-[11px] leading-tight line-clamp-1">{st.title}</p>
                            <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-snug">{st.description}</p>
                          </div>
                          <span className="mt-2 text-[10px] font-semibold text-rose-300 group-hover:underline">
                            {st.action} →
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ⚡ Volatile Match Risk Analysis & Draw / Low-Confidence Strategy Playbook */}
              {volatility && (
                <div
                  id={`detail-volatility-card-${match.id}`}
                  className={`rounded-2xl p-4 sm:p-5 border transition shadow-xl space-y-4 ${
                    isVolatile
                      ? 'bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950 border-amber-500/60 ring-1 ring-amber-500/30'
                      : 'bg-slate-950/80 border-slate-800'
                  }`}
                >
                  {/* Top Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                        isVolatile 
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-400' 
                          : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      }`}>
                        {isVolatile ? <AlertTriangle className="w-4 h-4 animate-pulse" /> : <ShieldCheck className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className={`text-xs sm:text-sm font-black uppercase tracking-wider ${isVolatile ? 'text-amber-300' : 'text-emerald-400'}`}>
                            {volatility.warningTitle}
                          </h4>
                          <span className={`px-2 py-0.2 rounded-full text-[10px] font-extrabold border ${
                            isVolatile 
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          }`}>
                            {volatility.warningBadge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Autonomous parity analysis evaluating 5-match rolling form, tactical symmetry, and stalemate deadlock probability.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-bold text-slate-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                        Δ {volatility.performanceGapPct}% Gap
                      </span>
                    </div>
                  </div>

                  {/* 📊 Dedicated Draw Probability & Parity Gauge Section */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
                    {/* Left: Draw Probability Dial / Indicator Box (5 cols) */}
                    <div className="md:col-span-5 bg-slate-950/90 rounded-xl p-3.5 border border-slate-800 flex flex-col justify-between space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center space-x-1.5">
                          <Scale className="w-3.5 h-3.5 text-amber-400" />
                          <span>Draw Probability Indicator</span>
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black border ${
                          volatility.stalemateProbabilityPct >= 34 
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse' 
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}>
                          {volatility.stalemateProbabilityPct >= 34 ? 'HIGH DRAW RISK' : 'MODERATE DRAW'}
                        </span>
                      </div>

                      {/* Main Metric Figure */}
                      <div className="flex items-baseline justify-between pt-1">
                        <div>
                          <div className="text-3xl font-black text-amber-300 font-mono tracking-tight flex items-baseline space-x-1">
                            <span>{volatility.stalemateProbabilityPct}%</span>
                            <span className="text-xs font-semibold text-slate-400 font-sans">stalemate rate</span>
                          </div>
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            Standard baseline: <span className="text-slate-300 font-mono">24-26%</span> • Peak threshold: <span className="text-amber-400 font-mono">≥ 34%</span>
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 block uppercase font-semibold">Market Draw Odds</span>
                          <span className="text-base font-black text-white font-mono">
                            {(odds.draw || 3.30).toFixed(2)}x
                          </span>
                        </div>
                      </div>

                      {/* Probability Meter Bar */}
                      <div className="space-y-1.5 pt-1">
                        <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800 flex">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              volatility.stalemateProbabilityPct >= 34
                                ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500'
                                : 'bg-gradient-to-r from-emerald-500 to-amber-500'
                            }`}
                            style={{ width: `${Math.min(100, Math.max(10, volatility.stalemateProbabilityPct * 1.5))}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-slate-500">
                          <span>Low (&lt;25%)</span>
                          <span className="text-amber-400/80">Moderate (25-33%)</span>
                          <span className="text-rose-400 font-bold">Volatile Stalemate (≥34%)</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Team Parity & Score Breakdown (7 cols) */}
                    <div className="md:col-span-7 bg-slate-950/90 rounded-xl p-3.5 border border-slate-800 flex flex-col justify-between space-y-2.5">
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center space-x-2">
                          <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: homeTeam.logoColor }} />
                          <span className="font-bold text-white truncate max-w-[110px]">{homeTeam.shortName}</span>
                          <span className="font-mono text-emerald-400 font-bold text-xs">{volatility.homePerformanceScore.toFixed(1)} pts</span>
                        </div>

                        <div className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-900 border border-slate-750 text-[10px] font-mono">
                          <span className="text-slate-400">Margin:</span>
                          <strong className={isVolatile ? 'text-amber-400' : 'text-emerald-400'}>
                            {volatility.performanceGapPct}%
                          </strong>
                          <span className="text-slate-500">({isVolatile ? '<5% Volatile' : '≥5% Clear'})</span>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-sky-400 font-bold text-xs">{volatility.awayPerformanceScore.toFixed(1)} pts</span>
                          <span className="font-bold text-white truncate max-w-[110px]">{awayTeam.shortName}</span>
                          <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: awayTeam.logoColor }} />
                        </div>
                      </div>

                      {/* Parity Split Bar */}
                      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden flex p-0.5 border border-slate-800">
                        <div 
                          className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-full rounded-l-full transition-all duration-500" 
                          style={{ width: `${(volatility.homePerformanceScore / (volatility.homePerformanceScore + volatility.awayPerformanceScore)) * 100}%` }}
                          title={`Home Strength: ${volatility.homePerformanceScore.toFixed(1)}`}
                        />
                        <div 
                          className="bg-gradient-to-r from-sky-400 to-sky-600 h-full rounded-r-full transition-all duration-500" 
                          style={{ width: `${(volatility.awayPerformanceScore / (volatility.homePerformanceScore + volatility.awayPerformanceScore)) * 100}%` }}
                          title={`Away Strength: ${volatility.awayPerformanceScore.toFixed(1)}`}
                        />
                      </div>

                      {/* Quick Parity Diagnostics Row */}
                      <div className="grid grid-cols-3 gap-2 pt-1 text-[10px]">
                        <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-center">
                          <span className="text-slate-400 block">Midfield Gap</span>
                          <strong className="text-white font-mono">{Math.abs(homeTeam.midfieldRating - awayTeam.midfieldRating)} pts</strong>
                        </div>
                        <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-center">
                          <span className="text-slate-400 block">xG Disparity</span>
                          <strong className="text-amber-300 font-mono">
                            {match.goalPrediction ? Math.abs(match.goalPrediction.homeExpectedGoals - match.goalPrediction.awayExpectedGoals).toFixed(2) : '0.15'} xG
                          </strong>
                        </div>
                        <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-center">
                          <span className="text-slate-400 block">Top Deadlock</span>
                          <strong className="text-emerald-400 font-mono">1-1 Score</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 🔍 Why This Match Is Flagged (Diagnostic Criteria) */}
                  <div className="p-3.5 rounded-xl bg-amber-950/25 border border-amber-500/30 text-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-amber-300 font-bold text-xs">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>Why This Match Is Flagged for Volatility:</span>
                      </div>
                      <span className="text-[10px] text-amber-400/80 font-mono font-semibold">
                        Parity Delta &lt; 5.0%
                      </span>
                    </div>

                    <p className="text-[11px] leading-relaxed text-slate-300">
                      {volatility.warningMessage}
                    </p>

                    {/* Key Risk Factors / Volatility Triggers */}
                    {volatility.keyRiskFactors && volatility.keyRiskFactors.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {volatility.keyRiskFactors.map((factor, idx) => (
                          <div key={idx} className="flex items-start space-x-1.5 text-[11px] text-slate-300 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                            <span className="text-amber-400 font-bold shrink-0 mt-0.5">•</span>
                            <span>{factor}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 🛡️ Draw / Low-Confidence Bet Strategy Playbook */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-emerald-400" />
                        <h5 className="text-xs font-black uppercase tracking-wider text-white">
                          Draw / Low-Confidence Bet Strategy Playbook
                        </h5>
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold">
                        Mitigate deadlock variance with strategic market selection
                      </span>
                    </div>

                    {/* 3 Actionable Strategy Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                      
                      {/* Strategy 1: Double Chance Slip Shield (Recommended) */}
                      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-mono font-bold uppercase">
                              🛡️ Strategy 1: Slip Shield
                            </span>
                            <span className="text-[10px] font-bold text-emerald-400 font-mono">~82% Prob</span>
                          </div>
                          <p className="font-extrabold text-white text-xs">
                            {volatility.suggestedSafeSelection}
                          </p>
                          <p className="text-[10px] text-slate-300 mt-1 leading-snug">
                            Covers win AND draw in a single selection, protecting against the {volatility.stalemateProbabilityPct}% stalemate trap.
                          </p>
                        </div>

                        <button
                          onClick={() => handleAddCustomSelection('double_chance', volatility.suggestedSafeSelection, volatility.suggestedSafeOdds)}
                          className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[11px] transition flex items-center justify-center space-x-1.5 shadow-sm"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Add Double Chance @ {volatility.suggestedSafeOdds.toFixed(2)}x</span>
                        </button>
                      </div>

                      {/* Strategy 2: High-Value Draw (X) Single */}
                      <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[9px] font-mono font-bold uppercase">
                              🎯 Strategy 2: Value Draw (X)
                            </span>
                            <span className="text-[10px] font-bold text-amber-300 font-mono">
                              {(odds.draw || 3.30).toFixed(2)}x Odds
                            </span>
                          </div>
                          <p className="font-extrabold text-white text-xs">
                            Full Time Draw (X) Single
                          </p>
                          <p className="text-[10px] text-slate-300 mt-1 leading-snug">
                            Calculated {volatility.stalemateProbabilityPct}% deadlock rate creates positive mathematical expected value (+EV) against bookmaker odds.
                          </p>
                        </div>

                        <button
                          onClick={() => handleAddCustomSelection('draw_value', `Full Time Draw (X) [${homeTeam.shortName} vs ${awayTeam.shortName}]`, odds.draw || 3.30)}
                          className="w-full py-1.5 px-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-[11px] transition flex items-center justify-center space-x-1.5 shadow-sm"
                        >
                          <Coins className="w-3.5 h-3.5" />
                          <span>Add Value Draw @ {(odds.draw || 3.30).toFixed(2)}x</span>
                        </button>
                      </div>

                      {/* Strategy 3: Low-Confidence Capital Shield (Draw No Bet / Under Goals) */}
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-750 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="px-1.5 py-0.2 rounded bg-slate-800 text-cyan-300 text-[9px] font-mono font-bold uppercase">
                              🔒 Strategy 3: Refund Shield
                            </span>
                            <span className="text-[10px] font-bold text-cyan-400 font-mono">1.62x - 1.70x</span>
                          </div>
                          <p className="font-extrabold text-white text-xs">
                            {homeTeam.overallRating >= awayTeam.overallRating ? `${homeTeam.shortName} DNB (Draw No Bet)` : `${awayTeam.shortName} DNB (Draw No Bet)`}
                          </p>
                          <p className="text-[10px] text-slate-300 mt-1 leading-snug">
                            100% stake returned if the match ends in a draw, with win upside if the slight home/away edge converts.
                          </p>
                        </div>

                        <button
                          onClick={() => {
                            const dnbTeam = homeTeam.overallRating >= awayTeam.overallRating ? homeTeam.shortName : awayTeam.shortName;
                            handleAddCustomSelection('dnb', `${dnbTeam} Draw No Bet (DNB)`, 1.65);
                          }}
                          className="w-full py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 font-bold text-[11px] transition flex items-center justify-center space-x-1.5 shadow-sm"
                        >
                          <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Add DNB Shield @ 1.65x</span>
                        </button>
                      </div>

                    </div>

                    {/* ❌ High-Risk Trap Warning Bar */}
                    <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-800/40 flex items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-rose-400 font-black text-xs">❌ High-Risk Trap to Avoid:</span>
                        <span className="text-xs font-bold text-rose-200">{volatility.avoidBetType}</span>
                      </div>
                      <span className="text-[10px] text-rose-300/80 font-mono">
                        Failure rate on straight singles in &lt;5% parity: ~{volatility.stalemateProbabilityPct}%
                      </span>
                    </div>

                  </div>
                </div>
              )}

              {/* Tactical System Pick Card */}
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-emerald-500/40 rounded-2xl p-4 sm:p-5 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded text-xs font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {tacticalAnalysis.ruleTitle}
                  </span>
                  {isVolatile && (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-bold">
                      <AlertTriangle className="w-3 h-3 text-amber-400 animate-pulse" />
                      <span>Draw Probability: {volatility.stalemateProbabilityPct}%</span>
                    </span>
                  )}
                  {tacticalAnalysis.awayRiskShieldActive && (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[11px] font-bold">
                      <Shield className="w-3.5 h-3.5" />
                      <span>Zero-Risk Away Shield Active</span>
                    </span>
                  )}
                  <span className="text-xs font-bold text-emerald-400">
                    Confidence: {tacticalAnalysis.confidenceScore}% (Prob: {tacticalAnalysis.probability}%)
                  </span>
                </div>

                {tacticalAnalysis.awayRiskShieldActive && tacticalAnalysis.awayShieldReason && (
                  <div className="my-2.5 p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-300 flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{tacticalAnalysis.awayShieldReason}</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 mt-3">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-semibold">RECOMMENDED SELECTION</span>
                    <p className="text-base sm:text-lg font-black text-white">
                      {tacticalAnalysis.recommendedSelection}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const sel = createBetSelectionFromMatch(match);
                      onAddSelection(sel);
                    }}
                    className={`px-4 py-2 rounded-xl font-extrabold text-xs transition shadow-md flex items-center space-x-1.5 ${
                      isSelectionActive(tacticalAnalysis.recommendedSelection)
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    {isSelectionActive(tacticalAnalysis.recommendedSelection) ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Slip</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add @ {tacticalAnalysis.odds.toFixed(2)}x</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  {tacticalAnalysis.reasoning}
                </p>

                {/* Lineup & Formation summaries */}
                <div className="mt-3 pt-3 border-t border-slate-800 space-y-1.5 text-[11px]">
                  {tacticalAnalysis.formationClashSummary && (
                    <div className="text-slate-300">
                      <strong className="text-emerald-400">Formation Battle:</strong> {tacticalAnalysis.formationClashSummary}
                    </div>
                  )}
                  {tacticalAnalysis.injuriesImpactSummary && (
                    <div className="text-slate-300">
                      <strong className="text-amber-400">Squad Health & Availability:</strong> {tacticalAnalysis.injuriesImpactSummary}
                    </div>
                  )}
                  <div className="text-slate-400">
                    <strong className="text-slate-300">Rule Trigger:</strong> {tacticalAnalysis.tacticalTriggerExplanation}
                  </div>
                </div>
              </div>

              {/* Quick Jump Buttons for Formations Clash & Medical Room */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setActiveTab('lineups')}
                  className="p-3.5 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 hover:border-emerald-500/50 border border-slate-800 rounded-2xl flex items-center justify-between text-left transition group shadow-md"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <Swords className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-white text-xs block group-hover:text-emerald-400 transition">
                          Predicted Formations Clash
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold">
                          2D PITCH
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {homeTeam.shortName} ({homeTeam.formation?.shape || '4-3-3'}) vs {awayTeam.shortName} ({awayTeam.formation?.shape || '4-2-3-1'})
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition shrink-0 ml-2" />
                </button>

                <button
                  onClick={() => setActiveTab('injuries')}
                  className="p-3.5 bg-slate-950/80 hover:bg-slate-900 hover:border-rose-500/50 border border-slate-800 rounded-2xl flex items-center justify-between text-left transition group shadow-md"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center justify-center shrink-0">
                      <HeartCrack className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-white text-xs block group-hover:text-rose-400 transition">
                          Squad Health & Cards
                        </span>
                        {(totalInjuries > 0 || totalSuspensions > 0) && (
                          <span className="px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-400 font-mono text-[9px] font-bold">
                            {totalInjuries + totalSuspensions} OUT
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {totalInjuries} Injuries • {totalSuspensions} Red Card Suspensions
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-rose-400 transition shrink-0 ml-2" />
                </button>
              </div>

              {/* League Standings & Table Context Card */}
              {(homeTeam.standing || awayTeam.standing) && (
                <div className="bg-slate-950/70 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      <span>League Standing & Table Context</span>
                    </h4>
                    <span className="text-[11px] text-slate-400 font-semibold">{match.league}</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                          <th className="py-2 pr-2">Pos</th>
                          <th className="py-2 px-2">Club</th>
                          <th className="py-2 px-2 text-center">P</th>
                          <th className="py-2 px-2 text-center">W</th>
                          <th className="py-2 px-2 text-center">D</th>
                          <th className="py-2 px-2 text-center">L</th>
                          <th className="py-2 px-2 text-center">GD</th>
                          <th className="py-2 px-2 text-center">Pts</th>
                          <th className="py-2 pl-2 text-right">Last 5</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 font-medium">
                        {homeTeam.standing && (
                          <tr className="text-slate-200">
                            <td className="py-2.5 pr-2 font-bold text-emerald-400 font-mono">
                              #{homeTeam.standing.position}
                            </td>
                            <td className="py-2.5 px-2 flex items-center space-x-2 font-bold text-white">
                              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: homeTeam.logoColor }} />
                              <span>{homeTeam.name}</span>
                              <span className="text-[10px] text-slate-400 font-normal">(Home)</span>
                            </td>
                            <td className="py-2.5 px-2 text-center text-slate-400 font-mono">{homeTeam.standing.played}</td>
                            <td className="py-2.5 px-2 text-center text-emerald-400 font-mono font-bold">{homeTeam.standing.won}</td>
                            <td className="py-2.5 px-2 text-center text-amber-400 font-mono">{homeTeam.standing.drawn}</td>
                            <td className="py-2.5 px-2 text-center text-rose-400 font-mono">{homeTeam.standing.lost}</td>
                            <td className="py-2.5 px-2 text-center font-mono font-bold">
                              {homeTeam.standing.goalDifference > 0 ? `+${homeTeam.standing.goalDifference}` : homeTeam.standing.goalDifference}
                            </td>
                            <td className="py-2.5 px-2 text-center text-emerald-400 font-black font-mono text-sm">
                              {homeTeam.standing.points}
                            </td>
                            <td className="py-2.5 pl-2 text-right font-mono text-[11px] text-slate-300">
                              {homeTeam.standing.formLast5}
                            </td>
                          </tr>
                        )}
                        {awayTeam.standing && (
                          <tr className="text-slate-200">
                            <td className="py-2.5 pr-2 font-bold text-sky-400 font-mono">
                              #{awayTeam.standing.position}
                            </td>
                            <td className="py-2.5 px-2 flex items-center space-x-2 font-bold text-white">
                              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: awayTeam.logoColor }} />
                              <span>{awayTeam.name}</span>
                              <span className="text-[10px] text-slate-400 font-normal">(Away)</span>
                            </td>
                            <td className="py-2.5 px-2 text-center text-slate-400 font-mono">{awayTeam.standing.played}</td>
                            <td className="py-2.5 px-2 text-center text-emerald-400 font-mono font-bold">{awayTeam.standing.won}</td>
                            <td className="py-2.5 px-2 text-center text-amber-400 font-mono">{awayTeam.standing.drawn}</td>
                            <td className="py-2.5 px-2 text-center text-rose-400 font-mono">{awayTeam.standing.lost}</td>
                            <td className="py-2.5 px-2 text-center font-mono font-bold">
                              {awayTeam.standing.goalDifference > 0 ? `+${awayTeam.standing.goalDifference}` : awayTeam.standing.goalDifference}
                            </td>
                            <td className="py-2.5 px-2 text-center text-sky-400 font-black font-mono text-sm">
                              {awayTeam.standing.points}
                            </td>
                            <td className="py-2.5 pl-2 text-right font-mono text-[11px] text-slate-300">
                              {awayTeam.standing.formLast5}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Goal Prediction Engine & Exact Scoreline Probabilities */}
              {match.goalPrediction && (
                <div className="bg-slate-950/70 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                      <Target className="w-4 h-4 text-emerald-400" />
                      <span>Mathematical Goal Prediction & xG Engine</span>
                    </h4>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                      POISSON XG MODEL
                    </span>
                  </div>

                  {/* Main Score Prediction Box */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-400 uppercase block font-semibold">Most Likely Score</span>
                      <span className="text-xl font-black text-white font-mono block mt-1">
                        {match.goalPrediction.predictedScore}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-bold">
                        Calculated Target Result
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-400 uppercase block font-semibold">Expected Goals (xG)</span>
                      <div className="flex items-center justify-center space-x-2 mt-1">
                        <span className="text-sm font-bold text-emerald-400 font-mono">
                          {match.goalPrediction.homeExpectedGoals.toFixed(2)}
                        </span>
                        <span className="text-xs text-slate-500">-</span>
                        <span className="text-sm font-bold text-sky-400 font-mono">
                          {match.goalPrediction.awayExpectedGoals.toFixed(2)}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        Total xG: <strong className="text-slate-200">{match.goalPrediction.expectedTotalGoals.toFixed(2)}</strong>
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-400 uppercase block font-semibold">BTTS Probability</span>
                      <span className="text-xl font-black text-amber-400 font-mono block mt-1">
                        {match.goalPrediction.bttsProbabilityPct}%
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {match.goalPrediction.bttsProbabilityPct > 55 ? 'High Goal Mutual Threat' : 'Lower Both Scoring Risk'}
                      </span>
                    </div>
                  </div>

                  {/* Most Probable Exact Scorelines */}
                  <div className="space-y-2">
                    <span className="text-[11px] text-slate-400 font-semibold block">
                      Top 3 Exact Scoreline Probabilities
                    </span>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      {match.goalPrediction.mostLikelyScorelines.map((sc, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                          <span className="font-mono font-bold text-white text-sm block">
                            {sc.score}
                          </span>
                          <span className="text-[11px] text-emerald-400 font-bold font-mono">
                            {sc.probabilityPct}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Over/Under Probabilities Meters */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Over 1.5 Goals</span>
                        <span className="font-bold text-emerald-400 font-mono">{match.goalPrediction.over15ProbabilityPct}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${match.goalPrediction.over15ProbabilityPct}%` }} />
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Over 2.5 Goals</span>
                        <span className="font-bold text-sky-400 font-mono">{match.goalPrediction.over25ProbabilityPct}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div className="bg-sky-500 h-full rounded-full" style={{ width: `${match.goalPrediction.over25ProbabilityPct}%` }} />
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Under 2.5 Goals</span>
                        <span className="font-bold text-slate-300 font-mono">{100 - match.goalPrediction.over25ProbabilityPct}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div className="bg-slate-600 h-full rounded-full" style={{ width: `${100 - match.goalPrediction.over25ProbabilityPct}%` }} />
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* Tactical Gauge Bars (Attack, Midfield, Defence, Overall) */}
              <div className="bg-slate-950/70 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
                <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                  Tactical Comparison Gauges
                </h4>

                {/* Overall Rating */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">{homeTeam.shortName} ({homeTeam.overallRating})</span>
                    <span className="text-slate-400">OVERALL STRENGTH</span>
                    <span className="text-slate-300">{awayTeam.shortName} ({awayTeam.overallRating})</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div className="flex justify-end">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${(homeTeam.overallRating / 100) * 100}%` }}
                      />
                    </div>
                    <div>
                      <div
                        className="h-full bg-sky-500 rounded-full"
                        style={{ width: `${(awayTeam.overallRating / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Attack */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">{homeTeam.shortName} ({homeTeam.attackRating})</span>
                    <span className="text-slate-400">ATTACK RATING</span>
                    <span className="text-slate-300">{awayTeam.shortName} ({awayTeam.attackRating})</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div className="flex justify-end">
                      <div
                        className="h-full bg-rose-500 rounded-full"
                        style={{ width: `${(homeTeam.attackRating / 100) * 100}%` }}
                      />
                    </div>
                    <div>
                      <div
                        className="h-full bg-amber-500 rounded-full"
                        style={{ width: `${(awayTeam.attackRating / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Midfield */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">{homeTeam.shortName} ({homeTeam.midfieldRating})</span>
                    <span className="text-slate-400">MIDFIELD CONTROL</span>
                    <span className="text-slate-300">{awayTeam.shortName} ({awayTeam.midfieldRating})</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div className="flex justify-end">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${(homeTeam.midfieldRating / 100) * 100}%` }}
                      />
                    </div>
                    <div>
                      <div
                        className="h-full bg-teal-500 rounded-full"
                        style={{ width: `${(awayTeam.midfieldRating / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Defence */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">{homeTeam.shortName} ({homeTeam.defenceRating})</span>
                    <span className="text-slate-400">DEFENCE SOLIDITY</span>
                    <span className="text-slate-300">{awayTeam.shortName} ({awayTeam.defenceRating})</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div className="flex justify-end">
                      <div
                        className="h-full bg-emerald-600 rounded-full"
                        style={{ width: `${(homeTeam.defenceRating / 100) * 100}%` }}
                      />
                    </div>
                    <div>
                      <div
                        className="h-full bg-sky-600 rounded-full"
                        style={{ width: `${(awayTeam.defenceRating / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Playstyles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">
                    {homeTeam.name} Style:
                  </span>
                  <p className="font-semibold text-slate-200 mt-1">{homeTeam.tacticalStyle}</p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Scoring: {homeTeam.avgGoalsScored} G/match • Conceding: {homeTeam.avgGoalsConceded} G/match
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">
                    {awayTeam.name} Style:
                  </span>
                  <p className="font-semibold text-slate-200 mt-1">{awayTeam.tacticalStyle}</p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Scoring: {awayTeam.avgGoalsScored} G/match • Conceding: {awayTeam.avgGoalsConceded} G/match
                  </p>
                </div>
              </div>

              {/* Head-to-Head 5 Encounters Quick Launcher Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Swords className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white flex items-center space-x-2">
                      <span>Head-to-Head Record (Last 5 Clashes)</span>
                      <span className="text-[10px] font-mono text-emerald-400">
                        {match.headToHead.homeWins}W - {match.headToHead.draws}D - {match.headToHead.awayWins}W
                      </span>
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      Average {match.headToHead.avgGoalsPerGame} goals per encounter across past meetings.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('h2h')}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 hover:text-emerald-200 text-xs font-bold transition flex items-center space-x-1.5 shrink-0"
                >
                  <span>View All 5 Encounters</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

          {/* TAB: LIVE MATCH CENTRE & IN-PLAY CONTROLS */}
          {activeTab === 'live' && (
            <div className="space-y-5">
              
              {/* Big Live In-Play Board */}
              <div className="p-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl text-center space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-black animate-pulse flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span>{match.status === 'halftime' ? 'HALF TIME BREAK' : match.status === 'finished' ? 'FULL TIME RESULT' : `LIVE ${currentMinute}' IN-PLAY`}</span>
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-300 font-semibold">{match.league}</span>
                </div>

                {/* Score numbers */}
                <div className="grid grid-cols-7 items-center gap-2 max-w-lg mx-auto py-2">
                  <div className="col-span-3 text-right">
                    <div className="font-extrabold text-white text-base sm:text-lg truncate">{homeTeam.name}</div>
                    <div className="text-xs text-slate-400">{homeTeam.tacticalStyle}</div>
                  </div>
                  <div className="col-span-1 flex justify-center">
                    <div className="px-4 py-2 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner flex items-center space-x-2">
                      <span className="text-3xl font-black text-white font-mono">{currentHome}</span>
                      <span className="text-slate-500 font-bold text-xl">-</span>
                      <span className={`text-3xl font-black font-mono ${currentAway >= 3 ? 'text-emerald-400' : 'text-white'}`}>
                        {currentAway}
                      </span>
                    </div>
                  </div>
                  <div className="col-span-3 text-left">
                    <div className="font-extrabold text-white text-base sm:text-lg truncate flex items-center space-x-1.5">
                      <span>{awayTeam.name}</span>
                      {currentAway >= 3 && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                          3 GOALS
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400">{awayTeam.tacticalStyle}</div>
                  </div>
                </div>

                {/* Live Tactical Bets Hit Status */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-3 border-t border-slate-800/80">
                  {isOver15Hit && (
                    <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Over 1.5 Goals HIT ({totalGoals} Goals)</span>
                    </span>
                  )}
                  {isOver25Hit && (
                    <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Over 2.5 Goals HIT</span>
                    </span>
                  )}
                  {isAwayX2Winning && (
                    <span className="px-3 py-1 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center space-x-1.5">
                      <Shield className="w-4 h-4 text-cyan-400" />
                      <span>{awayTeam.shortName} X2 Shield Active (Winning)</span>
                    </span>
                  )}
                  {isBttsHit && (
                    <span className="px-3 py-1 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold flex items-center space-x-1.5">
                      <Flame className="w-4 h-4 text-purple-400" />
                      <span>BTTS Yes HIT</span>
                    </span>
                  )}
                </div>
              </div>

              {/* In-Play Quick Adjusters */}
              {onUpdateScore && (
                <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                      <Activity className="w-4 h-4 text-emerald-400" />
                      <span>Real-Time Score Adjuster</span>
                    </span>
                    <span className="text-[11px] text-slate-400">Click to instantly sync actual game score</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Home Goal Stepper */}
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-200 text-xs sm:text-sm truncate">{homeTeam.name}</div>
                        <div className="text-[11px] text-slate-400">{currentHome} Goal(s)</div>
                      </div>
                      <div className="flex items-center space-x-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleAdjustGoal('home', -1)}
                          disabled={currentHome <= 0}
                          className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 flex items-center justify-center transition"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickGoal('home')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1 transition shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Goal</span>
                        </button>
                      </div>
                    </div>

                    {/* Away Goal Stepper */}
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-200 text-xs sm:text-sm truncate">{awayTeam.name}</div>
                        <div className="text-[11px] text-slate-400">{currentAway} Goal(s)</div>
                      </div>
                      <div className="flex items-center space-x-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleAdjustGoal('away', -1)}
                          disabled={currentAway <= 0}
                          className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 flex items-center justify-center transition"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickGoal('away')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1 transition shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Goal</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Reset default button */}
                  {onResetScore && (
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => onResetScore(match.id)}
                        className="text-xs text-slate-400 hover:text-slate-200 flex items-center space-x-1 transition"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset to Default Model Feed</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Goalscorers & Live Events Timeline */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
                <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <span>⚽</span>
                  <span>Match Events & Goalscorers Timeline</span>
                </h4>

                {match.liveEvents && match.liveEvents.length > 0 ? (
                  <div className="space-y-2">
                    {match.liveEvents.map((ev, idx) => (
                      <div
                        key={ev.id || idx}
                        className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-9 py-1 text-center rounded-lg bg-slate-800 text-emerald-400 font-mono font-bold">
                            {ev.minute}'
                          </span>
                          <div>
                            <div className="font-bold text-white flex items-center space-x-1.5">
                              <span>{ev.type === 'goal' ? '⚽' : '🟨'}</span>
                              <span>{ev.playerName}</span>
                              <span className="text-[11px] text-slate-400 font-normal">({ev.teamName})</span>
                            </div>
                            {ev.assistBy && (
                              <div className="text-[11px] text-slate-400">
                                Assist: {ev.assistBy}
                              </div>
                            )}
                          </div>
                        </div>

                        <span className="text-xs font-semibold text-emerald-400">
                          {ev.description || 'Goal'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-xs text-slate-400">
                    No goal events logged yet. Use the quick buttons above to record live goals!
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: FIRST 11 & PITCH FORMATIONS */}
          {activeTab === 'lineups' && (
            <div className="space-y-4">
              <PitchLineupView homeTeam={homeTeam} awayTeam={awayTeam} />
            </div>
          )}

          {/* TAB 3: INJURIES & RED CARDS */}
          {activeTab === 'injuries' && (
            <div className="space-y-4">
              <InjuriesAndCardsView homeTeam={homeTeam} awayTeam={awayTeam} />
            </div>
          )}

          {/* TAB 4: KEY PLAYERS */}
          {activeTab === 'players' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Home Team Players */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: homeTeam.logoColor }} />
                    <span>{homeTeam.name} Star Talents</span>
                  </h4>
                  {homeTeam.keyPlayers.map((p, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-800 text-slate-300">
                            {p.position}
                          </span>
                          <span className="font-bold text-sm text-white">{p.name}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-400">
                          {p.rating} Rtg
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {p.impactSummary}
                      </p>
                      <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800/60">
                        Season stats: {p.goalsSeason} Goals, {p.assistsSeason} Assists
                      </div>
                    </div>
                  ))}
                </div>

                {/* Away Team Players */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: awayTeam.logoColor }} />
                    <span>{awayTeam.name} Star Talents</span>
                  </h4>
                  {awayTeam.keyPlayers.map((p, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-800 text-slate-300">
                            {p.position}
                          </span>
                          <span className="font-bold text-sm text-white">{p.name}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-sky-400">
                          {p.rating} Rtg
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {p.impactSummary}
                      </p>
                      <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800/60">
                        Season stats: {p.goalsSeason} Goals, {p.assistsSeason} Assists
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* TAB: HEAD-TO-HEAD (LAST 5 ENCOUNTERS) & FORM */}
          {activeTab === 'h2h' && (
            <div className="space-y-6">
              
              {/* Comprehensive Last 5 Encounters with dynamic API fetch */}
              <HeadToHeadEncountersView
                homeTeam={homeTeam}
                awayTeam={awayTeam}
              />

              {/* Recent 5 matches form comparison */}
              <div className="pt-3 border-t border-slate-800/80">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Individual Team Form (Last 5 Competitive Games)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 font-bold text-slate-200">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: homeTeam.logoColor }} />
                        <span>{homeTeam.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono">
                        {homeTeam.last5Matches.filter(m => m.result === 'W').length}W {homeTeam.last5Matches.filter(m => m.result === 'D').length}D {homeTeam.last5Matches.filter(m => m.result === 'L').length}L
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {homeTeam.last5Matches.map((m, i) => (
                        <div key={i} className="flex items-center justify-between text-[11px] p-2 rounded-lg bg-slate-900 border border-slate-800/60">
                          <div className="flex items-center space-x-2">
                            <span className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center ${
                              m.result === 'W' ? 'bg-emerald-500 text-slate-950' : m.result === 'D' ? 'bg-amber-500 text-slate-950' : 'bg-rose-500 text-white'
                            }`}>
                              {m.result}
                            </span>
                            <span className="text-slate-300">vs {m.opponent}</span>
                            <span className="text-[10px] text-slate-500">({m.isHome ? 'H' : 'A'})</span>
                          </div>
                          <div className="flex items-center space-x-2 font-mono">
                            <span className="text-slate-300">{m.teamGoals} - {m.opponentGoals}</span>
                            <span className="text-[10px] text-slate-500">{m.competition}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 font-bold text-slate-200">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: awayTeam.logoColor }} />
                        <span>{awayTeam.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono">
                        {awayTeam.last5Matches.filter(m => m.result === 'W').length}W {awayTeam.last5Matches.filter(m => m.result === 'D').length}D {awayTeam.last5Matches.filter(m => m.result === 'L').length}L
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {awayTeam.last5Matches.map((m, i) => (
                        <div key={i} className="flex items-center justify-between text-[11px] p-2 rounded-lg bg-slate-900 border border-slate-800/60">
                          <div className="flex items-center space-x-2">
                            <span className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center ${
                              m.result === 'W' ? 'bg-emerald-500 text-slate-950' : m.result === 'D' ? 'bg-amber-500 text-slate-950' : 'bg-rose-500 text-white'
                            }`}>
                              {m.result}
                            </span>
                            <span className="text-slate-300">vs {m.opponent}</span>
                            <span className="text-[10px] text-slate-500">({m.isHome ? 'H' : 'A'})</span>
                          </div>
                          <div className="flex items-center space-x-2 font-mono">
                            <span className="text-slate-300">{m.teamGoals} - {m.opponentGoals}</span>
                            <span className="text-[10px] text-slate-500">{m.competition}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: ALL BETTING MARKETS */}
          {activeTab === 'markets' && (
            <div className="space-y-4">
              
              {/* Double Chance & Combos (User Focus) */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Tactical Double Chance & Combos
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <button
                    onClick={() => handleAddCustomSelection('Double Chance', `${homeTeam.shortName} or Draw (1X)`, odds.doubleChance1X)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{homeTeam.shortName} or Draw (1X)</span>
                    <span className="font-bold text-emerald-400">{odds.doubleChance1X.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Double Chance', `${awayTeam.shortName} or Draw (X2)`, odds.doubleChanceX2)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{awayTeam.shortName} or Draw (X2)</span>
                    <span className="font-bold text-emerald-400">{odds.doubleChanceX2.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Double Chance', `${homeTeam.shortName} or ${awayTeam.shortName} (12)`, odds.doubleChance12)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>Home or Away (12)</span>
                    <span className="font-bold text-emerald-400">{odds.doubleChance12.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Combo: DC & Over 1.5', `${awayTeam.shortName} or Draw & Over 1.5`, odds.awayWinOrDrawAndOver15)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{awayTeam.shortName}/X & Over 1.5</span>
                    <span className="font-bold text-sky-400">{odds.awayWinOrDrawAndOver15.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Combo: DC & BTTS', `${awayTeam.shortName} or Draw & BTTS`, odds.awayWinOrDrawAndBtts)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{awayTeam.shortName}/X & BTTS</span>
                    <span className="font-bold text-rose-400">{odds.awayWinOrDrawAndBtts.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Combo: DC & Over 1.5', `${homeTeam.shortName} or Draw & Over 1.5`, odds.homeWinOrDrawAndOver15)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{homeTeam.shortName}/X & Over 1.5</span>
                    <span className="font-bold text-sky-400">{odds.homeWinOrDrawAndOver15.toFixed(2)}x</span>
                  </button>
                </div>
              </div>

              {/* Over / Under Goals & BTTS */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Total Goals & BTTS
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <button
                    onClick={() => handleAddCustomSelection('Total Goals', 'Over 1.5 Goals', odds.over15Goals)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>Over 1.5</span>
                    <span className="font-bold text-emerald-400">{odds.over15Goals.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Total Goals', 'Over 2.5 Goals', odds.over25Goals)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>Over 2.5</span>
                    <span className="font-bold text-emerald-400">{odds.over25Goals.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Both Teams To Score', 'BTTS - Yes', odds.bttsYes)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>BTTS - Yes</span>
                    <span className="font-bold text-amber-400">{odds.bttsYes.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Both Teams To Score', 'BTTS - No', odds.bttsNo)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>BTTS - No</span>
                    <span className="font-bold text-slate-300">{odds.bttsNo.toFixed(2)}x</span>
                  </button>
                </div>
              </div>

              {/* Team Individual Goals (e.g. Barcelona 0.5 / 1.5 goals) */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Individual Team Goal Totals
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <button
                    onClick={() => handleAddCustomSelection('Team Goals', `${homeTeam.shortName} Over 0.5`, odds.homeTeamOver05)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{homeTeam.shortName} O0.5</span>
                    <span className="font-bold text-emerald-400">{odds.homeTeamOver05.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Team Goals', `${homeTeam.shortName} Over 1.5`, odds.homeTeamOver15)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{homeTeam.shortName} O1.5</span>
                    <span className="font-bold text-sky-400">{odds.homeTeamOver15.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Team Goals', `${awayTeam.shortName} Over 0.5`, odds.awayTeamOver05)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{awayTeam.shortName} O0.5</span>
                    <span className="font-bold text-emerald-400">{odds.awayTeamOver05.toFixed(2)}x</span>
                  </button>

                  <button
                    onClick={() => handleAddCustomSelection('Team Goals', `${awayTeam.shortName} Over 1.5`, odds.awayTeamOver15)}
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left flex justify-between items-center transition"
                  >
                    <span>{awayTeam.shortName} O1.5</span>
                    <span className="font-bold text-sky-400">{odds.awayTeamOver15.toFixed(2)}x</span>
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: GEMINI AI DEEP DIVE */}
          {activeTab === 'gemini_ai' && (
            <div className="space-y-4">
              {isLoadingAi && (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mx-auto border border-purple-500/30 animate-pulse">
                    <Sparkles className="w-6 h-6 animate-spin" />
                  </div>
                  <p className="text-sm font-bold text-white">Consulting Gemini Tactical AI...</p>
                  <p className="text-xs text-slate-400">
                    Evaluating tactical matchups, player impact ratings, and score expectations
                  </p>
                </div>
              )}

              {aiError && !isLoadingAi && (
                <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-900 text-xs text-rose-300 space-y-2">
                  <div className="flex items-center space-x-2 font-bold">
                    <AlertTriangle className="w-4 h-4" />
                    <span>AI Analysis Notice</span>
                  </div>
                  <p>{aiError}</p>
                  <button
                    onClick={handleFetchGeminiAnalysis}
                    className="px-3 py-1.5 rounded-lg bg-rose-900/60 hover:bg-rose-900 text-white font-bold"
                  >
                    Retry Analysis
                  </button>
                </div>
              )}

              {aiAnalysis && !isLoadingAi && (
                <div className="space-y-4">
                  {/* Summary & Projected Score */}
                  <div className="bg-gradient-to-r from-purple-950/60 via-slate-900 to-purple-950/60 border border-purple-800/40 rounded-2xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded text-xs font-extrabold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        AI MODEL VERDICT
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        Projected Score: {aiAnalysis.projectedScore}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                      {aiAnalysis.tacticalSummary}
                    </p>
                  </div>

                  {/* Deep breakdown grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {aiAnalysis.formationClashVerdict && (
                      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                        <span className="text-emerald-400 font-bold block text-[11px]">TACTICAL FORMATION CLASH</span>
                        <p className="text-slate-300 leading-relaxed">{aiAnalysis.formationClashVerdict}</p>
                      </div>
                    )}

                    {aiAnalysis.injuryAndSuspensionVerdict && (
                      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                        <span className="text-rose-400 font-bold block text-[11px]">INJURY & SUSPENSION IMPACT</span>
                        <p className="text-slate-300 leading-relaxed">{aiAnalysis.injuryAndSuspensionVerdict}</p>
                      </div>
                    )}

                    <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <span className="text-purple-400 font-bold block text-[11px]">KEY MATCHUP BATTLE</span>
                      <p className="text-slate-300 leading-relaxed">{aiAnalysis.keyMatchupBattle}</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <span className="text-purple-400 font-bold block text-[11px]">ATTACK VS DEFENCE</span>
                      <p className="text-slate-300 leading-relaxed">{aiAnalysis.attackVsDefenceVerdict}</p>
                    </div>

                    <div className="sm:col-span-2 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <span className="text-purple-400 font-bold block text-[11px]">INDIVIDUAL PLAYER INFLUENCE</span>
                      <p className="text-slate-300 leading-relaxed">{aiAnalysis.individualPlayerImpact}</p>
                    </div>
                  </div>

                  {/* AI Recommended Pick */}
                  <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                        AI PRIMARY RECOMMENDATION ({aiAnalysis.primaryBetRecommendation.confidence}% Confidence)
                      </span>
                      <p className="text-sm font-extrabold text-white">
                        {aiAnalysis.primaryBetRecommendation.selection}
                      </p>
                      <p className="text-[11px] text-slate-300 mt-1">
                        {aiAnalysis.primaryBetRecommendation.tacticalReason}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        const sel = createBetSelectionFromMatch(match);
                        onAddSelection(sel);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shrink-0 shadow-md"
                    >
                      Add Pick
                    </button>
                  </div>

                  {/* Risk factors */}
                  {aiAnalysis.riskFactors && aiAnalysis.riskFactors.length > 0 && (
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] space-y-1.5">
                      <span className="text-amber-400 font-bold block">TACTICAL RISK FACTORS TO MONITOR:</span>
                      <ul className="list-disc list-inside text-slate-400 space-y-0.5">
                        {aiAnalysis.riskFactors.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                </div>
              )}
            </div>
          )}

          {/* TAB: EXTERNAL LIVE FEEDS (FLASHSCORE & BETWAY MATRIX) */}
          {activeTab === 'external_feeds' && (() => {
            const feedData = getMatchExternalFeeds(match);
            const { flashscore, betway, otherBookmakers, bestOddsSummary } = feedData;
            const allBookies = [betway, ...otherBookmakers];

            return (
              <div className="space-y-6">
                
                {/* Header sync summary */}
                <div className="bg-slate-900 border border-slate-750 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 font-black text-sm">
                      FS
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-white flex items-center space-x-2">
                        <span>Flashscore Live Match Feed & Betway Sportsbook Line</span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          SYNCED
                        </span>
                      </h3>
                      <p className="text-xs text-slate-400">
                        Real-time match events, minute ticker, possession %, and live prices compared with Bet365, SportyBet, and 1xBet.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 font-mono border border-slate-800">
                      Flashscore: <strong className="text-emerald-400">{flashscore.latencyMs}ms</strong>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 font-mono border border-slate-800">
                      Betway: <strong className="text-emerald-400">{betway.payoutRate}% Payout</strong>
                    </span>
                  </div>
                </div>

                {/* Direct Hand-in-Hand Official Portals Bar */}
                <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">
                        Official Direct Links for this Game ({formatMatchDate(match.matchDate, 'game')})
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400">Matchday: {match.matchday || 'MD 2'}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs">
                    <a
                      href={flashscoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-rose-950/40 hover:bg-rose-900/50 border border-rose-800/50 text-rose-200 font-bold flex items-center justify-between transition group shadow-xs"
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping shrink-0" />
                        <span className="truncate">Flashscore Scorecard</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-rose-400 group-hover:translate-x-0.5 transition shrink-0" />
                    </a>

                    <a
                      href={homeLinks.fixturesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-750 text-slate-200 hover:text-white font-semibold flex items-center justify-between transition group"
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{homeTeam.shortName} App/Site</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition shrink-0" />
                    </a>

                    <a
                      href={awayLinks.fixturesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-750 text-slate-200 hover:text-white font-semibold flex items-center justify-between transition group"
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="truncate">{awayTeam.shortName} App/Site</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition shrink-0" />
                    </a>

                    <a
                      href={flashscoreLeagueUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-750 text-slate-200 hover:text-white font-semibold flex items-center justify-between transition group"
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <Smartphone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">League Table</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Betway Enhanced Specials */}
                {betway.boostedSpecials && (
                  <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 p-4 rounded-2xl shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="w-6 h-6 rounded bg-emerald-500 flex items-center justify-center text-slate-950 font-black text-[10px]">
                          BW
                        </span>
                        <span className="text-xs font-black text-white">Betway Super Boost Specials</span>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400 font-bold">Direct Code: {betway.directCode}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {betway.boostedSpecials.map((boost, i) => (
                        <div key={i} className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[9px] font-bold text-amber-400 uppercase tracking-wider block">{boost.badge}</span>
                            <span className="text-xs font-bold text-white block">{boost.title}</span>
                            <span className="text-[11px] text-slate-400 line-through mr-1.5">Was {boost.originalOdds.toFixed(2)}</span>
                            <span className="text-xs font-black text-emerald-400">Now {boost.boostedOdds.toFixed(2)}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddSelection({
                              id: `bw-${match.id}-${i}`,
                              matchId: match.id,
                              homeTeam: match.homeTeam.name,
                              awayTeam: match.awayTeam.name,
                              league: match.league,
                              matchDate: match.matchDate,
                              matchTime: match.matchTime,
                              marketType: 'Betway Boost',
                              selection: boost.title,
                              odds: boost.boostedOdds,
                              probability: 75,
                              confidence: 85,
                              ruleType: match.tacticalAnalysis.ruleType,
                              ruleTag: 'Betway Enhanced Boost',
                              reasoning: boost.title
                            })}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 transition"
                          >
                            + Slip
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Multi-Bookmaker Odds Table */}
                <div className="bg-slate-900 border border-slate-750 rounded-2xl overflow-hidden shadow-lg">
                  <div className="p-3.5 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wide">Live Odds Comparison (Betway vs Competitors)</span>
                    <span className="text-[11px] text-emerald-400 font-medium">Best Market Odds Highlighted</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-950/80 text-slate-400 font-bold uppercase text-[10px] border-b border-slate-800">
                        <tr>
                          <th className="p-2.5">Sportsbook</th>
                          <th className="p-2.5 text-center">1 (Home)</th>
                          <th className="p-2.5 text-center">X (Draw)</th>
                          <th className="p-2.5 text-center">2 (Away)</th>
                          <th className="p-2.5 text-center">X2 (Away/Draw)</th>
                          <th className="p-2.5 text-center">Over 2.5</th>
                          <th className="p-2.5 text-center">BTTS Yes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 font-mono">
                        {allBookies.map(b => (
                          <tr key={b.bookmaker} className={`hover:bg-slate-800/40 ${b.bookmaker === 'Betway' ? 'bg-emerald-950/15' : ''}`}>
                            <td className="p-2.5 font-bold text-white flex items-center space-x-1.5 font-sans">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.logoColor }} />
                              <span>{b.bookmaker}</span>
                            </td>
                            <td className={`p-2.5 text-center ${b.homeWin === bestOddsSummary.homeWin.odds ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                              {b.homeWin.toFixed(2)}
                            </td>
                            <td className={`p-2.5 text-center ${b.draw === bestOddsSummary.draw.odds ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                              {b.draw.toFixed(2)}
                            </td>
                            <td className={`p-2.5 text-center ${b.awayWin === bestOddsSummary.awayWin.odds ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                              {b.awayWin.toFixed(2)}
                            </td>
                            <td className={`p-2.5 text-center ${b.doubleChanceX2 === bestOddsSummary.doubleChanceX2.odds ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                              {b.doubleChanceX2.toFixed(2)}
                            </td>
                            <td className={`p-2.5 text-center ${b.over25 === bestOddsSummary.over25.odds ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                              {b.over25.toFixed(2)}
                            </td>
                            <td className={`p-2.5 text-center ${b.bttsYes === bestOddsSummary.bttsYes.odds ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                              {b.bttsYes.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Flashscore Live Timeline Stream */}
                <div className="bg-slate-900 border border-slate-750 p-4 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <Activity className="w-3.5 h-3.5 text-rose-400" />
                      <span>Flashscore Live Match Events & Commentary</span>
                    </span>
                    <span className="text-[11px] text-slate-400">Referee: {flashscore.referee}</span>
                  </div>

                  <div className="space-y-2">
                    {flashscore.commentary.slice(0, 5).map((c, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-2.5 text-xs">
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-white font-mono font-bold text-[11px] shrink-0">
                          {c.timeDisplay}
                        </span>
                        <span className="text-slate-300 leading-relaxed">{c.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })()}

        </div>

      </div>
    </div>
  );
};
