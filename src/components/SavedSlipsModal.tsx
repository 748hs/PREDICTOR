import React, { useState } from 'react';
import { BetSlip } from '../types';
import { X, BookmarkCheck, Trash2, Copy, Check, TrendingUp, Calendar, ShieldCheck, Share2 } from 'lucide-react';
import { ShareSlipModal } from './ShareSlipModal';

interface SavedSlipsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedSlips: BetSlip[];
  onDeleteSlip: (id: string) => void;
  onLoadSlipToActive: (slip: BetSlip) => void;
  onShowToast?: (msg: string) => void;
}

export const SavedSlipsModal: React.FC<SavedSlipsModalProps> = ({
  isOpen,
  onClose,
  savedSlips,
  onDeleteSlip,
  onLoadSlipToActive,
  onShowToast,
}) => {
  const [sharingSlip, setSharingSlip] = useState<BetSlip | null>(null);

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
            <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white">Saved Betting Slips & History</h3>
              <p className="text-xs text-slate-400">
                {savedSlips.length} {savedSlips.length === 1 ? 'Accumulator Ticket' : 'Accumulator Tickets'} in Record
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

        {/* Slips List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {savedSlips.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm font-bold text-slate-400">No Saved Slips Yet</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Generate or build custom accumulator slips and click "Save Slip" in the bet slip drawer.
              </p>
            </div>
          ) : (
            savedSlips.map((slip) => (
              <div
                key={slip.id}
                className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition space-y-3"
              >
                <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-slate-800/80">
                  <div>
                    <h4 className="font-extrabold text-sm text-white">{slip.title}</h4>
                    <span className="text-[11px] text-slate-400">
                      Created: {new Date(slip.createdAt).toLocaleDateString()} at {new Date(slip.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/30">
                      Total: {slip.totalOdds}x
                    </span>
                    <button
                      onClick={() => onDeleteSlip(slip.id)}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition"
                      title="Delete Slip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Selections brief */}
                <div className="space-y-1.5 pl-2 border-l-2 border-slate-800">
                  {slip.selections.map((s, idx) => (
                    <div key={idx} className="flex justify-between text-xs text-slate-300">
                      <span className="truncate pr-2">
                        {idx + 1}. {s.homeTeam} vs {s.awayTeam} &rarr; <strong className="text-white font-semibold">{s.selection}</strong>
                      </span>
                      <span className="font-mono text-emerald-400 font-bold shrink-0">{s.odds.toFixed(2)}x</span>
                    </div>
                  ))}
                </div>

                {/* Bottom info & Load action */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs flex-wrap gap-2">
                  <div className="text-slate-400">
                    Stake: <strong className="text-slate-200">{slip.currency}{slip.stake}</strong> • Est. Return: <strong className="text-emerald-400 font-mono">{slip.currency}{slip.potentialPayout}</strong>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setSharingSlip(slip)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 font-bold text-xs flex items-center space-x-1 transition"
                      title="Share this saved slip via deep link or text"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </button>

                    <button
                      onClick={() => {
                        onLoadSlipToActive(slip);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition"
                    >
                      Load into Active Slip
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

      {/* Share Slip Modal for Saved Slip */}
      {sharingSlip && (
        <ShareSlipModal
          isOpen={!!sharingSlip}
          onClose={() => setSharingSlip(null)}
          selections={sharingSlip.selections}
          stake={sharingSlip.stake}
          currency={sharingSlip.currency}
          onShowToast={onShowToast}
        />
      )}
    </div>
  );
};
