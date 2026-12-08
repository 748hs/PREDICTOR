import React, { useState, useMemo } from 'react';
import { 
  X, Sparkles, Copy, Check, Filter, Search, ArrowRight, 
  CheckCircle2, AlertTriangle, RefreshCw, Layers, ShieldCheck, 
  Flame, HelpCircle, FileText, Download, CheckCircle, Zap, Compass
} from 'lucide-react';
import { UserMatchPrediction, BetSlip, BetSelection } from '../types';
import { DEFAULT_RAW_PREDICTIONS_TEXT, parseUserPredictionsText, formatPredictionsToCanonicalText } from '../utils/customPredictionParser';
import { createBetSelectionFromUserPrediction } from '../data/userPredictionsData';
import { copyTextToClipboard, downloadTextAsFile } from '../utils/copyHelpers';

interface UserPredictionsSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  userPredictions?: UserMatchPrediction[];
  predictions?: UserMatchPrediction[];
  onUpdateUserPredictions?: (newPredictions: UserMatchPrediction[], rawText?: string) => void;
  onUpdatePredictions?: (newPredictions: UserMatchPrediction[], rawText?: string) => void;
  onAddSelectionToSlip: (selection: BetSelection) => void;
  onApplyGeneratedSlip: (slip: BetSlip) => void;
  onOpenMatchDetail?: (homeName: string, awayName: string) => void;
  onShowToast: (msg: string) => void;
}

type TabMode = 'matrix' | 'editor' | 'analytics';
type FilterCategory = 'ALL' | 'GREEN' | 'RED' | 'AGREEMENT' | 'DIVERGENT' | 'BTTS_YES' | 'OVER_25';

export const UserPredictionsSyncModal: React.FC<UserPredictionsSyncModalProps> = ({
  isOpen,
  onClose,
  userPredictions: propUserPredictions,
  predictions,
  onUpdateUserPredictions,
  onUpdatePredictions,
  onAddSelectionToSlip,
  onApplyGeneratedSlip,
  onOpenMatchDetail,
  onShowToast
}) => {
  const userPredictions = propUserPredictions || predictions || [];
  const handleUpdate = onUpdateUserPredictions || onUpdatePredictions || (() => {});

  const [activeTab, setActiveTab] = useState<TabMode>('matrix');
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [rawText, setRawText] = useState<string>(DEFAULT_RAW_PREDICTIONS_TEXT);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Filtered predictions
  const filteredList = useMemo(() => {
    const list = userPredictions || [];
    return list.filter(p => {
      if (!p) return false;
      // Search filter
      const matchesSearch = !searchQuery.trim() || 
        (p.homeTeam && p.homeTeam.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.awayTeam && p.awayTeam.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.userPredictionText && p.userPredictionText.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.systemAnalysisText && p.systemAnalysisText.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      // Category filter
      if (filterCategory === 'GREEN') return p.systemMark === '🟢';
      if (filterCategory === 'RED') return p.systemMark === '🔴';
      if (filterCategory === 'AGREEMENT') return p.agreementStatus === 'full_agreement';
      if (filterCategory === 'DIVERGENT') return p.agreementStatus === 'divergent' || p.agreementStatus === 'partial';
      if (filterCategory === 'BTTS_YES') return p.userBtts === 'BTTS Yes';
      if (filterCategory === 'OVER_25') return p.userGoals === 'Over 2.5';

      return true;
    });
  }, [userPredictions, searchQuery, filterCategory]);

  // Analytics counts
  const stats = useMemo(() => {
    const list = userPredictions || [];
    const total = list.length;
    const green = list.filter(p => p?.systemMark === '🟢').length;
    const red = list.filter(p => p?.systemMark === '🔴').length;
    const agreements = list.filter(p => p?.agreementStatus === 'full_agreement').length;
    const divergences = list.filter(p => p?.agreementStatus !== 'full_agreement').length;
    const bttsYes = list.filter(p => p?.userBtts === 'BTTS Yes').length;
    const over25 = list.filter(p => p?.userGoals === 'Over 2.5').length;

    return { total, green, red, agreements, divergences, bttsYes, over25 };
  }, [userPredictions]);

  if (!isOpen) return null;

  const handleParseAndApplyText = () => {
    try {
      const parsed = parseUserPredictionsText(rawText);
      if (parsed.length === 0) {
        onShowToast('Could not parse any matches. Please verify the format with 🟢/🔴 and 🟡 lines.');
        return;
      }
      handleUpdate(parsed, rawText);
      setActiveTab('matrix');
      onShowToast(`Successfully synced ${parsed.length} match predictions from your custom format!`);
    } catch (e) {
      onShowToast('Error parsing text. Please ensure teams and marks are correctly separated.');
    }
  };

  const handleResetToDefault = () => {
    setRawText(DEFAULT_RAW_PREDICTIONS_TEXT);
    const parsed = parseUserPredictionsText(DEFAULT_RAW_PREDICTIONS_TEXT);
    handleUpdate(parsed, DEFAULT_RAW_PREDICTIONS_TEXT);
    onShowToast(`Reset to all 48 default user matches and predictions.`);
  };

  const handleCopyFormattedText = async () => {
    const text = formatPredictionsToCanonicalText(userPredictions);
    const success = await copyTextToClipboard(text);
    if (success) {
      setIsCopied(true);
      onShowToast(`Copied all ${userPredictions.length} match predictions in 🟢/🔴/🟡 format!`);
      setTimeout(() => setIsCopied(false), 2500);
    }
  };

  const handleBuildSlipFromPredictions = (onlyGreen: boolean = false, maxLegs: number = 5) => {
    const eligible = userPredictions.filter(p => {
      if (p.statusNote?.toLowerCase().includes('completed') || p.statusNote?.toLowerCase().includes('invalid')) {
        return false;
      }
      if (onlyGreen && p.systemMark !== '🟢') return false;
      return true;
    }).slice(0, maxLegs);

    if (eligible.length === 0) {
      onShowToast('No eligible predictions found for slip generation.');
      return;
    }

    const selections: BetSelection[] = eligible.map(p => createBetSelectionFromUserPrediction(p, 'combo'));
    let totalOdds = 1;
    selections.forEach(s => { totalOdds *= s.odds; });

    const newSlip: BetSlip = {
      id: `slip-user-${Date.now()}`,
      title: onlyGreen ? `🟡 🟢 AI-Confirmed ${selections.length}-Leg Custom Slip` : `🟡 My ${selections.length}-Leg Custom Prediction Slip`,
      selections,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      stake: 10,
      currency: '€',
      potentialPayout: parseFloat((10 * totalOdds).toFixed(2)),
      averageConfidence: 82,
      strategyName: onlyGreen ? '🟢 Green AI Confirmed + 🟡 User Picks' : '🟡 48-Game Custom User Predictions',
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    onApplyGeneratedSlip(newSlip);
    onClose();
    onShowToast(`Built ${selections.length}-leg accumulator from 🟡 My Predictions (${newSlip.totalOdds}x total odds)!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-900/95 gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center shadow-inner">
              <span className="text-xl">🟡</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-black text-white tracking-tight">
                  My Match Predictions & AI Evaluation Matrix
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold font-mono">
                  {userPredictions.length} Matches Loaded
                </span>
              </div>
              <p className="text-xs text-slate-400">
                🟢/🔴 System Evaluation vs 🟡 My Independent Prediction side-by-side comparison & slip generator
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-auto">
            {/* Quick Action buttons */}
            <button
              onClick={handleCopyFormattedText}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 border border-slate-700 transition"
              title="Copy all in 🟢/🔴/🟡 format"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
              <span>{isCopied ? 'Copied Text!' : 'Copy 🟢🔴🟡 Format'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs & Quick Analytics */}
        <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                activeTab === 'matrix'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Matrix View ({userPredictions.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                activeTab === 'editor'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Paste / Edit Raw Format</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                activeTab === 'analytics'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Agreement Analytics</span>
            </button>
          </div>

          {/* Quick Stat Badges */}
          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold flex items-center space-x-1">
              <span>🟢 {stats.green} AI Green</span>
            </span>
            <span className="px-2 py-1 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold flex items-center space-x-1">
              <span>🔴 {stats.red} AI Caution</span>
            </span>
            <span className="px-2 py-1 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold flex items-center space-x-1">
              <span>⚡ {stats.divergences} Divergent Picks</span>
            </span>
          </div>
        </div>

        {/* Tab 1: Match Matrix View */}
        {activeTab === 'matrix' && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {/* Filter & Search Toolbar */}
            <div className="p-4 bg-slate-900/40 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by club name (e.g. Galatasaray, Real Madrid, Leverkusen)..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                />
              </div>

              {/* Filter Pills */}
              <div className="flex items-center space-x-1 overflow-x-auto pb-1 sm:pb-0">
                {(['ALL', 'GREEN', 'RED', 'AGREEMENT', 'DIVERGENT', 'BTTS_YES', 'OVER_25'] as FilterCategory[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                      filterCategory === cat
                        ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                        : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat === 'ALL' && `All (${userPredictions.length})`}
                    {cat === 'GREEN' && `🟢 Green (${stats.green})`}
                    {cat === 'RED' && `🔴 Red (${stats.red})`}
                    {cat === 'AGREEMENT' && `🎯 Agreement (${stats.agreements})`}
                    {cat === 'DIVERGENT' && `⚡ Divergent (${stats.divergences})`}
                    {cat === 'BTTS_YES' && `⚽ BTTS Yes (${stats.bttsYes})`}
                    {cat === 'OVER_25' && `🔥 Over 2.5 (${stats.over25})`}
                  </button>
                ))}
              </div>
            </div>

            {/* List of Match Cards */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {filteredList.length === 0 ? (
                <div className="text-center py-12 bg-slate-950/40 rounded-xl border border-slate-800">
                  <p className="text-slate-400 text-sm">No matches found matching the filter criteria.</p>
                  <button
                    onClick={() => { setSearchQuery(''); setFilterCategory('ALL'); }}
                    className="mt-2 text-xs font-bold text-amber-400 hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                filteredList.map((pred, idx) => {
                  const isVoid = pred.statusNote?.toLowerCase().includes('completed') || pred.statusNote?.toLowerCase().includes('invalid');
                  return (
                    <div 
                      key={pred.id || idx}
                      className="bg-slate-950/70 border border-slate-800/90 hover:border-slate-700/80 rounded-xl p-3.5 transition shadow-sm space-y-2.5"
                    >
                      {/* Match Top Bar */}
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-black text-slate-500 font-mono">#{idx + 1}</span>
                          <span className="text-sm font-black text-white tracking-tight">
                            {pred.homeTeam} <span className="text-slate-500 font-normal">vs</span> {pred.awayTeam}
                          </span>
                          {pred.statusNote && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              isVoid 
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
                                : 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                            }`}>
                              {pred.statusNote}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-2">
                          {/* Agreement / Divergence Badge */}
                          {pred.agreementStatus === 'full_agreement' ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Exact Agreement</span>
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center space-x-1">
                              <AlertTriangle className="w-3 h-3" />
                              <span>Divergent ({pred.divergentMarkets.join(', ') || 'Contrarian'})</span>
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => onOpenMatchDetail && onOpenMatchDetail(pred.homeTeam, pred.awayTeam)}
                            className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                          >
                            H2H & Flashscore
                          </button>
                        </div>
                      </div>

                      {/* Side-by-Side Predictions Section */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                        
                        {/* 🟢/🔴 System Evaluation Box */}
                        <div className={`p-2.5 rounded-lg border flex flex-col justify-between ${
                          pred.systemMark === '🟢'
                            ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                            : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
                        }`}>
                          <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                            <span className="font-bold flex items-center space-x-1">
                              <span>{pred.systemMark} AI Evaluation</span>
                            </span>
                            {pred.systemPickText && (
                              <span className="text-[10px] font-bold text-slate-400 bg-slate-900/80 px-1.5 py-0.2 rounded">
                                Pick: {pred.systemPickText}
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-slate-300">
                            {pred.systemAnalysisText.replace(/^[🟢🔴\s]+/, '')}
                          </p>
                        </div>

                        {/* 🟡 User Prediction Box */}
                        <div className="p-2.5 rounded-lg bg-amber-950/25 border border-amber-500/40 text-amber-200 flex flex-col justify-between shadow-inner">
                          <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                            <span className="font-black text-amber-300 flex items-center space-x-1">
                              <span>🟡 My Independent Prediction</span>
                            </span>
                            <span className="text-[10px] font-bold text-amber-400 bg-amber-900/60 px-1.5 py-0.2 rounded border border-amber-700/50">
                              ~{pred.estimatedOdds}x Odds
                            </span>
                          </div>
                          <p className="text-xs font-bold text-white tracking-wide">
                            {pred.userPredictionText || 'No prediction set'}
                          </p>
                        </div>

                      </div>

                      {/* Action Row */}
                      <div className="flex items-center justify-between pt-1 border-t border-slate-900">
                        <div className="flex items-center space-x-2 text-[11px] text-slate-400">
                          {pred.userBtts && <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 font-mono">{pred.userBtts}</span>}
                          {pred.userGoals && <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 font-mono">{pred.userGoals}</span>}
                          {pred.userWinner && <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 font-mono">{pred.userWinner}</span>}
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              const sel = createBetSelectionFromUserPrediction(pred, 'combo');
                              onAddSelectionToSlip(sel);
                              onShowToast(`Added 🟡 "${pred.homeTeam} vs ${pred.awayTeam}" to bet slip!`);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition flex items-center space-x-1 shadow-sm"
                          >
                            <span>+ Add 🟡 To Slip</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Floating Slip Builders */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                <span className="font-bold text-slate-200">Showing {filteredList.length} of {userPredictions.length}</span> matches from your custom matrix
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => handleBuildSlipFromPredictions(true, 5)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition flex items-center space-x-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Build Top 5 🟢 Green Confirmed Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleBuildSlipFromPredictions(false, 4)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition flex items-center space-x-1.5 shadow-md"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Build 4-Leg 🟡 Custom Slip</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Paste / Edit Raw Format */}
        {activeTab === 'editor' && (
          <div className="flex-1 flex flex-col min-h-0 p-5 space-y-4 overflow-y-auto">
            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
              <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Paste & Sync Custom Match Predictions Anytime</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Paste your match lines in this exact format. You can update teams, 🟢/🔴 evaluations, or 🟡 custom predictions whenever you want. The parser automatically extracts clubs, markets, and estimated odds.
              </p>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                <p className="text-slate-400 font-bold mb-1">Expected Syntax Example:</p>
                <p>Sparta Prague – Slavia Prague — 🔴 BTTS No | Sparta Win | Over 2.5 | Sparta/Draw</p>
                <p className="text-amber-300 font-bold">🟡 My Prediction: BTTS Yes | Slavia Prague | Over 2.5 | Slavia/Draw</p>
              </div>
            </div>

            <div className="flex-1 flex flex-col space-y-2 min-h-[300px]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300">Raw Prediction Text ({rawText.split('\n').filter(Boolean).length} lines):</label>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleResetToDefault}
                    className="text-xs text-slate-400 hover:text-slate-200 underline font-semibold"
                  >
                    Restore 48 Default Matches
                  </button>
                </div>
              </div>

              <textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                rows={12}
                className="w-full flex-1 p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-500/60 leading-relaxed resize-y"
                placeholder="Paste your 🟢/🔴 and 🟡 predictions here..."
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('matrix')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleParseAndApplyText}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition flex items-center space-x-2 shadow-lg"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Parse & Sync to Website Live</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Agreement Analytics */}
        {activeTab === 'analytics' && (
          <div className="flex-1 flex flex-col min-h-0 p-5 space-y-4 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 font-bold uppercase">Total Synchronized Games</div>
                <div className="text-2xl font-black text-white font-mono">{stats.total}</div>
                <p className="text-[11px] text-slate-400">All 48 unique team matchups active on the platform</p>
              </div>

              <div className="bg-emerald-950/20 p-4 rounded-xl border border-emerald-500/30 space-y-1">
                <div className="text-xs text-emerald-400 font-bold uppercase">🟢 AI Approved / Safe</div>
                <div className="text-2xl font-black text-emerald-300 font-mono">{stats.green} <span className="text-xs font-normal">({Math.round((stats.green / stats.total) * 100)}%)</span></div>
                <p className="text-[11px] text-emerald-400/80">Strong statistical model convergence</p>
              </div>

              <div className="bg-amber-950/20 p-4 rounded-xl border border-amber-500/30 space-y-1">
                <div className="text-xs text-amber-400 font-bold uppercase">🟡 Exact Agreements</div>
                <div className="text-2xl font-black text-amber-300 font-mono">{stats.agreements} <span className="text-xs font-normal">({Math.round((stats.agreements / stats.total) * 100)}%)</span></div>
                <p className="text-[11px] text-amber-400/80">User and AI agree on primary markets</p>
              </div>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                User Market Tendency Breakdown (🟡)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">BTTS Yes Favored</div>
                  <div className="text-lg font-bold text-emerald-400">{stats.bttsYes} <span className="text-[10px] text-slate-400">({Math.round((stats.bttsYes / stats.total) * 100)}%)</span></div>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Over 2.5 Goals</div>
                  <div className="text-lg font-bold text-sky-400">{stats.over25} <span className="text-[10px] text-slate-400">({Math.round((stats.over25 / stats.total) * 100)}%)</span></div>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Contrarian Picks</div>
                  <div className="text-lg font-bold text-amber-400">{stats.divergences}</div>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Average User Odds</div>
                  <div className="text-lg font-bold text-purple-400">2.18x</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Top Divergence Highlights (Where 🟡 My Prediction challenges 🟢/🔴 AI)</span>
              </h4>
              <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1 text-xs">
                {userPredictions.filter(p => p.agreementStatus !== 'full_agreement').map((p, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                    <span className="font-bold text-white">{p.homeTeam} vs {p.awayTeam}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] text-slate-400 font-mono">AI: {p.systemMark}</span>
                      <span className="text-[11px] text-amber-300 font-bold font-mono">You: {p.userPredictionText.split('|')[0]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
