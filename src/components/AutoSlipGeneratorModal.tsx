import React, { useState } from 'react';
import { Sparkles, X, Sliders, ShieldCheck, Zap, Flame, Trophy, CheckCircle, ArrowRight, Calendar } from 'lucide-react';
import { MatchFixture, SlipGenerationOptions, BetSlip } from '../types';
import { generateAutoSlip } from '../utils/tacticalEngine';
import { getDailyDates, formatMatchDate } from '../data/fixturesData';

interface AutoSlipGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  fixtures: MatchFixture[];
  onApplyGeneratedSlip: (slip: BetSlip) => void;
  currentSelectedDate?: string;
}

export const AutoSlipGeneratorModal: React.FC<AutoSlipGeneratorModalProps> = ({
  isOpen,
  onClose,
  fixtures,
  onApplyGeneratedSlip,
  currentSelectedDate
}) => {
  const dailyDates = getDailyDates();
  const defaultDate = (currentSelectedDate && currentSelectedDate !== 'ALL' && currentSelectedDate !== 'LIVE' && currentSelectedDate !== 'FINISHED') 
    ? currentSelectedDate 
    : dailyDates.today;

  const [targetDate, setTargetDate] = useState<string>(defaultDate);
  const [strategy, setStrategy] = useState<SlipGenerationOptions['strategy']>('user_tactical_rules');
  const [legsCount, setLegsCount] = useState<number>(4);
  const [minConfidence, setMinConfidence] = useState<number>(80);
  const [genderTarget, setGenderTarget] = useState<'all' | 'men' | 'women'>('all');
  const [includeCups, setIncludeCups] = useState<boolean>(true);
  const [selectedLeague, setSelectedLeague] = useState<string>('ALL');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  if (!isOpen) return null;

  const strategies = [
    {
      id: 'user_tactical_rules' as const,
      title: "User's Custom Tactical Rules",
      desc: 'Enforces Zero-Risk Away Favorite Shield: Double Chance (X2) + Over 1.5 against strong hosts, X2 & BTTS on attacking hosts, and protected team goal combos.',
      badge: 'RECOMMENDED',
      icon: '🛡️',
      tagColor: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
    },
    {
      id: 'safe_accumulator' as const,
      title: 'Safe Banker Multiplier (Low Risk)',
      desc: 'High probability Double Chance & Over 1.5 banker selections with 85%+ AI confidence rating.',
      badge: 'SAFE',
      icon: '🛡️',
      tagColor: 'border-sky-500/40 bg-sky-500/10 text-sky-300'
    },
    {
      id: 'value_btts' as const,
      title: 'Both Teams to Score (High Value)',
      desc: 'Capitalizes on lethal attacking matchups where both teams average 1.6+ goals scored.',
      badge: 'HIGH VALUE',
      icon: '🔥',
      tagColor: 'border-amber-500/40 bg-amber-500/10 text-amber-300'
    },
    {
      id: 'goals_over15_25' as const,
      title: 'Over 1.5 Goals Velocity',
      desc: 'Reliable multi-goal accumulator filtering matches with 80%+ historical Over 1.5 rates.',
      badge: 'GOALS',
      icon: '⚽',
      tagColor: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300'
    },
    {
      id: 'mega_multiplier' as const,
      title: 'Mega Multiplier (High Odds)',
      desc: 'Combines Win/Draw & BTTS, Team Goals, and high-payout tactical combo markets for big multipliers.',
      badge: 'HIGH MULTIPLIER',
      icon: '🚀',
      tagColor: 'border-rose-500/40 bg-rose-500/10 text-rose-300'
    }
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);

    // Simulate smart computation
    setTimeout(() => {
      const options: SlipGenerationOptions = {
        strategy,
        legsCount,
        minOdds: 1.2,
        minConfidence,
        gender: genderTarget,
        selectedLeagues: selectedLeague === 'ALL' ? undefined : [selectedLeague],
        includeCupsAndFriendlies: includeCups,
        date: targetDate
      };

      const generatedSlip = generateAutoSlip(fixtures, options);
      setIsGenerating(false);
      onApplyGeneratedSlip(generatedSlip);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-5 sm:p-6 shadow-2xl text-slate-200 z-10 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-md">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white tracking-tight">AI Tactical Slip Builder</h3>
              <p className="text-xs text-slate-400">
                Automated accumulator generation strictly locked to your chosen matchday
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

        {/* 1. Target Matchday Selector (Prevents choosing in advance) */}
        <div className="space-y-1.5 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>Target Match Date (No Advance Future Picks)</span>
            </label>
            <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/60">
              Exact Date Sync
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setTargetDate(dailyDates.today)}
              className={`py-2 px-2.5 rounded-lg text-xs font-bold transition flex flex-col items-center justify-center text-center ${
                targetDate === dailyDates.today
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/60 shadow-sm ring-1 ring-emerald-500/40'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>Today Only</span>
              <span className="text-[10px] font-mono opacity-80">{formatMatchDate(dailyDates.today, 'pill')}</span>
            </button>
            <button
              type="button"
              onClick={() => setTargetDate(dailyDates.tomorrow)}
              className={`py-2 px-2.5 rounded-lg text-xs font-bold transition flex flex-col items-center justify-center text-center ${
                targetDate === dailyDates.tomorrow
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/60 shadow-sm ring-1 ring-sky-500/40'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>Tomorrow</span>
              <span className="text-[10px] font-mono opacity-80">{formatMatchDate(dailyDates.tomorrow, 'pill')}</span>
            </button>
            <button
              type="button"
              onClick={() => setTargetDate(dailyDates.dayAfter)}
              className={`py-2 px-2.5 rounded-lg text-xs font-bold transition flex flex-col items-center justify-center text-center ${
                targetDate === dailyDates.dayAfter
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/60 shadow-sm ring-1 ring-purple-500/40'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>Day +2</span>
              <span className="text-[10px] font-mono opacity-80">{formatMatchDate(dailyDates.dayAfter, 'pill')}</span>
            </button>
          </div>
        </div>

        {/* Strategy Selection */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
            1. Select Betting Philosophy / Strategy
          </label>
          <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
            {strategies.map((s) => (
              <div
                key={s.id}
                onClick={() => setStrategy(s.id)}
                className={`p-3 rounded-xl border cursor-pointer transition ${
                  strategy === s.id
                    ? `${s.tagColor} border-emerald-400 shadow-md shadow-emerald-500/10`
                    : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-base">{s.icon}</span>
                    <span className="font-bold text-xs sm:text-sm text-white">{s.title}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wider bg-slate-900 border border-slate-700 text-slate-300">
                    {s.badge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed pl-6">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Configuration Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
          
          {/* Number of Legs */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Accumulator Legs:</span>
              <span className="font-extrabold text-emerald-400 font-mono">{legsCount} Matches</span>
            </div>
            <input
              id="range-legs-count"
              type="range"
              min="2"
              max="7"
              value={legsCount}
              onChange={(e) => setLegsCount(Number(e.target.value))}
              aria-label="Number of Accumulator Legs"
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>2 (Double)</span>
              <span>4 (Four-fold)</span>
              <span>7 (Seven-fold)</span>
            </div>
          </div>

          {/* Min Confidence */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Minimum AI Confidence:</span>
              <span className="font-extrabold text-sky-400 font-mono">{minConfidence}%</span>
            </div>
            <input
              id="range-min-confidence"
              type="range"
              min="70"
              max="90"
              step="5"
              value={minConfidence}
              onChange={(e) => setMinConfidence(Number(e.target.value))}
              aria-label="Minimum AI Confidence percentage"
              className="w-full accent-sky-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>70% (Balanced)</span>
              <span>80%</span>
              <span>90% (Strict)</span>
            </div>
          </div>

        </div>

        {/* Gender Category Filter */}
        <div className="space-y-1.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 font-medium block">Target Category:</span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setGenderTarget('all')}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition flex items-center justify-center space-x-1.5 ${
                genderTarget === 'all'
                  ? 'bg-slate-800 text-white shadow-sm border border-slate-700'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>⚽</span>
              <span>All Football</span>
            </button>
            <button
              type="button"
              onClick={() => setGenderTarget('men')}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition flex items-center justify-center space-x-1.5 ${
                genderTarget === 'men'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>👨</span>
              <span>Men's Only</span>
            </button>
            <button
              type="button"
              onClick={() => setGenderTarget('women')}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition flex items-center justify-center space-x-1.5 ${
                genderTarget === 'women'
                  ? 'bg-fuchsia-500/25 text-fuchsia-300 border border-fuchsia-500/40 shadow-sm ring-1 ring-fuchsia-500/30'
                  : 'bg-slate-900/80 text-fuchsia-400/80 hover:text-fuchsia-300 border border-slate-800'
              }`}
            >
              <span>👩</span>
              <span>Women's Only</span>
            </button>
          </div>
        </div>

        {/* League & Competition Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Leagues:</span>
            <select
              id="select-auto-slip-league"
              value={selectedLeague}
              onChange={(e) => setSelectedLeague(e.target.value)}
              aria-label="Select Target League"
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-emerald-500 outline-none"
            >
              <option value="ALL">All Global Leagues</option>
              <option value="LALIGA">La Liga (Men)</option>
              <option value="EPL">Premier League (Men)</option>
              <option value="WSL">WSL (Women's Super League)</option>
              <option value="LIGA_F">Liga F (Women)</option>
              <option value="SERIEA">Serie A (Men)</option>
              <option value="BUNDESLIGA">Bundesliga (Men)</option>
              <option value="CUPS">Cups & Champions Leagues</option>
            </select>
          </div>

          <label className="flex items-center space-x-2 cursor-pointer text-slate-300">
            <input
              id="checkbox-include-cups"
              type="checkbox"
              checked={includeCups}
              onChange={(e) => setIncludeCups(e.target.checked)}
              className="accent-emerald-500 rounded"
            />
            <span>Include Cups & UWCL/UCL</span>
          </label>
        </div>

        {/* Action Button */}
        <div className="pt-2 border-t border-slate-800">
          <button
            id="btn-confirm-generate-slip"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/20 flex items-center justify-center space-x-2 transition transform active:scale-98 disabled:opacity-50"
          >
            {isGenerating ? (
              <span className="animate-pulse">Analyzing Matchups & Constructing Slip...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Generate {legsCount}-Leg Tactical Slip Now</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
