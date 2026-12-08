import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Activity, 
  TrendingUp, 
  Users, 
  Percent, 
  Sparkles, 
  CalendarDays, 
  ShieldCheck, 
  Globe, 
  Check, 
  Copy, 
  ArrowUpRight, 
  Radio, 
  RefreshCw,
  BellRing,
  Award,
  ChevronRight
} from 'lucide-react';
import { MatchFixture } from '../types';
import { 
  getFlashscoreMatchSteps, 
  getFlashscoreMatchUrl, 
  getFlashscoreLeagueUrl, 
  getFlashscoreTodayUrl, 
  getFlashscoreLiveNowUrl,
  getOfficialClubLinks
} from '../utils/officialLinks';
import { formatMatchDate } from '../data/fixturesData';

interface FlashscoreLiveHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  matches: MatchFixture[];
  initialMatchId?: string;
}

export const FlashscoreLiveHubModal: React.FC<FlashscoreLiveHubModalProps> = ({
  isOpen,
  onClose,
  matches,
  initialMatchId
}) => {
  const [selectedMatchId, setSelectedMatchId] = useState<string>(initialMatchId || (matches[0]?.id ?? ''));
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});

  if (!isOpen) return null;

  const currentMatch = matches.find(m => m.id === selectedMatchId) || matches[0];
  if (!currentMatch) return null;

  const steps = getFlashscoreMatchSteps(currentMatch);
  const homeLinks = getOfficialClubLinks(currentMatch.homeTeam);
  const awayLinks = getOfficialClubLinks(currentMatch.awayTeam);
  const flashscoreLeagueUrl = getFlashscoreLeagueUrl(currentMatch.leagueCode);

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2500);
  };

  const toggleStep = (stepNum: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepNum]: !prev[stepNum]
    }));
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div 
        className="bg-slate-900 border border-slate-750 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-900/95 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-500 flex items-center justify-center shadow-lg shadow-rose-600/30 text-white font-black text-sm">
              FS
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base sm:text-lg font-black text-white tracking-wide flex items-center space-x-2">
                  <span>Flashscore Live Match Tracker & Verification Hub</span>
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  <span>FLASHSCORE SYNC</span>
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Follow all exact steps to track live scores, H2H, confirmed starting XIs, and real-time odds on Flashscore.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Quick Open Flashscore Today Button */}
            <a
              href={getFlashscoreTodayUrl()}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center space-x-1.5 shadow-md"
            >
              <span>Flashscore.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              type="button"
              id="btn-close-flashscore-hub"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Global Quick Action Strip */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between text-xs gap-2">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="text-slate-400 font-semibold text-[11px]">Quick Portal Shortcuts:</span>
            
            <a
              href={getFlashscoreLiveNowUrl()}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-0.5 rounded-md bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-800/50 text-[11px] font-bold transition flex items-center space-x-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              <span>Flashscore Live Scores</span>
              <ArrowUpRight className="w-2.5 h-2.5 opacity-70" />
            </a>

            <a
              href={flashscoreLeagueUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-[11px] font-medium transition flex items-center space-x-1"
            >
              <span>{currentMatch.league} Fixtures</span>
              <ArrowUpRight className="w-2.5 h-2.5 opacity-60" />
            </a>

            <a
              href={homeLinks.flashscoreTeamUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-[11px] font-medium transition flex items-center space-x-1"
            >
              <span>{currentMatch.homeTeam.shortName} Page</span>
              <ArrowUpRight className="w-2.5 h-2.5 opacity-60" />
            </a>

            <a
              href={awayLinks.flashscoreTeamUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-[11px] font-medium transition flex items-center space-x-1"
            >
              <span>{currentMatch.awayTeam.shortName} Page</span>
              <ArrowUpRight className="w-2.5 h-2.5 opacity-60" />
            </a>
          </div>

          <div className="text-[11px] text-emerald-400 font-mono flex items-center space-x-1.5 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Steps Completed: {completedCount}/{steps.length}</span>
          </div>
        </div>

        {/* Selected Match Chooser */}
        <div className="p-3.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 min-w-0 flex-1">
            <span className="text-xs font-bold text-slate-300 shrink-0">Choose Match to Follow:</span>
            <select
              id="select-flashscore-hub-match"
              value={selectedMatchId}
              onChange={(e) => setSelectedMatchId(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white text-xs font-bold rounded-xl px-3 py-1.5 outline-none focus:ring-2 focus:ring-rose-500 w-full max-w-md truncate"
            >
              {matches.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.status === 'live' ? '🔴 LIVE: ' : ''}{m.homeTeam.name} vs {m.awayTeam.name} ({formatMatchDate(m.matchDate, 'pill')} • {m.matchTime})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400">Kickoff:</span>
            <span className="text-emerald-400 font-mono font-bold">{formatMatchDate(currentMatch.matchDate, 'game')} • {currentMatch.matchTime}</span>
          </div>
        </div>

        {/* Scrollable Step-by-Step Flow */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1 bg-slate-950/50">
          
          {/* Match Card Header in Flashscore Style */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-md">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-md mx-auto mb-1 border border-slate-700"
                  style={{ backgroundColor: currentMatch.homeTeam.logoColor || '#1e293b' }}
                >
                  {currentMatch.homeTeam.code}
                </div>
                <span className="text-xs font-bold text-white block max-w-[110px] truncate">{currentMatch.homeTeam.name}</span>
              </div>

              <div className="text-center px-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {currentMatch.league} • {currentMatch.matchday || 'Matchday'}
                </div>
                <div className="text-xl sm:text-2xl font-black text-white font-mono my-1">
                  {currentMatch.status === 'live' ? (
                    <span className="text-rose-400">
                      {currentMatch.liveScore?.home ?? 0} - {currentMatch.liveScore?.away ?? 0}
                    </span>
                  ) : currentMatch.status === 'finished' ? (
                    <span className="text-slate-300">
                      {currentMatch.liveScore?.home ?? 0} - {currentMatch.liveScore?.away ?? 0}
                    </span>
                  ) : (
                    <span className="text-slate-400 text-lg">VS</span>
                  )}
                </div>
                <span className="text-[11px] text-slate-400 font-medium block">
                  🏟️ {currentMatch.venue}
                </span>
              </div>

              <div className="text-center">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-md mx-auto mb-1 border border-slate-700"
                  style={{ backgroundColor: currentMatch.awayTeam.logoColor || '#1e293b' }}
                >
                  {currentMatch.awayTeam.code}
                </div>
                <span className="text-xs font-bold text-white block max-w-[110px] truncate">{currentMatch.awayTeam.name}</span>
              </div>
            </div>

            {/* Direct Open Button */}
            <a
              href={getFlashscoreMatchUrl(currentMatch, 'summary')}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black transition flex items-center space-x-2 shadow-lg shadow-rose-600/30 group"
            >
              <span>Open Match on Flashscore</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition" />
            </a>
          </div>

          {/* Flashscore Step-by-Step Action Cards */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider flex items-center space-x-2">
              <span>Follow Flashscore Step-by-Step Flow:</span>
              <span className="text-slate-500 font-normal">({steps.length} sequential verification steps)</span>
            </h3>

            {steps.map((step) => {
              const isChecked = !!completedSteps[step.stepNumber];

              return (
                <div 
                  key={step.stepNumber}
                  className={`border rounded-2xl p-4 sm:p-5 transition shadow-sm ${
                    isChecked 
                      ? 'bg-slate-900/60 border-emerald-500/40 text-slate-300' 
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-white'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start space-x-3.5 flex-1 min-w-0">
                      {/* Step Number Circle */}
                      <button
                        type="button"
                        onClick={() => toggleStep(step.stepNumber)}
                        className={`w-8 h-8 rounded-xl font-mono font-black text-xs flex items-center justify-center shrink-0 border transition ${
                          isChecked 
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm' 
                            : 'bg-rose-950/60 text-rose-300 border-rose-800/60 hover:bg-rose-900/60'
                        }`}
                        title="Click to mark step as done"
                      >
                        {isChecked ? <Check className="w-4 h-4 stroke-[3]" /> : `0${step.stepNumber}`}
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                          <span className="text-xs font-bold text-slate-100">{step.title}</span>
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-slate-800 text-rose-300 border border-slate-700">
                            {step.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Step Action Buttons */}
                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(step.url)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs transition"
                        title="Copy direct Flashscore link"
                      >
                        {copiedUrl === step.url ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>

                      <a
                        href={step.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => {
                          if (!isChecked) toggleStep(step.stepNumber);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center space-x-1.5 shadow-sm group"
                      >
                        <span>{step.action}</span>
                        <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <BellRing className="w-4 h-4 text-rose-400 shrink-0" />
            <span>Pro Tip: Add matches to Flashscore My Games (⭐) for live goal audio and red card push notifications.</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition"
          >
            Close Flashscore Hub
          </button>
        </div>
      </div>
    </div>
  );
};
