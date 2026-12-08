import React, { useState } from 'react';
import { BetSelection, BetSlip } from '../types';
import { X, Trash2, Copy, Check, BookmarkPlus, Sparkles, TrendingUp, ShieldCheck, DollarSign, Share2 } from 'lucide-react';
import { copyTextToClipboard } from '../utils/copyHelpers';
import { ShareSlipModal } from './ShareSlipModal';

interface BetSlipDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selections: BetSelection[];
  onRemoveSelection: (id: string) => void;
  onClearSlip: () => void;
  currency: string;
  onSaveSlip: (slip: BetSlip) => void;
  onOpenAutoGenerator: () => void;
  onShowToast?: (msg: string) => void;
}

export const BetSlipDrawer: React.FC<BetSlipDrawerProps> = ({
  isOpen,
  onClose,
  selections,
  onRemoveSelection,
  onClearSlip,
  currency,
  onSaveSlip,
  onOpenAutoGenerator,
  onShowToast,
}) => {
  const [stake, setStake] = useState<number>(10);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCleanPicks, setCopiedCleanPicks] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  if (!isOpen) return null;

  // Calculate combined multiplier
  let totalOdds = 1.0;
  let totalConfidence = 0;

  for (const s of selections) {
    const oddsVal = typeof s.odds === 'number' && !isNaN(s.odds) && s.odds > 0 ? s.odds : 1.5;
    const confVal = typeof s.confidence === 'number' && !isNaN(s.confidence) ? s.confidence : 80;
    totalOdds *= oddsVal;
    totalConfidence += confVal;
  }

  const roundedOdds = selections.length > 0 ? Number(totalOdds.toFixed(2)) : 0;
  const potentialPayout = selections.length > 0 ? Number((stake * roundedOdds).toFixed(2)) : 0;
  const avgConfidence = selections.length > 0 ? Math.round(totalConfidence / selections.length) : 0;

  const handleCopyTeamsAndPicksOnly = async () => {
    if (selections.length === 0) return;
    const text = selections.map((s) => {
      const pred1 = s.selection;
      const pred2 = s.ruleTag || 'Tactical Pick';
      return `${s.homeTeam} vs ${s.awayTeam}\nPrediction 1: ${pred1}\nPrediction 2: ${pred2}`;
    }).join('\n\n');

    await copyTextToClipboard(text);
    setCopiedCleanPicks(true);
    if (onShowToast) onShowToast(`Copied ${selections.length} games (Teams and predictions only)!`);
    setTimeout(() => setCopiedCleanPicks(false), 2500);
  };

  const handleCopyCode = async () => {
    const code = `TACTIC-${Math.floor(1000 + Math.random() * 9000)}-${selections.length}L`;
    const text = `🎯 TACTICAL SOCCER SLIP [${code}]\n` +
      `Total Odds: ${roundedOdds}x | Est. Payout: ${currency}${potentialPayout}\n\n` +
      selections.map((s, i) => {
        const oddsVal = typeof s.odds === 'number' && !isNaN(s.odds) ? s.odds.toFixed(2) : '1.50';
        return `${i + 1}. ${s.homeTeam || 'Home'} vs ${s.awayTeam || 'Away'} -> ${s.selection} (${oddsVal}x) [${s.ruleTag || 'Tactical Pick'}]`;
      }).join('\n');
    
    await copyTextToClipboard(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleSave = () => {
    if (selections.length === 0) return;
    const slip: BetSlip = {
      id: `slip-${Date.now()}`,
      title: `${selections.length}-Fold Tactical Accumulator`,
      selections: [...selections],
      totalOdds: roundedOdds,
      stake,
      currency,
      potentialPayout,
      averageConfidence: avgConfidence,
      strategyName: 'Tactical Rule Builder',
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    onSaveSlip(slip);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col text-slate-200">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white tracking-tight">Active Bet Slip</h3>
                <p className="text-[11px] text-slate-400">
                  {selections.length} {selections.length === 1 ? 'Selection' : 'Tactical Selections'} Loaded
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {selections.length > 0 && (
                <>
                  <button
                    id="btn-header-share-slip"
                    onClick={() => setIsShareModalOpen(true)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition text-xs flex items-center space-x-1"
                    title="Share Bet Slip"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    id="btn-clear-slip"
                    onClick={onClearSlip}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition text-xs"
                    title="Clear All Selections"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
              <button
                id="btn-close-slip-drawer"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 divide-y divide-slate-800/60">
            
            {selections.length === 0 ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/60 border border-slate-700 flex items-center justify-center mx-auto text-slate-500">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-sm">Your Bet Slip is Empty</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Add tactical picks from match fixtures or generate a custom accumulator using the AI Slip Maker.
                  </p>
                </div>
                <button
                  id="btn-generate-from-empty-slip"
                  onClick={() => {
                    onClose();
                    onOpenAutoGenerator();
                  }}
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Slip Now</span>
                </button>
              </div>
            ) : (
              selections.map((sel, idx) => (
                <div key={sel.id} className="pt-3.5 first:pt-0 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-400 text-[10px] font-bold flex items-center justify-center border border-slate-700">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-semibold text-slate-300">
                          {sel.homeTeam} vs {sel.awayTeam}
                        </span>
                        {sel.gender === 'women' && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30">
                            👩 WOMEN
                          </span>
                        )}
                      </div>
                      <div className="pl-6">
                        <p className="text-sm font-extrabold text-white">
                          {sel.selection}
                        </p>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          Market: {sel.marketType} • {sel.league}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/30">
                        {typeof sel.odds === 'number' && !isNaN(sel.odds) ? sel.odds.toFixed(2) : '1.50'}x
                      </span>
                      <button
                        onClick={() => onRemoveSelection(sel.id)}
                        className="p-1 rounded-md text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition"
                        title="Remove Selection"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Tactical Rule Tag */}
                  <div className="pl-6 flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-emerald-300 border border-slate-700">
                      {sel.ruleTag}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Confidence: {sel.confidence}%
                    </span>
                  </div>
                </div>
              ))
            )}

          </div>

          {/* Footer Calculations */}
          {selections.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950 space-y-4">
              
              {/* Stats Summary */}
              <div className="bg-slate-900/90 rounded-xl p-3.5 border border-slate-800 space-y-2.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Total Accumulator Multiplier:</span>
                  <span className="text-base font-extrabold text-emerald-400 font-mono">
                    {roundedOdds}x
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Average AI Confidence:</span>
                  <span className="font-bold text-slate-200">
                    {avgConfidence}%
                  </span>
                </div>
                
                {/* Stake Input */}
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
                  <label htmlFor="input-slip-stake" className="text-xs font-semibold text-slate-300">
                    Stake ({currency}):
                  </label>
                  <div className="relative w-28">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-bold">
                      {currency}
                    </span>
                    <input
                      id="input-slip-stake"
                      type="number"
                      min="1"
                      value={stake}
                      onChange={(e) => setStake(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full pl-7 pr-2 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-right text-xs font-bold text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Potential Payout */}
                <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-300">Potential Return:</span>
                  <span className="text-lg font-black text-emerald-400 font-mono">
                    {currency}{potentialPayout.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="btn-copy-clean-picks"
                  onClick={handleCopyTeamsAndPicksOnly}
                  className="py-2.5 px-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-black text-slate-950 shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-1.5 transition active:scale-95"
                  title="Copy only team names and predictions"
                >
                  {copiedCleanPicks ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Picks Copied!</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 fill-current" />
                      <span>Copy Teams & Picks</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  id="btn-share-slip-deep-link"
                  onClick={() => setIsShareModalOpen(true)}
                  className="py-2.5 px-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-bold text-emerald-300 border border-emerald-500/40 flex items-center justify-center space-x-1.5 transition"
                  title="Share deep link or copy text message for friends"
                >
                  <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Share Slip</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn-copy-slip-code"
                  onClick={handleCopyCode}
                  className="py-2 px-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 flex items-center justify-center space-x-1.5 transition"
                  title="Quick copy slip text with odds"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Full Slip</span>
                    </>
                  )}
                </button>

                <button
                  id="btn-save-slip-history"
                  onClick={handleSave}
                  className="py-2 px-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-400 border border-slate-700 flex items-center justify-center space-x-1.5 transition"
                >
                  {savedSuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-sky-400" />
                      <span>Saved!</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-3.5 h-3.5 text-sky-400" />
                      <span>Save Slip</span>
                    </>
                  )}
                </button>
              </div>

              {/* Auto Multiplier AI generator quick trigger */}
              <button
                id="btn-make-another-ai-slip"
                onClick={onOpenAutoGenerator}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 transition"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Re-Generate / Auto Build Slip</span>
              </button>

            </div>
          )}

        </div>
      </div>

      {/* Share Slip Modal */}
      <ShareSlipModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        selections={selections}
        stake={stake}
        currency={currency}
        onShowToast={onShowToast}
      />
    </div>
  );
};
