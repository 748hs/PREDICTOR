import React from 'react';
import { Shield, Sparkles, BookOpen, BookmarkCheck, ShoppingBag, Globe, Flame, RefreshCw, Copy, TrendingUp, BarChart3 } from 'lucide-react';

interface NavbarProps {
  slipCount: number;
  onOpenSlip: () => void;
  onOpenAutoGenerator: () => void;
  onOpenStrategyGuide: () => void;
  onOpenSavedSlips: () => void;
  savedSlipsCount: number;
  currency: string;
  onCurrencyChange: (c: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  lastRefreshedText?: string;
  onOpenCopyModal?: () => void;
  onOpenAnalytics?: () => void;
  onOpenExternalFeeds?: () => void;
  onOpenFlashscoreHub?: () => void;
  onOpenUserPredictions?: () => void;
  userPredictionsCount?: number;
  onOpenCustomGamesAnalyzer?: () => void;
  customGamesCount?: number;
  onOpenSelfRecords?: () => void;
  autoUpdateInterval?: number;
  secondsUntilNextUpdate?: number;
  isAutoUpdatePaused?: boolean;
  onToggleAutoUpdatePause?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  slipCount,
  onOpenSlip,
  onOpenAutoGenerator,
  onOpenStrategyGuide,
  onOpenSavedSlips,
  savedSlipsCount,
  currency,
  onCurrencyChange,
  onRefresh,
  isRefreshing,
  lastRefreshedText,
  onOpenCopyModal,
  onOpenAnalytics,
  onOpenExternalFeeds,
  onOpenFlashscoreHub,
  onOpenUserPredictions,
  userPredictionsCount = 48,
  onOpenCustomGamesAnalyzer,
  customGamesCount = 0,
  onOpenSelfRecords,
  autoUpdateInterval = 10,
  secondsUntilNextUpdate = 10,
  isAutoUpdatePaused = false,
  onToggleAutoUpdatePause,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand & Live Soccer Indicator */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Shield className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
                  TACTIC<span className="text-emerald-400">SLIP</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                  SOCCER AI
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Tactical Bet Slip Builder & Global Match Analyzer
              </p>
            </div>
          </div>

          {/* Quick Action Navigation */}
          <div className="flex items-center space-x-2 sm:space-x-3">

            {/* Live Auto-Update Ticker Badge */}
            {onToggleAutoUpdatePause && (
              <button
                type="button"
                id="btn-navbar-auto-update"
                onClick={onToggleAutoUpdatePause}
                className={`hidden md:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition ${
                  isAutoUpdatePaused || autoUpdateInterval === 0
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
                    : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                }`}
                title={isAutoUpdatePaused ? 'Auto-update paused. Click to resume automatic live updates.' : `Auto-updating live every ${autoUpdateInterval}s. Click to pause.`}
              >
                <span className={`w-2 h-2 rounded-full ${isAutoUpdatePaused || autoUpdateInterval === 0 ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
                <span className="text-[11px] font-bold">Auto:</span>
                <span className="font-mono text-[11px]">
                  {isAutoUpdatePaused || autoUpdateInterval === 0 ? 'Paused' : `${secondsUntilNextUpdate}s`}
                </span>
              </button>
            )}

            {/* Refresh Button */}
            <button
              id="btn-navbar-refresh"
              onClick={onRefresh}
              disabled={isRefreshing}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition ${
                isRefreshing
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 cursor-not-allowed'
                  : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-white active:scale-95'
              }`}
              title="Refresh match fixtures, latest odds & tactical models"
              aria-label="Refresh Match Fixtures"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="hidden md:inline">
                {isRefreshing ? 'Syncing...' : 'Refresh'}
              </span>
              {lastRefreshedText && !isRefreshing && (
                <span className="hidden xl:inline text-[10px] text-slate-400 font-mono">
                  ({lastRefreshedText})
                </span>
              )}
            </button>

            {/* Copy Games Quick Trigger */}
            {onOpenCopyModal && (
              <button
                id="btn-navbar-copy-games"
                onClick={onOpenCopyModal}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-emerald-300 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/40 transition"
                title="Copy and export 30 daily match predictions & slips"
              >
                <Copy className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Copy Games</span>
              </button>
            )}

            {/* Success Analytics Dashboard Button */}
            {onOpenAnalytics && (
              <button
                id="btn-navbar-analytics"
                onClick={onOpenAnalytics}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-emerald-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition shadow-sm"
                title="View Strategy Hit Rates & Success Analytics"
              >
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Analytics</span>
                <span className="hidden xl:inline px-1 py-0.2 bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold rounded">
                  88%+
                </span>
              </button>
            )}

            {/* External Live Feeds: Flashscore & Betway */}
            {onOpenExternalFeeds && (
              <button
                id="btn-navbar-external-feeds"
                onClick={onOpenExternalFeeds}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-bold text-amber-300 hover:text-white bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-emerald-500/10 hover:from-amber-500/20 hover:to-emerald-500/20 border border-amber-500/30 hover:border-amber-500/50 transition shadow-sm"
                title="Live Updates from Flashscore, Betway, Bet365 & SportyBet"
              >
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span className="hidden sm:inline">Live Feeds</span>
                <span className="hidden xl:inline text-[10px] font-mono text-emerald-300">
                  (Flashscore • Betway)
                </span>
              </button>
            )}

            {/* Flashscore Live Step-by-Step Hub */}
            {onOpenFlashscoreHub && (
              <button
                id="btn-navbar-flashscore-hub"
                onClick={onOpenFlashscoreHub}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-black text-rose-300 hover:text-white bg-rose-950/40 hover:bg-rose-900/50 border border-rose-800/60 hover:border-rose-500/60 transition shadow-sm"
                title="Flashscore Step-by-Step Match Updates & Scorecards"
              >
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span className="font-extrabold">Flashscore</span>
                <span className="hidden lg:inline text-[10px] font-mono text-rose-200">
                  Steps & Live
                </span>
              </button>
            )}

            {/* 🟡 My Predictions & 🟢🔴 Matrix Hub */}
            {onOpenUserPredictions && (
              <button
                id="btn-navbar-user-predictions"
                onClick={onOpenUserPredictions}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-extrabold text-amber-300 hover:text-white bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/40 hover:border-amber-400 transition shadow-sm"
                title="View & Paste 🟡 My Predictions & 🟢/🔴 Match Matrix (48 Teams)"
              >
                <span className="text-sm">🟡</span>
                <span className="font-black">My Predictions</span>
                <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono border border-amber-500/30">
                  {userPredictionsCount}
                </span>
              </button>
            )}

            {/* 📋 My Games Analyzer Hub */}
            {onOpenCustomGamesAnalyzer && (
              <button
                id="btn-navbar-custom-games-analyzer"
                onClick={onOpenCustomGamesAnalyzer}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-black text-amber-400 hover:text-slate-950 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:from-amber-400 hover:to-yellow-300 border border-amber-500/50 hover:border-amber-300 transition shadow-md group"
                title="Open My Games Analysis Hub: List any match, paste games & get automated tactical breakdowns"
              >
                <span className="text-xs">📋</span>
                <span className="font-extrabold">Analyze My Games</span>
                {customGamesCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black group-hover:bg-slate-950 group-hover:text-amber-300">
                    {customGamesCount}
                  </span>
                )}
              </button>
            )}

            {/* 🧠 AI Self-Records & Mistake Correction Center */}
            {onOpenSelfRecords && (
              <button
                id="btn-navbar-self-records"
                onClick={onOpenSelfRecords}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-black text-cyan-300 hover:text-white bg-gradient-to-r from-cyan-950/50 to-emerald-950/50 hover:from-cyan-900/60 hover:to-emerald-900/60 border border-cyan-500/40 hover:border-cyan-400 transition shadow-sm group"
                title="AI Self-Kept Records, Mistake Auto-Corrections, Strict 5-Match Window & Anti-Virus Shield"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-extrabold">Records & AI Correction</span>
                <span className="hidden xl:inline px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono border border-cyan-500/30">
                  Strict 5 Form
                </span>
              </button>
            )}

            {/* Strategy Guide */}
            <button
              id="btn-strategy-guide"
              onClick={onOpenStrategyGuide}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition"
              title="View Tactical Rules & Strategy"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden lg:inline">Tactical Rules</span>
            </button>

            {/* Auto Slip Generator */}
            <button
              id="btn-auto-generator"
              onClick={onOpenAutoGenerator}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 shadow-md shadow-emerald-500/20 transition transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>Make A Slip</span>
            </button>

            {/* Saved Slips History */}
            <button
              id="btn-saved-slips"
              onClick={onOpenSavedSlips}
              className="relative p-2 rounded-lg text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition"
              title="Saved Slips & History"
            >
              <BookmarkCheck className="w-4 h-4 text-sky-400" />
              {savedSlipsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-sky-500 text-[10px] font-bold text-white flex items-center justify-center">
                  {savedSlipsCount}
                </span>
              )}
            </button>

            {/* Currency Selector */}
            <select
              id="select-currency"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value)}
              aria-label="Select Betting Currency"
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-2 focus:ring-1 focus:ring-emerald-500 outline-none hidden sm:block"
            >
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
              <option value="₦">NGN (₦)</option>
              <option value="KSh">KES (KSh)</option>
              <option value="R$">BRL (R$)</option>
            </select>

            {/* Active Bet Slip Button */}
            <button
              id="btn-open-slip-drawer"
              onClick={onOpenSlip}
              className="relative flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bet Slip</span>
              <span className="w-5 h-5 rounded-full bg-slate-950/80 text-emerald-400 text-xs font-extrabold flex items-center justify-center border border-emerald-400/40">
                {slipCount}
              </span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
