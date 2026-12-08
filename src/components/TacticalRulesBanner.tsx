import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Cpu, Target, Award, Zap, ShieldCheck, Flame, TrendingUp } from 'lucide-react';

interface TacticalRulesBannerProps {
  onOpenAnalytics?: () => void;
  onOpenUserPredictions?: () => void;
  onOpenSelfRecords?: () => void;
}

export const TacticalRulesBanner: React.FC<TacticalRulesBannerProps> = ({ 
  onOpenAnalytics, 
  onOpenUserPredictions,
  onOpenSelfRecords 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-emerald-900/40 rounded-2xl p-4 sm:p-5 shadow-xl shadow-slate-950/40 mb-6 text-slate-200">
      
      {/* Header bar */}
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Active Strategy: <span className="text-emerald-400">Tactical Strength & Matchup Engine</span>
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                Zero-Risk Away Shield Active
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
                Strict 5-Match Recency
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Careful away game protocols enforced • Strict 5-game rolling form (no old historical bias) • Autonomous AI self-correction & antivirus protection.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          {onOpenSelfRecords && (
            <button
              id="btn-banner-open-records"
              onClick={onOpenSelfRecords}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/70 border border-cyan-500/40 transition shadow-xs"
              title="Open AI Record Book, Mistake Corrections & Antivirus Shield"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="hidden sm:inline">Records & Self-Correction</span>
            </button>
          )}

          {onOpenUserPredictions && (
            <button
              id="btn-banner-open-predictions"
              onClick={onOpenUserPredictions}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold text-amber-300 bg-amber-950/60 hover:bg-amber-900/70 border border-amber-500/40 transition shadow-xs"
              title="Open 48-match custom prediction matrix"
            >
              <span>🟡</span>
              <span className="hidden sm:inline">My 48 Predictions</span>
            </button>
          )}

          {onOpenAnalytics && (
            <button
              id="btn-banner-open-analytics"
              onClick={onOpenAnalytics}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-emerald-300 bg-emerald-950/50 hover:bg-emerald-900/50 border border-emerald-500/30 transition shadow-xs"
              title="View hit rates and historical performance"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Success Analytics</span>
            </button>
          )}

          <button
            id="btn-toggle-rules-banner"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-emerald-400 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition"
          >
            <span>{isExpanded ? 'Hide Logic' : 'View Rules'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Tactical Criteria Cards */}
      {isExpanded && (
        <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-4 animate-fadeIn">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Rule 1 */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 relative overflow-hidden">
              <div className="flex items-center space-x-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center border border-amber-500/30">
                  1
                </span>
                <h4 className="text-xs font-bold text-slate-200">Away Strong vs Strong Host</h4>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                <strong className="text-amber-300 font-medium">E.g., Sevilla vs Barcelona:</strong> When elite away side faces a strong host, safety comes from Double Chance (X2 or 12) + Over 1.5 Goals.
              </p>
              <div className="inline-block px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-semibold">
                Pick: Double Chance (X2/12) & Over 1.5
              </div>
            </div>

            {/* Rule 2 */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 relative overflow-hidden">
              <div className="flex items-center space-x-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold flex items-center justify-center border border-rose-500/30">
                  2
                </span>
                <h4 className="text-xs font-bold text-slate-200">Away Strong vs Attacking Host</h4>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                When host has lethal offensive firepower (High Attack rating / BTTS &gt; 60%), exploit open defenses with Win/Draw & BTTS.
              </p>
              <div className="inline-block px-2 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] font-semibold">
                Pick: Away Win/Draw & BTTS - Yes
              </div>
            </div>

            {/* Rule 3 */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 relative overflow-hidden">
              <div className="flex items-center space-x-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 text-xs font-bold flex items-center justify-center border border-sky-500/30">
                  3
                </span>
                <h4 className="text-xs font-bold text-slate-200">Away Strong vs Weak Host</h4>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                When top-tier side travels to an outmatched host, capitalize on multi-goal superiority without taking 1X2 straight-win risks.
              </p>
              <div className="inline-block px-2 py-1 rounded bg-sky-500/10 border border-sky-500/20 text-sky-300 text-[10px] font-semibold">
                Pick: Away Win/Draw & Over 1.5
              </div>
            </div>

            {/* Rule 4 */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 relative overflow-hidden">
              <div className="flex items-center space-x-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center justify-center border border-emerald-500/30">
                  4
                </span>
                <h4 className="text-xs font-bold text-slate-200">Home Strong Fortress</h4>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                Heavy home favorites (e.g. Barcelona, Arsenal, Bayern at home) trigger Straight Win (1), 1X, and Team Over 0.5/1.5 goals.
              </p>
              <div className="inline-block px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                Pick: Home Win / 1X & Team Over 1.5
              </div>
            </div>
          </div>

          {/* Autonomous Record Keeping, Anti-Virus Defense & Volatility Parity Highlight Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-950/90 border border-cyan-500/30 flex items-start space-x-2.5">
              <span className="text-base">🧠</span>
              <div className="text-xs">
                <strong className="text-cyan-300 block">Record Keeping & Self-Correction</strong>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Logs all predictions, identifies mistakes, and dynamically recalculates risk penalties for upcoming matches.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/90 border border-emerald-500/30 flex items-start space-x-2.5">
              <span className="text-base">📅</span>
              <div className="text-xs">
                <strong className="text-emerald-300 block">Strict 5-Match Rolling Recency</strong>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Evaluates only current 5 previous fixtures. Exponential weights prioritize freshest game (35%) and discard stale history.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/90 border border-amber-500/30 flex items-start space-x-2.5">
              <span className="text-base">⚡</span>
              <div className="text-xs">
                <strong className="text-amber-300 block">&lt;5% Volatility & Draw Trap Engine</strong>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Flags high-risk razor-thin parity matchups (&lt;5% gap), suppresses risky straight 1X2 singles, and promotes safe Double Chance / Draw traps.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/90 border border-purple-500/30 flex items-start space-x-2.5">
              <span className="text-base">🛡️</span>
              <div className="text-xs">
                <strong className="text-purple-300 block">Antivirus & Corruption Shield</strong>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Guards storage against corruption, auto-heals corrupted JSON schemas, and neutralizes malicious injection payloads.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
