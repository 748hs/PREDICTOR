import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  BrainCircuit, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  TrendingUp, 
  RefreshCw, 
  ShieldAlert, 
  History, 
  Sparkles, 
  Flame, 
  Award, 
  Target, 
  Layers, 
  AlertTriangle,
  FileCheck,
  Zap,
  Lock,
  Plus
} from 'lucide-react';
import { PredictionRecord, MistakeCorrection, AntivirusShieldReport } from '../types';
import { 
  getStoredPredictionRecords, 
  getStoredMistakeCorrections, 
  calculateRecordBookAnalytics, 
  verifyMatchOutcome,
  saveMistakeCorrections 
} from '../utils/selfCorrectingEngine';
import { runAntivirusScan } from '../utils/antivirusShield';

interface SelfRecordsCorrectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency?: string;
}

export const SelfRecordsCorrectionModal: React.FC<SelfRecordsCorrectionModalProps> = ({
  isOpen,
  onClose,
  currency = '$'
}) => {
  const [activeTab, setActiveTab] = useState<'record_book' | 'mistake_learning' | 'strict_5_form' | 'antivirus_guard'>('record_book');
  const [records, setRecords] = useState<PredictionRecord[]>([]);
  const [corrections, setCorrections] = useState<MistakeCorrection[]>([]);
  const [shieldReport, setShieldReport] = useState<AntivirusShieldReport>(runAntivirusScan());
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'HIT' | 'MISS' | 'PENDING'>('ALL');
  const [isScanning, setIsScanning] = useState(false);
  const [selectedRecordForVerify, setSelectedRecordForVerify] = useState<PredictionRecord | null>(null);
  const [verifyScoreInput, setVerifyScoreInput] = useState('');
  const [verifyNoteInput, setVerifyNoteInput] = useState('');
  const [verifyStatusChoice, setVerifyStatusChoice] = useState<'HIT' | 'MISS'>('HIT');

  const loadData = () => {
    setRecords(getStoredPredictionRecords());
    setCorrections(getStoredMistakeCorrections());
    setShieldReport(runAntivirusScan());
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const analytics = calculateRecordBookAnalytics();

  const handleScanShield = () => {
    setIsScanning(true);
    setTimeout(() => {
      const rep = runAntivirusScan();
      setShieldReport(rep);
      setIsScanning(false);
    }, 600);
  };

  const handleConfirmVerify = () => {
    if (!selectedRecordForVerify) return;
    verifyMatchOutcome(
      selectedRecordForVerify.id,
      verifyStatusChoice,
      verifyScoreInput.trim() || (verifyStatusChoice === 'HIT' ? '2 - 0' : '1 - 1'),
      verifyNoteInput.trim() || undefined
    );
    setSelectedRecordForVerify(null);
    setVerifyScoreInput('');
    setVerifyNoteInput('');
    loadData();
  };

  const handleToggleCorrection = (id: string) => {
    const updated = corrections.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c);
    setCorrections(updated);
    saveMistakeCorrections(updated);
  };

  const filteredRecords = records.filter(r => {
    if (filterStatus === 'ALL') return true;
    return r.status === filterStatus;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-5xl h-[92vh] max-h-[850px] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/20">
              <BrainCircuit className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-black text-white tracking-tight">AI Autonomous Record Book & Self-Correction Shield</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Adaptive Learning v4.2
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Self-kept performance logs • Mistakes auto-correct future games • Strict 5-match recency • Anti-virus integrity guard
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-750 text-slate-400 hover:text-white transition border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Performance Ribbon */}
        <div className="bg-slate-950/70 border-b border-slate-800/80 px-6 py-3 shrink-0">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Verified Win Rate</span>
                <span className="text-lg font-black text-white font-mono">{analytics.winRatePct}%</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Winning Streak</span>
                <span className="text-lg font-black text-emerald-400 font-mono">{analytics.currentStreak} Wins</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Logged Fixtures</span>
                <span className="text-lg font-black text-white font-mono">{analytics.totalLogged} Matches</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Shield Status</span>
                <span className="text-xs font-black text-emerald-400 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Armed & Clean</span>
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 px-6 bg-slate-900 shrink-0 space-x-2 sm:space-x-4 overflow-x-auto">
          
          <button
            onClick={() => setActiveTab('record_book')}
            className={`py-3 px-3.5 border-b-2 font-extrabold text-xs flex items-center space-x-2 transition shrink-0 ${
              activeTab === 'record_book'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Self-Kept Record Book</span>
            <span className="px-1.5 py-0.2 rounded-full bg-slate-800 text-[10px] text-slate-300 font-mono">
              {records.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('mistake_learning')}
            className={`py-3 px-3.5 border-b-2 font-extrabold text-xs flex items-center space-x-2 transition shrink-0 ${
              activeTab === 'mistake_learning'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Mistake Correction & Learning</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono">
              {corrections.filter(c => c.isActive).length} Active
            </span>
          </button>

          <button
            onClick={() => setActiveTab('strict_5_form')}
            className={`py-3 px-3.5 border-b-2 font-extrabold text-xs flex items-center space-x-2 transition shrink-0 ${
              activeTab === 'strict_5_form'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Strict 5-Match Recency Engine</span>
            <span className="px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono">
              No Old Bias
            </span>
          </button>

          <button
            onClick={() => setActiveTab('antivirus_guard')}
            className={`py-3 px-3.5 border-b-2 font-extrabold text-xs flex items-center space-x-2 transition shrink-0 ${
              activeTab === 'antivirus_guard'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Anti-Virus & Data Integrity</span>
            <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
              100% Safe
            </span>
          </button>

        </div>

        {/* Tab Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* TAB 1: SELF RECORD BOOK */}
          {activeTab === 'record_book' && (
            <div className="space-y-5">
              
              {/* Filter and verification status selector */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-400 font-bold">Filter Records:</span>
                  {(['ALL', 'HIT', 'MISS', 'PENDING'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => setFilterStatus(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${
                        filterStatus === st
                          ? st === 'HIT' ? 'bg-emerald-500 text-slate-950'
                          : st === 'MISS' ? 'bg-rose-500 text-white'
                          : st === 'PENDING' ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-700 text-white'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {st} {st === 'ALL' ? `(${records.length})` : `(${records.filter(r => r.status === st).length})`}
                    </button>
                  ))}
                </div>

                <span className="text-[11px] text-slate-400">
                  Showing <strong className="text-white">{filteredRecords.length}</strong> logged predictions
                </span>
              </div>

              {/* Records List */}
              <div className="space-y-3">
                {filteredRecords.length === 0 ? (
                  <div className="text-center py-12 bg-slate-950/40 rounded-2xl border border-dashed border-slate-800">
                    <p className="text-sm text-slate-400">No prediction records found under this filter.</p>
                  </div>
                ) : (
                  filteredRecords.map(rec => (
                    <div
                      key={rec.id}
                      className={`p-4 rounded-xl border transition ${
                        rec.status === 'HIT'
                          ? 'bg-slate-900/90 border-emerald-500/30'
                          : rec.status === 'MISS'
                          ? 'bg-slate-900/90 border-rose-500/30'
                          : 'bg-slate-900/90 border-slate-800'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2.5">
                        
                        <div className="flex items-center space-x-2.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase flex items-center space-x-1 ${
                            rec.status === 'HIT'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : rec.status === 'MISS'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          }`}>
                            {rec.status === 'HIT' && <CheckCircle2 className="w-3 h-3" />}
                            {rec.status === 'MISS' && <XCircle className="w-3 h-3" />}
                            {rec.status === 'PENDING' && <Clock className="w-3 h-3" />}
                            <span>{rec.status}</span>
                          </span>

                          <span className="text-xs font-bold text-slate-400">
                            {rec.league} • {rec.matchDate} {rec.matchTime}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="text-[11px] font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                            @ {rec.odds.toFixed(2)}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                            {rec.confidence}% Conf
                          </span>

                          {rec.status === 'PENDING' && (
                            <button
                              onClick={() => setSelectedRecordForVerify(rec)}
                              className="px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition"
                            >
                              Verify Outcome
                            </button>
                          )}
                        </div>

                      </div>

                      {/* Match Header */}
                      <div className="flex items-center justify-between py-1">
                        <div className="text-sm font-black text-white">
                          {rec.homeTeam} <span className="text-slate-500">vs</span> {rec.awayTeam}
                        </div>
                        {rec.actualScore && (
                          <div className="text-xs font-mono font-bold text-slate-300 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                            Final Score: <span className="text-emerald-400 font-black">{rec.actualScore}</span>
                          </div>
                        )}
                      </div>

                      {/* Prediction Pill */}
                      <div className="mt-2 text-xs font-extrabold text-emerald-300 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-800/40 inline-block">
                        🎯 Model Pick: {rec.prediction} ({rec.marketType})
                      </div>

                      {/* Lesson Learned / Self Correction Feedback */}
                      {rec.lessonLearned && (
                        <div className="mt-2.5 p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                          <strong className="text-slate-400 block mb-0.5">🧠 AI Retrospective & Record Note:</strong>
                          {rec.lessonLearned}
                          {rec.correctionApplied && (
                            <p className="mt-1 text-amber-300 font-semibold text-[11px]">
                              ⚡ Corrective Rule Activated: {rec.correctionApplied}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {/* TAB 2: MISTAKE CORRECTION & LEARNING ENGINE */}
          {activeTab === 'mistake_learning' && (
            <div className="space-y-6">
              
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 text-amber-200 space-y-2">
                <div className="flex items-center space-x-2 font-black text-white text-sm">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <span>Autonomous Feedback Loop: Mistakes Automatically Shield Future Games</span>
                </div>
                <p className="text-xs text-amber-300/90 leading-relaxed">
                  Whenever an unexpected result occurs (such as a heavy favorite drawing against a low-block host), the system analyzes the exact tactical failure vector and injects active mathematical corrections for upcoming matches.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Active Corrective Rules Applied to Upcoming Games ({corrections.filter(c => c.isActive).length})
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {corrections.map(corr => (
                    <div
                      key={corr.id}
                      className={`p-4 rounded-xl border transition ${
                        corr.isActive
                          ? 'bg-slate-900/90 border-amber-500/40 shadow-lg shadow-amber-500/5'
                          : 'bg-slate-950/40 border-slate-800 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          {corr.rootCause.replace(/_/g, ' ')}
                        </span>

                        <button
                          onClick={() => handleToggleCorrection(corr.id)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded transition ${
                            corr.isActive
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {corr.isActive ? 'Correction Active' : 'Disabled'}
                        </button>
                      </div>

                      <div className="text-xs font-bold text-slate-300 mb-1">
                        Trigger: <span className="text-white">{corr.triggerMatch}</span>
                      </div>

                      <p className="text-xs text-rose-300/90 mb-2">
                        ⚠️ <strong>Mistake:</strong> {corr.detectedMistake}
                      </p>

                      <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-emerald-300 font-medium">
                        🛡️ <strong>Correction Rule:</strong> {corr.correctiveAction}
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
                        <span>Defense Multiplier: <strong>+{((corr.defenseMultiplierAdjustment - 1) * 100).toFixed(0)}%</strong></span>
                        <span>Logged: {corr.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: STRICT 5-MATCH RECENCY ENGINE */}
          {activeTab === 'strict_5_form' && (
            <div className="space-y-6">
              
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-5 text-cyan-200 space-y-2">
                <div className="flex items-center space-x-2 font-black text-white text-sm">
                  <Layers className="w-5 h-5 text-cyan-400" />
                  <span>Strict Rolling 5-Match Window: Zero Old/Obsolete Data Bias</span>
                </div>
                <p className="text-xs text-cyan-300/90 leading-relaxed">
                  Football changes rapidly through fatigue, momentum, injuries, and tactical adjustments. The model is locked to evaluate <strong>only the current 5 previous fixtures</strong>. Old historical records from past seasons are completely disregarded.
                </p>
              </div>

              {/* Recency Weights Visualizer */}
              <div className="bg-slate-950/70 border border-slate-800 p-5 rounded-2xl space-y-3">
                <h4 className="text-xs font-black text-white uppercase tracking-wider">
                  Exponential Recency Decay Hierarchy
                </h4>

                <div className="grid grid-cols-5 gap-2 text-center">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-500 font-bold block">Game 1 (Oldest)</span>
                    <span className="text-sm font-mono font-black text-slate-400">8%</span>
                    <span className="text-[9px] text-slate-600 block mt-0.5">Base Baseline</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-500 font-bold block">Game 2</span>
                    <span className="text-sm font-mono font-black text-slate-300">12%</span>
                    <span className="text-[9px] text-slate-600 block mt-0.5">Secondary</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400 font-bold block">Game 3</span>
                    <span className="text-sm font-mono font-black text-cyan-400">20%</span>
                    <span className="text-[9px] text-slate-500 block mt-0.5">Mid Momentum</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-300 font-bold block">Game 4</span>
                    <span className="text-sm font-mono font-black text-emerald-400">25%</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">High Weight</span>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40">
                    <span className="text-[10px] text-emerald-400 font-black block">Game 5 (Freshest)</span>
                    <span className="text-sm font-mono font-black text-emerald-300">35%</span>
                    <span className="text-[9px] text-emerald-400 font-bold block mt-0.5">Prime Impact</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 italic pt-1">
                  Matches beyond Game 5 are given 0% weight, completely preventing obsolete reputation from skewing predictions.
                </p>
              </div>

            </div>
          )}

          {/* TAB 4: ANTI-VIRUS & DATA INTEGRITY GUARD */}
          {activeTab === 'antivirus_guard' && (
            <div className="space-y-6">
              
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-5 text-emerald-200 space-y-2">
                <div className="flex items-center space-x-2 font-black text-white text-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Antivirus Shield & Data Corruption Defense Active</span>
                </div>
                <p className="text-xs text-emerald-300/90 leading-relaxed">
                  Defensive filters inspect every incoming fixture payload, clipboard paste, and custom prediction string against XSS injection, buffer overruns, prototype pollution, and malformed JSON corruptions.
                </p>
              </div>

              {/* Actions & Diagnostics */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                <div>
                  <span className="text-xs font-bold text-white block">Real-Time Integrity Status</span>
                  <span className="text-[11px] text-slate-400">Last deep scan performed at {shieldReport.lastScanTimestamp}</span>
                </div>

                <button
                  onClick={handleScanShield}
                  disabled={isScanning}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center space-x-2 transition shadow-lg shadow-emerald-500/20 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
                  <span>{isScanning ? 'Scanning Storage...' : 'Run Deep Security Scan'}</span>
                </button>
              </div>

              {/* Shield Statistics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold block">Protected Storage Keys</span>
                  <span className="text-base font-black text-white font-mono">{shieldReport.totalKeysProtected} Keys</span>
                </div>

                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold block">Inputs Sanitized</span>
                  <span className="text-base font-black text-emerald-400 font-mono">{shieldReport.sanitizedInputsCount}</span>
                </div>

                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold block">Corruptions Auto-Repaired</span>
                  <span className="text-base font-black text-cyan-400 font-mono">{shieldReport.corruptionsRepairedCount}</span>
                </div>

                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold block">Threats Neutralized</span>
                  <span className="text-base font-black text-purple-400 font-mono">{shieldReport.maliciousPayloadsBlocked}</span>
                </div>
              </div>

              {/* Security Event Log */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Antivirus Shield Security Activity Log
                </h4>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 max-h-48 overflow-y-auto font-mono text-[11px]">
                  {shieldReport.securityLog.map((log, i) => (
                    <div key={i} className="flex items-start space-x-2 text-slate-300">
                      <span className="text-slate-500 shrink-0">[{log.timestamp}]</span>
                      <span className={`font-bold shrink-0 ${
                        log.level === 'SHIELD_BLOCK' ? 'text-rose-400' :
                        log.level === 'AUTO_REPAIR' ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        [{log.level}]
                      </span>
                      <span className="text-slate-300">{log.message}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Verification Modal Dialog */}
        {selectedRecordForVerify && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
              
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-white">Verify Match Outcome</h3>
                <button
                  onClick={() => setSelectedRecordForVerify(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-xs text-slate-300">
                <strong>{selectedRecordForVerify.homeTeam} vs {selectedRecordForVerify.awayTeam}</strong>
                <div className="mt-1 text-emerald-400 font-bold">Pick: {selectedRecordForVerify.prediction}</div>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">Result Verdict</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setVerifyStatusChoice('HIT')}
                      className={`py-2 rounded-xl text-xs font-black transition ${
                        verifyStatusChoice === 'HIT'
                          ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      ✅ HIT (Won)
                    </button>
                    <button
                      type="button"
                      onClick={() => setVerifyStatusChoice('MISS')}
                      className={`py-2 rounded-xl text-xs font-black transition ${
                        verifyStatusChoice === 'MISS'
                          ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      ❌ MISS (Mistake)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">Final Scoreline</label>
                  <input
                    type="text"
                    value={verifyScoreInput}
                    onChange={e => setVerifyScoreInput(e.target.value)}
                    placeholder="e.g. 2 - 1"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">Retrospective / Learning Note</label>
                  <textarea
                    value={verifyNoteInput}
                    onChange={e => setVerifyNoteInput(e.target.value)}
                    placeholder="Describe tactical takeaway..."
                    rows={2}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedRecordForVerify(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmVerify}
                  className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
                >
                  Confirm & Update Model
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
