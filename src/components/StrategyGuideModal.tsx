import React from 'react';
import { X, BookOpen, CheckCircle, ShieldAlert, Cpu, Swords, Shield, Zap, Target } from 'lucide-react';

interface StrategyGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StrategyGuideModal: React.FC<StrategyGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl text-slate-200 z-10 overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white">Tactical Soccer Strategy Guide</h3>
              <p className="text-xs text-slate-400">
                Mathematical & Tactical Rules for Consistent Value Accumulators
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs text-slate-300 leading-relaxed">
          
          {/* Introduction */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
            <h4 className="font-extrabold text-sm text-emerald-400">
              Core Principles of the Tactical Rule Engine
            </h4>
            <p>
              Traditional betting fails because punters chase straight wins (1X2) on away favorites without factoring in travel fatigue, hostile home crowd variance, and opponent offensive urgency. By combining <strong>Double Chance</strong> with <strong>Over 1.5 Goals</strong> or <strong>BTTS</strong>, we achieve over 80% statistical hit rates across global leagues.
            </p>
          </div>

          {/* Rule breakdown 1 */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
              <span>Rule 1: Strong Away vs Strong Host (Sevilla vs Barcelona Scenario)</span>
            </div>
            <p>
              When a powerhouse (e.g. Barcelona, Man City, Real Madrid) is playing away at a formidable host (e.g. Sevilla, Atletico, Chelsea):
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li><strong className="text-white">Why Double Chance (X2 or 12):</strong> Eliminates the risk of a single home set-piece or controversial penalty forcing a draw.</li>
              <li><strong className="text-white">Why Over 1.5 Goals:</strong> When two high-quality teams collide, both transition rapidly, creating 2.5+ combined xG per 90 minutes.</li>
              <li><strong className="text-emerald-400 font-semibold">Recommended Pick:</strong> <span className="font-mono font-bold text-white">Double Chance (X2) & Over 1.5 Goals</span></li>
            </ul>
          </div>

          {/* Rule breakdown 2 */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
              <span>Rule 2: Strong Away vs Attacking Host</span>
            </div>
            <p>
              If the host team possesses an attack rating &ge; 80 or BTTS rate &gt; 58%:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li>The home team has high confidence to score in front of their home supporters.</li>
              <li>The away powerhouse has elite attacking players (e.g. Yamal, Mbappé, Haaland) to break through on the counter.</li>
              <li><strong className="text-emerald-400 font-semibold">Recommended Pick:</strong> <span className="font-mono font-bold text-white">Away Win/Draw & BTTS (X2 & Yes)</span></li>
            </ul>
          </div>

          {/* Rule breakdown 3 */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-sky-400 font-bold text-sm">
              <span>Rule 3: Strong Away vs Outmatched / Weak Host</span>
            </div>
            <p>
              When the host is lower-tier (Overall &le; 76, Defence &le; 75):
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li>Gulf in quality produces persistent waves of attacking pressure.</li>
              <li><strong className="text-emerald-400 font-semibold">Recommended Pick:</strong> <span className="font-mono font-bold text-white">Away Win/Draw & Over 1.5</span> or <span className="font-mono font-bold text-white">Away Team Over 1.5 Goals</span></li>
            </ul>
          </div>

          {/* Rule breakdown 4 */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
              <span>Rule 4: Heavy Home Fortress Dominance</span>
            </div>
            <p>
              When elite sides play at home (e.g. Barcelona, Arsenal, Bayern, Real Madrid at home stadium):
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li>Home crowd intensity + high pressing ensures territory dominance.</li>
              <li><strong className="text-emerald-400 font-semibold">Recommended Pick:</strong> <span className="font-mono font-bold text-white">Home Straight Win (1)</span>, <span className="font-mono font-bold text-white">Home Win/Draw & Over 1.5</span>, or <span className="font-mono font-bold text-white">Home Team Over 1.5 Goals</span></li>
            </ul>
          </div>

          {/* Player & Metric analysis */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
            <h4 className="font-extrabold text-sm text-slate-200">
              Player Capabilities & Form Integration
            </h4>
            <p>
              The system calculates dynamic form multipliers based on the <strong>last 3 games</strong> (W=1.0, D=0.3, L=-0.5). Star individual players (e.g., 90+ rated forwards) boost team goal expectancy by +0.4 goals per match, directly driving Over 1.5 and BTTS probability algorithms.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
