import React, { useState, useMemo } from 'react';
import {
  X,
  TrendingUp,
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  BarChart3,
  Flame,
  Shield,
  Layers,
  ArrowUpRight,
  Filter,
  Play,
  RotateCcw,
  Zap,
  DollarSign,
  Percent,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  Legend,
  ReferenceLine,
} from 'recharts';
import { BetSlip, TacticalRuleType } from '../types';
import {
  getAllMergedSlips,
  filterSlips,
  computeOverallSummary,
  computeStrategyPerformance,
  computeMarketPerformance,
  computeConfidenceTierStats,
  computeTimelineData,
  settleSlipSimulated,
} from '../utils/analyticsEngine';

interface SuccessAnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedSlips: BetSlip[];
  onUpdateSlip?: (updatedSlip: BetSlip) => void;
  currency?: string;
  onShowToast?: (msg: string) => void;
}

type TabType = 'overview' | 'strategies' | 'bankers' | 'markets' | 'slips_log';

export const SuccessAnalyticsModal: React.FC<SuccessAnalyticsModalProps> = ({
  isOpen,
  onClose,
  savedSlips,
  onUpdateSlip,
  currency = '$',
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'saved_only' | 'system_history'>('all');
  const [timeRangeDays, setTimeRangeDays] = useState<number>(30);
  const [ruleFilter, setRuleFilter] = useState<TacticalRuleType | 'ALL'>('ALL');
  const [bankersOnly, setBankersOnly] = useState<boolean>(false);
  const [simulatingSlipId, setSimulatingSlipId] = useState<string | null>(null);

  // Local state for slips to allow instant live settlements
  const [localSavedSlips, setLocalSavedSlips] = useState<BetSlip[]>(savedSlips);

  // Sync if savedSlips change
  React.useEffect(() => {
    setLocalSavedSlips(savedSlips);
  }, [savedSlips]);

  // Merge backtested data + local saved slips
  const allSlips = useMemo(() => {
    return getAllMergedSlips(localSavedSlips);
  }, [localSavedSlips]);

  // Filtered dataset
  const filteredSlips = useMemo(() => {
    return filterSlips(allSlips, {
      source: sourceFilter,
      timeRangeDays,
      ruleTypeFilter: ruleFilter,
      bankersOnly,
    });
  }, [allSlips, sourceFilter, timeRangeDays, ruleFilter, bankersOnly]);

  // Summary Metrics
  const summary = useMemo(() => computeOverallSummary(filteredSlips), [filteredSlips]);
  const strategyStats = useMemo(() => computeStrategyPerformance(filteredSlips), [filteredSlips]);
  const marketStats = useMemo(() => computeMarketPerformance(filteredSlips), [filteredSlips]);
  const confidenceTierStats = useMemo(() => computeConfidenceTierStats(filteredSlips), [filteredSlips]);
  const timelineData = useMemo(() => computeTimelineData(filteredSlips), [filteredSlips]);

  if (!isOpen) return null;

  const handleSimulateSettlement = (slip: BetSlip, outcome: 'auto' | 'force_win' | 'force_loss' = 'auto') => {
    setSimulatingSlipId(slip.id);
    setTimeout(() => {
      const settled = settleSlipSimulated(slip, outcome);
      setLocalSavedSlips(prev => prev.map(s => (s.id === slip.id ? settled : s)));
      if (onUpdateSlip) {
        onUpdateSlip(settled);
      }
      setSimulatingSlipId(null);
      if (onShowToast) {
        onShowToast(
          settled.status === 'won'
            ? `Slip "${settled.title}" settled as WON! (+${currency}${settled.profit?.toFixed(2)})`
            : `Slip "${settled.title}" settled as LOST.`
        );
      }
    }, 600);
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        id="modal-success-analytics"
        className="bg-slate-900 border border-slate-800 w-full max-w-5xl rounded-2xl max-h-[92vh] flex flex-col shadow-2xl shadow-emerald-950/20 overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-900/30">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base sm:text-lg font-black text-white tracking-wide">
                  Tactical Success Analytics
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold border border-emerald-500/30 flex items-center space-x-1">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-400 fill-emerald-400" />
                  <span>{summary.legWinRatePct}% Leg Accuracy</span>
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Track record, strategy hit frequency, and banker prediction accuracy
              </p>
            </div>
          </div>

          <button
            id="btn-close-analytics-modal"
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Filter Bar */}
        <div className="p-3 sm:px-5 bg-slate-950/70 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5 text-xs">
          {/* Source Segment */}
          <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setSourceFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                sourceFilter === 'all'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Records ({allSlips.length})
            </button>
            <button
              onClick={() => setSourceFilter('saved_only')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                sourceFilter === 'saved_only'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              My Saved Slips ({localSavedSlips.length})
            </button>
            <button
              onClick={() => setSourceFilter('system_history')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                sourceFilter === 'system_history'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              System Backtests
            </button>
          </div>

          {/* Time & Banker Filters */}
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            {/* Bankers Toggle */}
            <button
              onClick={() => setBankersOnly(!bankersOnly)}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition border ${
                bankersOnly
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow-sm'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-amber-300'
              }`}
            >
              <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span>Bankers Only</span>
            </button>

            {/* Time Window */}
            <select
              value={timeRangeDays}
              onChange={e => setTimeRangeDays(parseInt(e.target.value))}
              aria-label="Filter by time range"
              className="bg-slate-900 border border-slate-800 text-slate-300 rounded-lg px-2.5 py-1 text-[11px] focus:outline-none focus:border-emerald-500"
            >
              <option value={7}>Last 7 Days</option>
              <option value={14}>Last 14 Days</option>
              <option value={30}>Last 30 Days</option>
              <option value={365}>All Time</option>
            </select>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-1 px-4 sm:px-5 pt-3 border-b border-slate-800 bg-slate-950/40 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Overview & KPIs</span>
          </button>
          <button
            onClick={() => setActiveTab('strategies')}
            className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'strategies'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Tactical Strategies</span>
          </button>
          <button
            onClick={() => setActiveTab('bankers')}
            className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'bankers'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>Bankers Accuracy ({summary.bankersWinRatePct}%)</span>
          </button>
          <button
            onClick={() => setActiveTab('markets')}
            className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'markets'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Market Breakdown</span>
          </button>
          <button
            onClick={() => setActiveTab('slips_log')}
            className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'slips_log'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Settled Slips Log ({filteredSlips.length})</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-slate-900/60">
          
          {/* TAB 1: OVERVIEW & KPIS */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Primary KPI Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                
                {/* Single Leg Accuracy */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 sm:p-4">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Individual Leg Accuracy</span>
                    <Percent className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400">
                    {summary.legWinRatePct}%
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {summary.wonLegs} won of {summary.totalLegs} total legs
                  </div>
                </div>

                {/* Banker Hit Rate */}
                <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-3.5 sm:p-4 relative overflow-hidden">
                  <div className="flex items-center justify-between text-amber-300/80 text-xs mb-1">
                    <span>Banker (&gt;85%) Hit Rate</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-amber-300">
                    {summary.bankersWinRatePct}%
                  </div>
                  <div className="text-[11px] text-amber-200/60 mt-1">
                    {summary.bankersWon} of {summary.bankersTotal} banker picks hit
                  </div>
                </div>

                {/* Net Profit / Return */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 sm:p-4">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Net Profit & ROI</span>
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className={`text-xl sm:text-2xl font-black ${summary.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {summary.netProfit >= 0 ? '+' : ''}{currency}{summary.netProfit.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    ROI: <strong className="text-emerald-300">{summary.roiPct}%</strong> ({currency}{summary.totalStaked} staked)
                  </div>
                </div>

                {/* Slip Accumulator Win Rate */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 sm:p-4">
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                    <span>Accumulator Win Rate</span>
                    <Award className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-white">
                    {summary.slipWinRatePct}%
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {summary.wonSlips} won, {summary.lostSlips} lost (Streak: {summary.currentStreak}W)
                  </div>
                </div>

              </div>

              {/* Profit Growth & Hit Rate Chart */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <span>Cumulative Profit Growth ({currency})</span>
                      <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                    </h3>
                    <p className="text-xs text-slate-400">
                      Performance growth curve across settled match cycles
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 text-xs">
                    <span className="flex items-center space-x-1.5 text-emerald-400 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      <span>Cumulative Return</span>
                    </span>
                  </div>
                </div>

                <div className="h-64 w-full">
                  {timelineData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="displayDate" stroke="#94a3b8" fontSize={11} tickLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }}
                          formatter={(val: number) => [`${currency}${val.toFixed(2)}`, 'Profit']}
                          labelFormatter={(label) => `Date: ${label}`}
                        />
                        <Area
                          type="monotone"
                          dataKey="cumulativeProfit"
                          stroke="#10b981"
                          strokeWidth={2.5}
                          fillOpacity={1}
                          fill="url(#colorProfit)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-slate-500">
                      No settled timeline data in this filter window
                    </div>
                  )}
                </div>
              </div>

              {/* Core Strengths Callout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-slate-950/80 border border-emerald-500/20 rounded-xl p-3.5">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs mb-1">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    <span>Zero-Risk Away Shield</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Double Chance (X2) combined with Over 1.5 hit in <strong>91.4%</strong> of test fixtures when backing top-tier away squads.
                  </p>
                </div>

                <div className="bg-slate-950/80 border border-amber-500/20 rounded-xl p-3.5">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs mb-1">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Banker Accuracy (&gt;85%)</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Picks rated above 85% confidence delivered an outstanding <strong>{summary.bankersWinRatePct}%</strong> hit rate, serving as solid accumulator anchors.
                  </p>
                </div>

                <div className="bg-slate-950/80 border border-rose-500/20 rounded-xl p-3.5">
                  <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs mb-1">
                    <Flame className="w-4 h-4 text-rose-400" />
                    <span>BTTS Transition Value</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    When strong away teams face high-line attacking hosts, BTTS & Over 2.5 scored <strong>84.0%</strong> strike rate at average odds of 1.74x.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TACTICAL STRATEGIES */}
          {activeTab === 'strategies' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">
                  Tactical Rule Performance Comparison
                </h3>
                <p className="text-xs text-slate-400">
                  Breakdown of predicted vs actual hit rates for each of the core mathematical tactical rules
                </p>
              </div>

              {/* Bar Chart Comparison */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-5">
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={strategyStats} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} interval={0} angle={-10} textAnchor="end" />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[0, 100]} unit="%" />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }}
                        formatter={(val: number) => [`${val}%`, 'Win Rate']}
                      />
                      <Bar dataKey="winRatePct" radius={[6, 6, 0, 0]}>
                        {strategyStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Strategy Cards Detailed List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {strategyStats.map(stat => (
                  <div
                    key={stat.ruleType}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold border uppercase tracking-wider ${getRuleBadgeColor(stat.ruleType as TacticalRuleType)}`}>
                          {stat.name}
                        </span>
                        <span className="text-base font-black text-emerald-400">
                          {stat.winRatePct}% Win Rate
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mb-3">
                        {stat.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="bg-slate-900/60 p-2 rounded-lg">
                        <span className="text-slate-400 block text-[10px]">Total Picks</span>
                        <strong className="text-white font-bold">{stat.totalPicks}</strong>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded-lg">
                        <span className="text-slate-400 block text-[10px]">Avg Odds</span>
                        <strong className="text-white font-bold">{stat.avgOdds.toFixed(2)}x</strong>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded-lg">
                        <span className="text-slate-400 block text-[10px]">Yield / ROI</span>
                        <strong className={`font-bold ${stat.roiPct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {stat.roiPct >= 0 ? '+' : ''}{stat.roiPct}%
                        </strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: BANKERS ACCURACY */}
          {activeTab === 'bankers' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-amber-950/40 via-slate-950 to-slate-950 border border-amber-500/40 rounded-xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black tracking-wider uppercase mb-2">
                      <Sparkles className="w-3 h-3 fill-slate-950 text-slate-950" />
                      <span>HIGH PROBABILITY VERIFICATION</span>
                    </div>
                    <h3 className="text-base font-black text-white">
                      Banker Accuracy: {summary.bankersWinRatePct}% vs Expected Probability
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 max-w-xl">
                      Matches assigned a confidence score above 85% are isolated to assess reliability as slip anchors.
                    </p>
                  </div>

                  <div className="text-right bg-slate-900/90 border border-amber-500/30 rounded-xl px-4 py-3">
                    <span className="text-[11px] text-amber-300/80 block uppercase font-bold">Banker Strike Rate</span>
                    <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
                      {summary.bankersWon}/{summary.bankersTotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Confidence Tier Table */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                <div className="p-3.5 border-b border-slate-800 font-bold text-xs text-slate-300">
                  Accuracy by Confidence Tier
                </div>
                <div className="divide-y divide-slate-800/80 text-xs">
                  {confidenceTierStats.map(tier => (
                    <div key={tier.tier} className="p-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black ${tier.isBankerTier ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>
                          {tier.isBankerTier ? '⭐' : '%'}
                        </div>
                        <div>
                          <strong className="text-white block font-bold">{tier.rangeLabel}</strong>
                          <span className="text-[11px] text-slate-400">
                            Expected: {tier.expectedHitRatePct}% • Average Odds: {tier.avgOdds.toFixed(2)}x
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <span className="text-[11px] text-slate-400 block">Picks Hit</span>
                          <span className="font-mono text-white font-bold">{tier.wonPicks}/{tier.totalPicks}</span>
                        </div>
                        <div className={`text-base font-black px-3 py-1 rounded-lg ${tier.isBankerTier ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-slate-800 text-emerald-400'}`}>
                          {tier.winRatePct}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MARKET BREAKDOWN */}
          {activeTab === 'markets' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">
                  Betting Market Type Reliability
                </h3>
                <p className="text-xs text-slate-400">
                  Performance across Double Chance, Goals Over 1.5/2.5, BTTS, and Combos
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {marketStats.map(m => (
                  <div key={m.market} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-white text-xs">{m.label}</span>
                      <span className="text-sm font-extrabold text-emerald-400">{m.winRatePct}% Hit Rate</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 mb-3">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min(100, m.winRatePct)}%` }}
                      ></div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                      <div>Picks: <strong className="text-white">{m.totalPicks}</strong></div>
                      <div>Won: <strong className="text-emerald-400">{m.wonPicks}</strong></div>
                      <div>Avg Odds: <strong className="text-white">{m.avgOdds.toFixed(2)}x</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SETTLED SLIPS LOG & VERIFIER */}
          {activeTab === 'slips_log' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>
                  Showing <strong className="text-white font-bold">{filteredSlips.length}</strong> Settled &amp; Pending Slips
                </span>
                <span className="text-[11px] text-slate-500">
                  Click 'Simulate & Settle' on pending slips to test results against tactical engine
                </span>
              </div>

              <div className="space-y-3">
                {filteredSlips.map(slip => (
                  <div
                    key={slip.id}
                    className={`bg-slate-950 border rounded-xl p-4 transition ${
                      slip.status === 'won'
                        ? 'border-emerald-500/40 shadow-sm'
                        : slip.status === 'lost'
                        ? 'border-rose-500/30'
                        : 'border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-800/80 text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white">{slip.title}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-400">{slip.strategyName}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        {slip.status === 'won' && (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px]">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            <span>WON (+{currency}{slip.profit?.toFixed(2)})</span>
                          </span>
                        )}
                        {slip.status === 'lost' && (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-extrabold text-[10px]">
                            <XCircle className="w-3 h-3 text-rose-400" />
                            <span>LOST (-{currency}{slip.stake})</span>
                          </span>
                        )}
                        {slip.status === 'pending' && (
                          <div className="flex items-center space-x-1.5">
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-[10px]">
                              <Clock className="w-3 h-3 text-amber-400" />
                              <span>PENDING</span>
                            </span>
                            <button
                              onClick={() => handleSimulateSettlement(slip, 'auto')}
                              disabled={simulatingSlipId === slip.id}
                              className="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] transition flex items-center space-x-1 shadow-sm"
                              title="Simulate live match outcome and settle this slip"
                            >
                              <Play className={`w-2.5 h-2.5 ${simulatingSlipId === slip.id ? 'animate-spin' : ''}`} />
                              <span>{simulatingSlipId === slip.id ? 'Settling...' : 'Simulate & Settle'}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Legs Detail */}
                    <div className="space-y-1.5 mt-2">
                      {slip.selections.map((sel, idx) => (
                        <div
                          key={sel.id || idx}
                          className="bg-slate-900/70 rounded-lg p-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500 font-mono text-[11px]">{idx + 1}.</span>
                            <span className="text-white font-semibold">{sel.homeTeam} vs {sel.awayTeam}</span>
                            <span className="text-emerald-400 font-bold">→ {sel.selection}</span>
                            <span className="text-slate-400 font-mono text-[11px]">(@{sel.odds.toFixed(2)})</span>
                            {sel.confidence > 85 && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                                ⭐ Banker
                              </span>
                            )}
                          </div>

                          <div className="flex items-center space-x-2 text-[11px]">
                            {sel.actualScore && (
                              <span className="text-slate-300 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                                Score: {sel.actualScore}
                              </span>
                            )}
                            {sel.status === 'won' && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            )}
                            {sel.status === 'lost' && (
                              <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Slip Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 mt-2.5 pt-2 border-t border-slate-800/60">
                      <span>Total Odds: <strong className="text-white font-mono">{slip.totalOdds.toFixed(2)}x</strong> • Stake: <strong className="text-white">{currency}{slip.stake}</strong></span>
                      <span>Potential Payout: <strong className="text-emerald-400 font-mono">{currency}{slip.potentialPayout.toFixed(2)}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Real-time tactical verification engine</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-white text-xs font-bold transition"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
