import React, { useState, useMemo } from 'react';
import { MatchFixture } from '../types';
import { copyTextToClipboard, downloadTextAsFile, formatMatchList } from '../utils/copyHelpers';
import { X, Copy, Check, Download, FileText, ListOrdered, Table, FileSpreadsheet, Code2, Sparkles, Filter, CheckCircle2 } from 'lucide-react';

interface CopyGamesModalProps {
  isOpen: boolean;
  onClose: () => void;
  filteredMatches: MatchFixture[];
  allMatches: MatchFixture[];
  onShowToast: (msg: string) => void;
}

type FormatType = 'teams_and_both_predictions_only' | 'teams_and_both_predictions_compact' | 'simple_slip' | 'detailed' | 'csv' | 'markdown' | 'json';
type ScopeType = 'filtered' | 'all' | 'bankers';

export const CopyGamesModal: React.FC<CopyGamesModalProps> = ({
  isOpen,
  onClose,
  filteredMatches,
  allMatches,
  onShowToast
}) => {
  const [format, setFormat] = useState<FormatType>('teams_and_both_predictions_only');
  const [scope, setScope] = useState<ScopeType>(filteredMatches.length < allMatches.length ? 'filtered' : 'all');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const selectedMatches = useMemo(() => {
    if (scope === 'filtered') {
      return filteredMatches;
    }
    if (scope === 'bankers') {
      return allMatches.filter(m => m.tacticalAnalysis.confidenceScore >= 80);
    }
    return allMatches;
  }, [scope, filteredMatches, allMatches]);

  const previewText = useMemo(() => {
    return formatMatchList(selectedMatches, format);
  }, [selectedMatches, format]);

  const totalCombinedOdds = useMemo(() => {
    let odds = 1;
    selectedMatches.forEach(m => { odds *= m.tacticalAnalysis.odds; });
    return odds;
  }, [selectedMatches]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    const success = await copyTextToClipboard(previewText);
    if (success) {
      setIsCopied(true);
      onShowToast(`Copied ${selectedMatches.length} games to clipboard in ${format.replace('_', ' ')} format!`);
      setTimeout(() => setIsCopied(false), 2500);
    } else {
      onShowToast('Failed to copy to clipboard.');
    }
  };

  const handleDownload = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    let extension = 'txt';
    let mimeType = 'text/plain';

    if (format === 'csv') {
      extension = 'csv';
      mimeType = 'text/csv';
    } else if (format === 'markdown') {
      extension = 'md';
      mimeType = 'text/markdown';
    } else if (format === 'json') {
      extension = 'json';
      mimeType = 'application/json';
    }

    const filename = `tacticslip_games_${scope}_${timestamp}.${extension}`;
    downloadTextAsFile(previewText, filename, mimeType);
    onShowToast(`Downloaded ${filename}!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Copy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white flex items-center space-x-2">
                <span>Copy & Export Fixtures</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  {selectedMatches.length} Games
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Copy formatted match predictions, tips, odds, and lineups for notes, chat, or betting apps.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Scope Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              1. Select Match Range
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setScope('filtered')}
                className={`flex flex-col p-3 rounded-xl border text-left transition ${
                  scope === 'filtered'
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="text-xs font-bold text-white flex items-center justify-between">
                  <span>Filtered Matches</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    {filteredMatches.length}
                  </span>
                </span>
                <span className="text-[11px] text-slate-400 mt-1">
                  Active league / date / search filters
                </span>
              </button>

              <button
                type="button"
                onClick={() => setScope('all')}
                className={`flex flex-col p-3 rounded-xl border text-left transition ${
                  scope === 'all'
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="text-xs font-bold text-white flex items-center justify-between">
                  <span>All Daily Slate</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    {allMatches.length}
                  </span>
                </span>
                <span className="text-[11px] text-slate-400 mt-1">
                  Complete 30 fixtures across all leagues
                </span>
              </button>

              <button
                type="button"
                onClick={() => setScope('bankers')}
                className={`flex flex-col p-3 rounded-xl border text-left transition ${
                  scope === 'bankers'
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="text-xs font-bold text-white flex items-center justify-between">
                  <span>High-Confidence Bankers</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    {allMatches.filter(m => m.tacticalAnalysis.confidenceScore >= 80).length}
                  </span>
                </span>
                <span className="text-[11px] text-slate-400 mt-1">
                  Picks with &ge; 80% tactical confidence
                </span>
              </button>
            </div>
          </div>

          {/* Format Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              2. Select Export Format
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">
              <button
                type="button"
                onClick={() => setFormat('teams_and_both_predictions_only')}
                className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 text-center transition ${
                  format === 'teams_and_both_predictions_only'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold shadow-sm shadow-emerald-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-xs">Teams & Both Picks Only</span>
              </button>

              <button
                type="button"
                onClick={() => setFormat('teams_and_both_predictions_compact')}
                className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 text-center transition ${
                  format === 'teams_and_both_predictions_compact'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold shadow-sm shadow-emerald-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <ListOrdered className="w-4 h-4 text-emerald-400" />
                <span className="text-xs">Single-Line Compact</span>
              </button>

              <button
                type="button"
                onClick={() => setFormat('simple_slip')}
                className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 text-center transition ${
                  format === 'simple_slip'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <ListOrdered className="w-4 h-4 text-sky-400" />
                <span className="text-xs">Bet Slip w/ Odds</span>
              </button>

              <button
                type="button"
                onClick={() => setFormat('detailed')}
                className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 text-center transition ${
                  format === 'detailed'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <FileText className="w-4 h-4 text-purple-400" />
                <span className="text-xs">Full Tactical Breakdown</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFormat('csv')}
                className={`p-2 rounded-xl border flex items-center justify-center space-x-2 text-center transition ${
                  format === 'csv'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs">CSV / Excel</span>
              </button>

              <button
                type="button"
                onClick={() => setFormat('markdown')}
                className={`p-2 rounded-xl border flex items-center justify-center space-x-2 text-center transition ${
                  format === 'markdown'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Table className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-xs">Markdown</span>
              </button>

              <button
                type="button"
                onClick={() => setFormat('json')}
                className={`p-2 rounded-xl border flex items-center justify-center space-x-2 text-center transition ${
                  format === 'json'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-teal-400" />
                <span className="text-xs">JSON</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
            <div className="flex items-center space-x-3 text-slate-300">
              <span>Games: <strong className="text-white">{selectedMatches.length}</strong></span>
              <span>•</span>
              <span>Cumulative Multiplier: <strong className="text-emerald-400 font-mono">{totalCombinedOdds > 1000000 ? '999,999+x' : `${totalCombinedOdds.toFixed(2)}x`}</strong></span>
            </div>
            <span className="text-slate-400 text-[11px]">Ready for copy or instant download</span>
          </div>

          {/* Live Preview Window */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
              <span>Preview Content</span>
              <span className="font-mono text-[11px] text-slate-500">{previewText.length} characters</span>
            </div>
            <div className="relative">
              <pre className="w-full h-52 sm:h-64 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono overflow-y-auto whitespace-pre-wrap leading-relaxed select-all">
                {previewText}
              </pre>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-slate-800 bg-slate-900/90">
          <div className="text-xs text-slate-400 flex items-center space-x-2 w-full sm:w-auto">
            {isCopied && (
              <span className="text-emerald-400 font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4 inline" />
                <span>Copied to clipboard!</span>
              </span>
            )}
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={handleDownload}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 flex items-center space-x-2 transition"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </button>

            <button
              type="button"
              id="btn-modal-copy-clipboard"
              onClick={handleCopy}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black shadow-lg shadow-emerald-500/20 flex items-center space-x-2 transition active:scale-95"
            >
              {isCopied ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy {selectedMatches.length} Games</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
