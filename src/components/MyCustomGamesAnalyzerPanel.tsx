import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Sparkles, 
  Zap, 
  Copy, 
  Check, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Shield, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Filter, 
  FileText, 
  Download, 
  RefreshCw, 
  X, 
  ChevronDown, 
  ChevronUp,
  Flame,
  Award,
  Layers,
  Brain,
  Star,
  BookmarkPlus
} from 'lucide-react';
import { CustomUserGame, CustomGameAnalysis, BetSelection } from '../types';
import { 
  analyzeCustomGame, 
  parseRawGamesTextToCustomGames, 
  convertCustomGameToBetSelection, 
  saveCustomGamesToStorage, 
  getInitialCustomGamesList 
} from '../utils/customGamesAnalyzerEngine';
import { getDailyDates, formatMatchDate } from '../data/fixturesData';
import { INITIAL_USER_PREDICTIONS } from '../data/userPredictionsData';
import { 
  getBestTeamsWinningMemory, 
  getAll87TrackedMatchesList, 
  saveUnexpectedWinnerToMemory, 
  removeUnexpectedWinnerFromMemory,
  BestWinningTeamRecord,
  COMPLETE_TRACKED_MATCHES_RAW_LIST
} from '../utils/bestTeamsMemoryTracker';

interface MyCustomGamesAnalyzerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSelection: (selection: BetSelection) => void;
  onAddMultipleSelections?: (selections: BetSelection[]) => void;
  currency?: string;
  activeSelections?: BetSelection[];
  onOpenBetSlip?: () => void;
}

export const MyCustomGamesAnalyzerPanel: React.FC<MyCustomGamesAnalyzerPanelProps> = ({
  isOpen,
  onClose,
  onAddSelection,
  onAddMultipleSelections,
  currency = 'USD',
  activeSelections = [],
  onOpenBetSlip
}) => {
  const dates = useMemo(() => getDailyDates(), []);

  // Active view tab in hub
  const [activeHubTab, setActiveHubTab] = useState<'ALL_MATCHES' | 'BEST_TEAMS_MEMORY'>('ALL_MATCHES');

  // Custom games list state (persisted)
  const [games, setGames] = useState<CustomUserGame[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('tacticslip_custom_user_games_list_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch (e) {}
    }
    return getAll87TrackedMatchesList();
  });

  // Best teams memory bank state
  const [memoryRecords, setMemoryRecords] = useState<BestWinningTeamRecord[]>(() => getBestTeamsWinningMemory());
  const [memorySearch, setMemorySearch] = useState<string>('');
  const [memoryCategoryFilter, setMemoryCategoryFilter] = useState<'ALL' | 'ELITE' | 'AWAY_SHIELD' | 'SURGE' | 'LIVE_SAVED'>('ALL');

  // Unexpected winner logging state
  const [isRecordWinnerOpen, setIsRecordWinnerOpen] = useState<boolean>(false);
  const [logWinnerTeam, setLogWinnerTeam] = useState<string>('');
  const [logWinnerOpponent, setLogWinnerOpponent] = useState<string>('');
  const [logWinnerScore, setLogWinnerScore] = useState<string>('1 - 0');
  const [logWinnerLeague, setLogWinnerLeague] = useState<string>('Tracked League');
  const [logWinnerNotes, setLogWinnerNotes] = useState<string>('Unexpected victory - retained in team memory bank');

  // UI state
  const [isAddFormOpen, setIsAddFormOpen] = useState<boolean>(false);
  const [isBulkPasteOpen, setIsBulkPasteOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [agreementFilter, setAgreementFilter] = useState<'ALL' | 'AGREED' | 'DIVERGENT' | 'HIGH_VALUE'>('ALL');
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>('ALL');
  const [isAnalyzingAll, setIsAnalyzingAll] = useState<boolean>(false);
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  // Single game form inputs
  const [formHomeTeam, setFormHomeTeam] = useState<string>('');
  const [formAwayTeam, setFormAwayTeam] = useState<string>('');
  const [formLeague, setFormLeague] = useState<string>('Trendyol Süper Lig');
  const [formDate, setFormDate] = useState<string>(dates.day4);
  const [formTime, setFormTime] = useState<string>('19:00');
  const [formUserPick, setFormUserPick] = useState<string>('');
  const [formNotes, setFormNotes] = useState<string>('');
  const [editingGameId, setEditingGameId] = useState<string | null>(null);

  // Bulk text state
  const [bulkText, setBulkText] = useState<string>(
`Galatasaray vs Göztepe - Over 2.5 Goals
Samsunspor vs Fenerbahçe - Double Chance X2 & Over 1.5
Manchester United vs Ipswich Town - Man United Win & Over 1.5
Real Madrid vs Málaga - Real Madrid Win & Over 2.5
1. FC Köln vs Hoffenheim - Both Teams to Score (BTTS)
Asteras Tripolis vs Olympiacos - Double Chance X2 & Over 1.5
Celtic vs Falkirk - Celtic Win & Over 2.5
Elversberg vs Bayer Leverkusen - Leverkusen Win & Over 1.5`
  );

  // Sync to storage on change
  const updateGamesList = (newList: CustomUserGame[]) => {
    setGames(newList);
    saveCustomGamesToStorage(newList);
  };

  // Trigger temporary notification
  const triggerCopyNotice = (msg: string) => {
    setCopiedNotification(msg);
    setTimeout(() => {
      setCopiedNotification(null);
    }, 2800);
  };

  // Add / Edit Single Game
  const handleSaveSingleGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formHomeTeam.trim() || !formAwayTeam.trim()) {
      alert('Please provide both Home Team and Away Team names.');
      return;
    }

    const gameToSave: CustomUserGame = {
      id: editingGameId || `custom-game-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      homeTeam: formHomeTeam.trim(),
      awayTeam: formAwayTeam.trim(),
      league: formLeague.trim() || 'Global League',
      matchDate: formDate || dates.day4,
      matchTime: formTime || '19:00',
      userPredictionText: formUserPick.trim() || undefined,
      notes: formNotes.trim() || undefined,
      addedAt: new Date().toISOString()
    };

    // Run instant analysis
    gameToSave.analysis = analyzeCustomGame(gameToSave);

    let updated: CustomUserGame[];
    if (editingGameId) {
      updated = games.map(g => (g.id === editingGameId ? gameToSave : g));
      triggerCopyNotice(`Updated analysis for ${gameToSave.homeTeam} vs ${gameToSave.awayTeam}`);
    } else {
      updated = [gameToSave, ...games];
      triggerCopyNotice(`Analyzed & added ${gameToSave.homeTeam} vs ${gameToSave.awayTeam}`);
    }

    updateGamesList(updated);
    // Reset form
    setFormHomeTeam('');
    setFormAwayTeam('');
    setFormUserPick('');
    setFormNotes('');
    setEditingGameId(null);
    setIsAddFormOpen(false);
  };

  // Start Editing
  const handleStartEdit = (game: CustomUserGame) => {
    setEditingGameId(game.id);
    setFormHomeTeam(game.homeTeam);
    setFormAwayTeam(game.awayTeam);
    setFormLeague(game.league);
    setFormDate(game.matchDate);
    setFormTime(game.matchTime);
    setFormUserPick(game.userPredictionText || '');
    setFormNotes(game.notes || '');
    setIsAddFormOpen(true);
  };

  // Delete Single Game
  const handleDeleteGame = (id: string) => {
    const updated = games.filter(g => g.id !== id);
    updateGamesList(updated);
    triggerCopyNotice('Match removed from analysis list');
  };

  // Parse Bulk Text
  const handleParseBulkText = () => {
    if (!bulkText.trim()) return;
    const parsed = parseRawGamesTextToCustomGames(bulkText, dates.day4);
    if (parsed.length === 0) {
      alert('Could not parse any valid match lines. Check the format and try again.');
      return;
    }
    const combined = [...parsed, ...games];
    updateGamesList(combined);
    setIsBulkPasteOpen(false);
    triggerCopyNotice(`Parsed & analyzed ${parsed.length} matches!`);
  };

  // Re-Analyze Single Game
  const handleReanalyzeGame = async (gameId: string) => {
    const target = games.find(g => g.id === gameId);
    if (!target) return;

    // Set analyzing state
    setGames(prev => prev.map(g => (g.id === gameId ? { ...g, isAnalyzing: true } : g)));

    // Run tactical engine
    setTimeout(() => {
      const freshAnalysis = analyzeCustomGame(target);
      const updated = games.map(g =>
        g.id === gameId ? { ...g, analysis: freshAnalysis, isAnalyzing: false } : g
      );
      updateGamesList(updated);
      triggerCopyNotice(`Tactical model refreshed for ${target.homeTeam} vs ${target.awayTeam}`);
    }, 400);
  };

  // Analyze All Unanalyzed or Re-evaluate all
  const handleAnalyzeAll = () => {
    setIsAnalyzingAll(true);
    setTimeout(() => {
      const updated = games.map(g => ({
        ...g,
        analysis: analyzeCustomGame(g),
        isAnalyzing: false
      }));
      updateGamesList(updated);
      setIsAnalyzingAll(false);
      triggerCopyNotice(`Completed deep tactical analysis across all ${updated.length} matches!`);
    }, 600);
  };

  // Load All 87+ Tracked Matches into Custom Panel
  const handleLoadAll87Matches = () => {
    const list = getAll87TrackedMatchesList();
    updateGamesList(list);
    setMemoryRecords(getBestTeamsWinningMemory());
    triggerCopyNotice(`Loaded and analyzed all ${list.length} tracked matches (50 weekend + 37 new Aug 29/30)!`);
  };

  // Load Only the 37 New Matches (Aug 29 & 30)
  const handleLoad37NewMatches = () => {
    const list: CustomUserGame[] = COMPLETE_TRACKED_MATCHES_RAW_LIST.map((m, idx) => {
      const game: CustomUserGame = {
        id: `tracked-new-37-${idx}`,
        homeTeam: m.home,
        awayTeam: m.away,
        league: m.league,
        matchDate: m.date === '29 Aug' ? '2026-08-29' : '2026-08-30',
        matchTime: m.time,
        userPredictionText: `${m.home} vs ${m.away} (${m.date} ${m.time})`,
        notes: `${m.country} • Scheduled ${m.date} at ${m.time}`,
        addedAt: new Date().toISOString()
      };
      game.analysis = analyzeCustomGame(game);
      return game;
    });

    updateGamesList(list);
    triggerCopyNotice(`Loaded and analyzed all 37 new matches for Aug 29 & 30!`);
  };

  // Load All 50 Uploaded Weekend Matches into Custom Panel
  const handleLoad50WeekendMatches = () => {
    const list: CustomUserGame[] = INITIAL_USER_PREDICTIONS.map((pred, idx) => {
      const game: CustomUserGame = {
        id: `weekend-pred-${pred.matchKey}-${idx}`,
        homeTeam: pred.homeTeam,
        awayTeam: pred.awayTeam,
        league: pred.leagueGuess || 'Weekend Schedule',
        matchDate: dates.day4, // Weekend
        matchTime: `${14 + (idx % 8)}:${idx % 2 === 0 ? '00' : '30'}`,
        userPredictionText: pred.userPredictionText,
        notes: pred.statusNote,
        addedAt: new Date().toISOString()
      };
      game.analysis = analyzeCustomGame(game);
      return game;
    });

    updateGamesList(list);
    triggerCopyNotice(`Loaded and analyzed full 50 weekend matches!`);
  };

  // Record Unexpected Live Match Winner into Memory Bank
  const handleSaveUnexpectedWinner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logWinnerTeam.trim() || !logWinnerOpponent.trim()) {
      alert('Please provide both winning team and opponent names.');
      return;
    }

    saveUnexpectedWinnerToMemory(
      logWinnerTeam.trim(),
      logWinnerOpponent.trim(),
      logWinnerScore.trim() || '1 - 0',
      logWinnerLeague.trim() || 'Tracked League',
      logWinnerNotes.trim() || 'Saved live match victory to memory bank'
    );

    setMemoryRecords(getBestTeamsWinningMemory());
    setIsRecordWinnerOpen(false);
    setLogWinnerTeam('');
    setLogWinnerOpponent('');
    triggerCopyNotice(`💾 Saved ${logWinnerTeam} into the Best Winning Teams Memory Bank!`);
  };

  // Clear all
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your custom match list?')) {
      updateGamesList([]);
      triggerCopyNotice('List cleared.');
    }
  };

  // Export all top picks to active bet slip
  const handleAddAllTopPicksToSlip = () => {
    if (games.length === 0) return;
    const selections = games.map(g => convertCustomGameToBetSelection(g, 'primary'));
    if (onAddMultipleSelections) {
      onAddMultipleSelections(selections);
    } else {
      selections.forEach(s => onAddSelection(s));
    }
    triggerCopyNotice(`Added ${selections.length} AI tactical picks to your Bet Slip!`);
  };

  // Add memory record to bet slip
  const handleAddMemoryRecordToSlip = (rec: BestWinningTeamRecord) => {
    const sel: BetSelection = {
      id: `mem-slip-${rec.id}`,
      matchId: rec.id,
      homeTeam: rec.isHome ? rec.teamName : rec.opponent,
      awayTeam: rec.isHome ? rec.opponent : rec.teamName,
      league: rec.league,
      matchDate: rec.matchDate,
      matchTime: rec.matchTime,
      gender: 'men',
      marketType: rec.category === 'ELITE_WIN_ANCHOR' ? 'Match Winner & Over 1.5' : rec.category === 'ZERO_RISK_AWAY_SHIELD' ? 'Double Chance & Over 1.5' : 'Double Chance & Goals',
      selection: rec.recommendedBet,
      odds: rec.odds,
      probability: Math.round((1 / rec.odds) * 100),
      confidence: rec.confidenceScore,
      ruleType: 'DOUBLE_CHANCE_AWAY_OVER_15' as any,
      ruleTag: rec.category === 'ELITE_WIN_ANCHOR' ? 'BEST WIN ANCHOR' : rec.category === 'ZERO_RISK_AWAY_SHIELD' ? 'ZERO-RISK AWAY' : 'VALUE SURGE',
      reasoning: rec.tacticalVerdict
    };
    onAddSelection(sel);
    triggerCopyNotice(`Added ${rec.teamName} (${rec.recommendedBet}) to Bet Slip!`);
  };

  // Add all elite memory win picks to bet slip
  const handleAddAllEliteWinningPicks = () => {
    const eliteRecords = memoryRecords.filter(r => r.category === 'ELITE_WIN_ANCHOR' || r.category === 'ZERO_RISK_AWAY_SHIELD');
    if (eliteRecords.length === 0) return;

    const selections: BetSelection[] = eliteRecords.map(rec => ({
      id: `mem-slip-${rec.id}`,
      matchId: rec.id,
      homeTeam: rec.isHome ? rec.teamName : rec.opponent,
      awayTeam: rec.isHome ? rec.opponent : rec.teamName,
      league: rec.league,
      matchDate: rec.matchDate,
      matchTime: rec.matchTime,
      gender: 'men',
      marketType: rec.category === 'ELITE_WIN_ANCHOR' ? 'Match Winner & Over 1.5' : 'Double Chance & Over 1.5',
      selection: rec.recommendedBet,
      odds: rec.odds,
      probability: Math.round((1 / rec.odds) * 100),
      confidence: rec.confidenceScore,
      ruleType: 'DOUBLE_CHANCE_AWAY_OVER_15' as any,
      ruleTag: rec.category === 'ELITE_WIN_ANCHOR' ? 'BEST WIN ANCHOR' : 'ZERO-RISK AWAY',
      reasoning: rec.tacticalVerdict
    }));

    if (onAddMultipleSelections) {
      onAddMultipleSelections(selections);
    } else {
      selections.forEach(s => onAddSelection(s));
    }
    triggerCopyNotice(`Added ${selections.length} Elite Best-Winning Team Picks to Bet Slip!`);
  };

  // Copy full analysis report to clipboard
  const handleCopyAnalysisReport = () => {
    if (games.length === 0) return;

    let text = `⚽ TACTICSLIP • CUSTOM MATCHES ANALYSIS REPORT\n`;
    text += `📅 Evaluated on: ${new Date().toLocaleDateString()} | Matches: ${games.length}\n`;
    text += `════════════════════════════════════════════════\n\n`;

    games.forEach((g, idx) => {
      const an = g.analysis || analyzeCustomGame(g);
      text += `${idx + 1}. ${g.homeTeam} vs ${g.awayTeam} (${g.league})\n`;
      text += `   Kickoff: ${g.matchDate} at ${g.matchTime}\n`;
      if (g.userPredictionText) {
        text += `   🟡 User Pick: "${g.userPredictionText}"\n`;
        text += `   🎯 Model Verdict: ${an.userPickAgreement} - ${an.userPickVerdictNote}\n`;
      }
      text += `   🏆 Projected Score: ${an.projectedScore} (${an.expectedGoals} xG)\n`;
      text += `   📊 Win Probabilities: Home ${an.homeWinProb}% | Draw ${an.drawProb}% | Away ${an.awayWinProb}%\n`;
      text += `   🔥 Recommended Market: ${an.primaryBetRecommendation.market} -> ${an.primaryBetRecommendation.selection} (@ ${an.primaryBetRecommendation.odds.toFixed(2)}, Conf: ${an.primaryBetRecommendation.confidence}%)\n`;
      text += `   🛡️ Safe Alternative: ${an.secondarySafeBet.selection} (@ ${an.secondarySafeBet.odds.toFixed(2)})\n`;
      text += `   💡 Tactical Logic: ${an.primaryBetRecommendation.tacticalReason}\n\n`;
    });

    text += `════════════════════════════════════════════════\n`;
    text += `Generated with Soccer AI Tactical Rule Engine`;

    navigator.clipboard.writeText(text);
    triggerCopyNotice(`Copied full analysis report for ${games.length} matches to clipboard!`);
  };

  // Check if a selection is in slip
  const isSelectionInSlip = (selectionText: string) => {
    return activeSelections.some(s => s.selection.toLowerCase() === selectionText.toLowerCase());
  };

  // Filtered games
  const filteredGames = useMemo(() => {
    let list = [...games];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        g =>
          g.homeTeam.toLowerCase().includes(q) ||
          g.awayTeam.toLowerCase().includes(q) ||
          g.league.toLowerCase().includes(q) ||
          (g.userPredictionText && g.userPredictionText.toLowerCase().includes(q))
      );
    }

    // Agreement filter
    if (agreementFilter !== 'ALL') {
      list = list.filter(g => g.analysis?.userPickAgreement === agreementFilter);
    }

    // Date filter
    if (selectedDateFilter !== 'ALL') {
      list = list.filter(g => g.matchDate === selectedDateFilter);
    }

    return list;
  }, [games, searchQuery, agreementFilter, selectedDateFilter]);

  // Filtered Memory Records
  const filteredMemoryRecords = useMemo(() => {
    let list = [...memoryRecords];

    if (memorySearch.trim()) {
      const q = memorySearch.toLowerCase();
      list = list.filter(
        r =>
          r.teamName.toLowerCase().includes(q) ||
          r.opponent.toLowerCase().includes(q) ||
          r.league.toLowerCase().includes(q) ||
          r.country.toLowerCase().includes(q) ||
          r.recommendedBet.toLowerCase().includes(q)
      );
    }

    if (memoryCategoryFilter === 'ELITE') {
      list = list.filter(r => r.category === 'ELITE_WIN_ANCHOR');
    } else if (memoryCategoryFilter === 'AWAY_SHIELD') {
      list = list.filter(r => r.category === 'ZERO_RISK_AWAY_SHIELD');
    } else if (memoryCategoryFilter === 'SURGE') {
      list = list.filter(r => r.category === 'SURPRISE_VALUE_WINNER');
    } else if (memoryCategoryFilter === 'LIVE_SAVED') {
      list = list.filter(r => r.category === 'SAVED_LIVE_WINNER');
    }

    return list;
  }, [memoryRecords, memorySearch, memoryCategoryFilter]);

  // Overall Statistics
  const stats = useMemo(() => {
    const total = games.length;
    if (total === 0) return { total: 0, analyzed: 0, avgConfidence: 0, agreedCount: 0 };

    const analyzed = games.filter(g => g.analysis).length;
    const avgConfidence = Math.round(
      games.reduce((acc, g) => acc + (g.analysis?.primaryBetRecommendation?.confidence || 80), 0) / total
    );
    const agreedCount = games.filter(g => g.analysis?.userPickAgreement === 'AGREED').length;

    return { total, analyzed, avgConfidence, agreedCount };
  }, [games]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800/80 to-slate-900 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950 font-black">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                  Tactical Analysis & Best Teams Memory Hub
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-400 text-slate-950">
                  {games.length} Matches Tracked
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Automated xG models, scoreline projections & permanent memory bank for the best predicted winners
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {onOpenBetSlip && activeSelections.length > 0 && (
              <button
                type="button"
                onClick={onOpenBetSlip}
                className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40 text-xs font-bold transition"
              >
                <span>Slip:</span>
                <span className="font-mono bg-emerald-400 text-slate-950 px-1.5 py-0.2 rounded font-black">
                  {activeSelections.length}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Floating Notification Toast */}
        {copiedNotification && (
          <div className="bg-emerald-500 text-slate-950 px-4 py-2 text-xs font-bold text-center flex items-center justify-center space-x-2 animate-in fade-in slide-in-from-top-2 duration-150">
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{copiedNotification}</span>
          </div>
        )}

        {/* Top View Selector Tabs */}
        <div className="flex items-center justify-between px-4 pt-3 bg-slate-950 border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setActiveHubTab('ALL_MATCHES')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-xl text-xs font-black transition border-t border-x ${
                activeHubTab === 'ALL_MATCHES'
                  ? 'bg-slate-900 border-slate-700 text-amber-300 shadow-sm'
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>All Tracked Matches ({games.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveHubTab('BEST_TEAMS_MEMORY')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-xl text-xs font-black transition border-t border-x ${
                activeHubTab === 'BEST_TEAMS_MEMORY'
                  ? 'bg-slate-900 border-slate-700 text-emerald-300 shadow-sm'
                  : 'bg-transparent border-transparent text-slate-400 hover:text-emerald-400'
              }`}
            >
              <Brain className="w-4 h-4 text-emerald-400" />
              <span>🧠 Best Teams Memory Bank ({memoryRecords.length})</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ACTIVE
              </span>
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-2 pb-1.5">
            <span className="text-[11px] text-slate-400 font-bold">Quick Datasets:</span>
            <button
              type="button"
              onClick={handleLoadAll87Matches}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/30 transition"
              title="Load all 87+ matches (50 weekend + 37 new 29/30 Aug)"
            >
              All 87+ Tracked
            </button>
            <button
              type="button"
              onClick={handleLoad37NewMatches}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 border border-sky-500/30 transition"
              title="Load 37 new matches for Aug 29 & 30"
            >
              37 New (Aug 29/30)
            </button>
          </div>
        </div>

        {/* KPI Metrics Dashboard Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-950/60 border-b border-slate-800/80 text-xs shrink-0">
          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] uppercase font-bold text-slate-400">Total Matches Tracked</div>
            <div className="text-lg font-black text-white">{stats.total} Matches</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] uppercase font-bold text-emerald-400">Best Teams in Memory</div>
            <div className="text-lg font-black text-emerald-300">{memoryRecords.length} Teams Banked</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] uppercase font-bold text-amber-400">Avg Confidence</div>
            <div className="text-lg font-black text-amber-300">{stats.avgConfidence}% Rating</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] uppercase font-bold text-sky-400">Model Confirmed Picks</div>
            <div className="text-lg font-black text-sky-300">{stats.agreedCount} Agreed</div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="p-3 sm:p-4 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsAddFormOpen(!isAddFormOpen);
                setIsBulkPasteOpen(false);
                setIsRecordWinnerOpen(false);
                setEditingGameId(null);
              }}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition shadow-xs ${
                isAddFormOpen
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>{isAddFormOpen ? 'Close Add Form' : 'Add Single Match'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsBulkPasteOpen(!isBulkPasteOpen);
                setIsAddFormOpen(false);
                setIsRecordWinnerOpen(false);
              }}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                isBulkPasteOpen
                  ? 'bg-sky-400 text-slate-950'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Bulk Paste Matches</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsRecordWinnerOpen(!isRecordWinnerOpen);
                setIsAddFormOpen(false);
                setIsBulkPasteOpen(false);
              }}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                isRecordWinnerOpen
                  ? 'bg-emerald-400 text-slate-950'
                  : 'bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>Record Live Winner to Memory</span>
            </button>

            <button
              type="button"
              onClick={handleAnalyzeAll}
              disabled={isAnalyzingAll || games.length === 0}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 shadow-md shadow-emerald-500/20 transition disabled:opacity-50"
            >
              <Zap className={`w-4 h-4 fill-current ${isAnalyzingAll ? 'animate-bounce' : ''}`} />
              <span>{isAnalyzingAll ? 'Analyzing All...' : '⚡ Re-Analyze All'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAddAllEliteWinningPicks}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm transition"
              title="Add all Elite Best-Winning Team Picks into Bet Slip"
            >
              <Star className="w-4 h-4 fill-current" />
              <span>Add Best Winners to Slip</span>
            </button>

            <button
              type="button"
              onClick={handleAddAllTopPicksToSlip}
              disabled={games.length === 0}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 transition disabled:opacity-50"
              title="Add all primary tactical picks to your active Bet Slip"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Add All to Slip</span>
              <span className="sm:hidden">All to Slip</span>
            </button>

            <button
              type="button"
              onClick={handleCopyAnalysisReport}
              disabled={games.length === 0}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              title="Copy formatted analysis report to clipboard"
            >
              <Copy className="w-4 h-4 text-slate-400" />
              <span className="hidden md:inline">Copy Report</span>
            </button>

            <button
              type="button"
              onClick={handleLoadAll87Matches}
              className="flex items-center space-x-1 px-2.5 py-2 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-800 text-amber-300 border border-amber-500/30 transition"
              title="Load all 87+ tracked matches (50 weekend + 37 new Aug 29/30)"
            >
              <span>Load All 87+</span>
            </button>

            {games.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition"
                title="Clear all listed matches"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Record Live Unexpected Winner Form */}
        {isRecordWinnerOpen && (
          <form
            onSubmit={handleSaveUnexpectedWinner}
            className="p-4 sm:p-5 bg-gradient-to-b from-emerald-950/40 via-slate-900 to-slate-900 border-b border-emerald-500/40 animate-in slide-in-from-top-3 duration-150 shrink-0"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-black text-emerald-300 flex items-center space-x-2">
                <BookmarkPlus className="w-4 h-4" />
                <span>🧠 Record Live Match Result / Unexpected Winner into Memory Bank</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsRecordWinnerOpen(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                Cancel
              </button>
            </div>
            <p className="text-xs text-slate-300 mb-3">
              Save any match winner into permanent memory (even if not predicted as best). The system permanently remembers winning form for future fixtures.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Winning Team <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Malmö FF, Colo-Colo, Daugavpils"
                  value={logWinnerTeam}
                  onChange={e => setLogWinnerTeam(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Opponent Team <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Växjö DFF, Audax Italiano"
                  value={logWinnerOpponent}
                  onChange={e => setLogWinnerOpponent(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Final Scoreline</label>
                <input
                  type="text"
                  placeholder="e.g. 2 - 1, 3 - 0"
                  value={logWinnerScore}
                  onChange={e => setLogWinnerScore(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">League / Tournament</label>
                <input
                  type="text"
                  placeholder="e.g. Virsliga, Primera División"
                  value={logWinnerLeague}
                  onChange={e => setLogWinnerLeague(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-black text-xs shadow-md transition"
              >
                💾 Save Winner to Permanent Memory Bank
              </button>
            </div>
          </form>
        )}

        {/* Collapsible Single Match Add / Edit Form */}
        {isAddFormOpen && (
          <form
            onSubmit={handleSaveSingleGame}
            className="p-4 sm:p-5 bg-gradient-to-b from-slate-800/90 to-slate-900 border-b border-slate-700/80 animate-in slide-in-from-top-3 duration-150 shrink-0"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-black text-amber-300 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>{editingGameId ? 'Edit Match & Recalculate' : 'Add New Match for Tactical Analysis'}</span>
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsAddFormOpen(false);
                  setEditingGameId(null);
                }}
                className="text-slate-400 hover:text-white text-xs"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Home Team <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SE Palmeiras SP, Atletico Ottawa"
                  value={formHomeTeam}
                  onChange={e => setFormHomeTeam(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Away Team <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Red Bull Bragantino, Tigres UANL"
                  value={formAwayTeam}
                  onChange={e => setFormAwayTeam(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">League / Tournament</label>
                <input
                  type="text"
                  placeholder="e.g. Brasileirão Série A, Canadian Premier League"
                  value={formLeague}
                  onChange={e => setFormLeague(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Match Date</label>
                <input
                  type="date"
                  value={formDate}
                  onChange={e => setFormDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Kickoff Time</label>
                <input
                  type="text"
                  placeholder="e.g. 23:30"
                  value={formTime}
                  onChange={e => setFormTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  🟡 Your Prediction (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Over 2.5, Double Chance X2, BTTS"
                  value={formUserPick}
                  onChange={e => setFormUserPick(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-amber-500/40 text-amber-200 text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs shadow-md transition"
              >
                {editingGameId ? 'Update & Re-Analyze Match' : '⚡ Analyze & Add Game'}
              </button>
            </div>
          </form>
        )}

        {/* Collapsible Bulk Paste Text Area */}
        {isBulkPasteOpen && (
          <div className="p-4 sm:p-5 bg-gradient-to-b from-slate-800/90 to-slate-900 border-b border-slate-700/80 animate-in slide-in-from-top-3 duration-150 shrink-0">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-sm font-black text-sky-300 flex items-center space-x-2">
                  <Layers className="w-4 h-4" />
                  <span>Paste Any Games List (Instant Multi-Game Tactical Parser)</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Accepts formats like: <code className="text-sky-300">Home vs Away - Pick</code> or <code className="text-sky-300">Team A - Team B (Scheduled Aug 29 23:30)</code>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBulkPasteOpen(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                Close
              </button>
            </div>

            <textarea
              rows={6}
              value={bulkText}
              onChange={e => setBulkText(e.target.value)}
              placeholder="Paste matches here, one per line..."
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-mono text-xs focus:outline-none focus:border-sky-400 mb-3"
            />

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                {bulkText.split('\n').filter(l => l.trim()).length} matches detected in text
              </span>
              <button
                type="button"
                onClick={handleParseBulkText}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-300 hover:to-blue-400 text-slate-950 font-black text-xs shadow-md transition"
              >
                🚀 Parse, Schedule & Run Tactical Models
              </button>
            </div>
          </div>
        )}

        {/* SUB-VIEW 1: BEST TEAMS WINNING MEMORY BANK */}
        {activeHubTab === 'BEST_TEAMS_MEMORY' && (
          <div className="flex-1 overflow-y-auto flex flex-col">
            {/* Memory Filter Toolbar */}
            <div className="p-3.5 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center space-x-2 flex-1 min-w-[200px] max-w-md">
                <div className="relative w-full">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search memory bank by team, opponent, league..."
                    value={memorySearch}
                    onChange={e => setMemorySearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setMemoryCategoryFilter('ALL')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    memoryCategoryFilter === 'ALL'
                      ? 'bg-emerald-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  All ({memoryRecords.length})
                </button>

                <button
                  type="button"
                  onClick={() => setMemoryCategoryFilter('ELITE')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    memoryCategoryFilter === 'ELITE'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-800 text-amber-300 hover:bg-slate-700'
                  }`}
                >
                  🌟 Best Win Anchors
                </button>

                <button
                  type="button"
                  onClick={() => setMemoryCategoryFilter('AWAY_SHIELD')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    memoryCategoryFilter === 'AWAY_SHIELD'
                      ? 'bg-sky-400 text-slate-950'
                      : 'bg-slate-800 text-sky-300 hover:bg-slate-700'
                  }`}
                >
                  🛡️ Zero-Risk Away (X2)
                </button>

                <button
                  type="button"
                  onClick={() => setMemoryCategoryFilter('SURGE')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    memoryCategoryFilter === 'SURGE'
                      ? 'bg-teal-400 text-slate-950'
                      : 'bg-slate-800 text-teal-300 hover:bg-slate-700'
                  }`}
                >
                  ⚡ Value Surge
                </button>

                <button
                  type="button"
                  onClick={() => setMemoryCategoryFilter('LIVE_SAVED')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    memoryCategoryFilter === 'LIVE_SAVED'
                      ? 'bg-purple-400 text-slate-950'
                      : 'bg-slate-800 text-purple-300 hover:bg-slate-700'
                  }`}
                >
                  🏆 Saved Live Winners
                </button>
              </div>
            </div>

            {/* Memory Bank List */}
            <div className="p-3 sm:p-5 space-y-3.5 flex-1">
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-start space-x-2.5 text-xs text-emerald-200">
                <Brain className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-emerald-300 font-black">Best Teams Winning Memory Active:</strong> This bank permanently stores the best teams predicted to win across your daily scheduled games (Aug 29 & 30 and weekend matches), plus any unexpected winners you record live. Use the <strong className="text-white">"Record Live Winner to Memory"</strong> button above whenever an underdog or unexpected team wins!
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredMemoryRecords.map(rec => {
                  const isRecInSlip = isSelectionInSlip(rec.recommendedBet);
                  return (
                    <div
                      key={rec.id}
                      className={`p-4 rounded-2xl border transition relative flex flex-col justify-between ${
                        rec.category === 'ELITE_WIN_ANCHOR'
                          ? 'bg-gradient-to-br from-amber-950/20 via-slate-900 to-slate-900 border-amber-500/40 hover:border-amber-400'
                          : rec.category === 'ZERO_RISK_AWAY_SHIELD'
                          ? 'bg-gradient-to-br from-sky-950/20 via-slate-900 to-slate-900 border-sky-500/40 hover:border-sky-400'
                          : rec.category === 'SAVED_LIVE_WINNER'
                          ? 'bg-gradient-to-br from-purple-950/20 via-slate-900 to-slate-900 border-purple-500/40 hover:border-purple-400'
                          : 'bg-gradient-to-br from-teal-950/20 via-slate-900 to-slate-900 border-teal-500/40 hover:border-teal-400'
                      }`}
                    >
                      <div>
                        {/* Top Category Badge & Kickoff */}
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            rec.category === 'ELITE_WIN_ANCHOR'
                              ? 'bg-amber-400 text-slate-950'
                              : rec.category === 'ZERO_RISK_AWAY_SHIELD'
                              ? 'bg-sky-400 text-slate-950'
                              : rec.category === 'SAVED_LIVE_WINNER'
                              ? 'bg-purple-400 text-slate-950'
                              : 'bg-teal-400 text-slate-950'
                          }`}>
                            {rec.categoryLabel}
                          </span>

                          <div className="text-[11px] font-mono text-slate-400 flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-slate-500" />
                            <span>{rec.matchDate} • {rec.matchTime}</span>
                          </div>
                        </div>

                        {/* Team Name vs Opponent */}
                        <div className="mb-2">
                          <div className="text-base sm:text-lg font-black text-white flex items-center space-x-2">
                            <span>{rec.teamName}</span>
                            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-normal">
                              {rec.isHome ? 'Home Fortress' : 'Away Squad'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">
                            vs {rec.opponent} • <span className="text-slate-300">{rec.league} ({rec.country})</span>
                          </div>
                        </div>

                        {/* Win Prob & Projected Score */}
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 mb-2.5 text-xs">
                          <div>
                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Win Probability</span>
                            <span className="text-emerald-400 font-mono font-black text-sm">{rec.winProbabilityPct}%</span>
                          </div>
                          <div className="text-center">
                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Projected Score</span>
                            <span className="text-amber-300 font-mono font-black text-sm">{rec.projectedScore}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Odds</span>
                            <span className="text-white font-mono font-black text-sm">@ {typeof rec.odds === 'number' && !isNaN(rec.odds) ? rec.odds.toFixed(2) : '1.50'}</span>
                          </div>
                        </div>

                        {/* Tactical Reasoning */}
                        <p className="text-xs text-slate-300 leading-relaxed mb-3">
                          {rec.tacticalVerdict}
                        </p>
                      </div>

                      {/* Add to Slip Action Button */}
                      <button
                        type="button"
                        onClick={() => handleAddMemoryRecordToSlip(rec)}
                        className={`w-full py-2 rounded-xl text-xs font-black flex items-center justify-center space-x-1.5 transition ${
                          isRecInSlip
                            ? 'bg-emerald-400 text-slate-950'
                            : 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 shadow-md'
                        }`}
                      >
                        {isRecInSlip ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        <span>{isRecInSlip ? 'Added in Bet Slip' : `Add ${rec.recommendedBet} (@ ${typeof rec.odds === 'number' && !isNaN(rec.odds) ? rec.odds.toFixed(2) : '1.50'})`}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SUB-VIEW 2: ALL MATCHES ANALYSIS (Standard View) */}
        {activeHubTab === 'ALL_MATCHES' && (
          <div className="flex-1 overflow-y-auto flex flex-col">
            {/* Filter and Search Bar */}
            <div className="p-3 bg-slate-950/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              <div className="flex items-center space-x-2 flex-1 min-w-[200px] max-w-md">
                <div className="relative w-full">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filter by team, league, or pick..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-slate-400 text-[11px] font-bold mr-1">Filter:</span>
                
                <button
                  type="button"
                  onClick={() => setAgreementFilter('ALL')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    agreementFilter === 'ALL'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  All ({games.length})
                </button>

                <button
                  type="button"
                  onClick={() => setAgreementFilter('AGREED')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    agreementFilter === 'AGREED'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-emerald-400 hover:bg-slate-700'
                  }`}
                >
                  🟢 Agreed
                </button>

                <button
                  type="button"
                  onClick={() => setAgreementFilter('DIVERGENT')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    agreementFilter === 'DIVERGENT'
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-800 text-rose-400 hover:bg-slate-700'
                  }`}
                >
                  🔴 Warning
                </button>

                <button
                  type="button"
                  onClick={() => setAgreementFilter('HIGH_VALUE')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    agreementFilter === 'HIGH_VALUE'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-amber-300 hover:bg-slate-700'
                  }`}
                >
                  🟡 Value
                </button>
              </div>
            </div>

            {/* Games List Content Area */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4">
              {filteredGames.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center mx-auto mb-3 text-slate-500">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">No custom games found in this view</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto mb-4">
                    Add a single match or load the full 87+ tracked matches dataset using the buttons above.
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleLoadAll87Matches}
                      className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs"
                    >
                      🚀 Load All 87+ Tracked Games
                    </button>
                  </div>
                </div>
              ) : (
                filteredGames.map((game, index) => {
                  const an = game.analysis || analyzeCustomGame(game);
                  const isPrimaryInSlip = isSelectionInSlip(an.primaryBetRecommendation.selection);
                  const isSafeInSlip = isSelectionInSlip(an.secondarySafeBet.selection);
                  const isUserPickInSlip = game.userPredictionText ? isSelectionInSlip(game.userPredictionText) : false;

                  return (
                    <div
                      key={game.id}
                      className="rounded-2xl bg-slate-800/50 border border-slate-700/70 p-4 sm:p-5 transition hover:border-slate-600 shadow-sm relative overflow-hidden"
                    >
                      {/* Match Header Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-black bg-slate-950 text-slate-300 font-mono">
                            #{index + 1}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-700/60 text-slate-200 border border-slate-600/40">
                            {game.league}
                          </span>
                          <div className="flex items-center space-x-1 text-[11px] text-slate-400 font-mono">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            <span>{formatMatchDate(game.matchDate, 'pill')}</span>
                            <span>•</span>
                            <Clock className="w-3 h-3 text-slate-500" />
                            <span>{game.matchTime}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-1.5">
                          <button
                            type="button"
                            onClick={() => handleReanalyzeGame(game.id)}
                            disabled={game.isAnalyzing}
                            className="p-1.5 rounded-lg bg-slate-750 hover:bg-slate-700 text-slate-400 hover:text-emerald-400 transition"
                            title="Re-run tactical model"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${game.isAnalyzing ? 'animate-spin text-emerald-400' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(game)}
                            className="p-1.5 rounded-lg bg-slate-750 hover:bg-slate-700 text-slate-400 hover:text-white transition"
                            title="Edit match"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteGame(game.id)}
                            className="p-1.5 rounded-lg bg-slate-750 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition"
                            title="Delete match"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Team Names & Projected Scoreline */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center mb-4">
                        <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                          <div className="flex items-center space-x-3">
                            <div className="font-black text-base sm:text-lg text-white">
                              {game.homeTeam}
                            </div>
                            <span className="text-xs font-extrabold text-amber-400/80 uppercase tracking-widest">
                              VS
                            </span>
                            <div className="font-black text-base sm:text-lg text-white">
                              {game.awayTeam}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0">
                            <span className="text-[10px] text-slate-400 uppercase font-bold">Projected:</span>
                            <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 font-mono font-black text-sm">
                              {an.projectedScore}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              ({an.expectedGoals} xG)
                            </span>
                          </div>
                        </div>

                        {/* Probability Distribution Bar */}
                        <div className="lg:col-span-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                          <div className="flex items-center justify-between text-[11px] font-bold text-slate-300 mb-1.5">
                            <span>1: <strong className="text-white">{an.homeWinProb}%</strong></span>
                            <span>X: <strong className="text-slate-400">{an.drawProb}%</strong></span>
                            <span>2: <strong className="text-white">{an.awayWinProb}%</strong></span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden flex">
                            <div style={{ width: `${an.homeWinProb}%` }} className="bg-emerald-500 h-full" />
                            <div style={{ width: `${an.drawProb}%` }} className="bg-slate-600 h-full" />
                            <div style={{ width: `${an.awayWinProb}%` }} className="bg-teal-400 h-full" />
                          </div>
                        </div>
                      </div>

                      {/* 🟡 User Listed Prediction (If Present) */}
                      {game.userPredictionText && (
                        <div className={`mb-3.5 p-3 rounded-xl border flex flex-col space-y-2 ${
                          an.userPickAgreement === 'AGREED'
                            ? 'bg-emerald-950/30 border-emerald-500/40'
                            : an.userPickAgreement === 'DIVERGENT'
                            ? 'bg-rose-950/30 border-rose-500/40'
                            : 'bg-amber-950/30 border-amber-500/40'
                        }`}>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center space-x-2 flex-wrap gap-1">
                              <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-400 text-slate-950 uppercase tracking-wider">
                                🟡 MY LISTED PICK
                              </span>
                              <span className="text-xs font-black text-amber-200">
                                "{game.userPredictionText}"
                              </span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                                an.userPickAgreement === 'AGREED'
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : an.userPickAgreement === 'DIVERGENT'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              }`}>
                                {an.userPickAgreement === 'AGREED' ? '✓ Mathematically Confirmed' : an.userPickAgreement === 'DIVERGENT' ? '⚠ Mathematical Divergence' : '◈ High-Value Alternative'}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const sel = convertCustomGameToBetSelection(game, 'user');
                                onAddSelection(sel);
                                triggerCopyNotice(`Added "${game.userPredictionText}" to your Bet Slip!`);
                              }}
                              className={`flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-bold transition ${
                                isUserPickInSlip
                                  ? 'bg-amber-400 text-slate-950 font-black'
                                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                              }`}
                            >
                              {isUserPickInSlip ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              <span>{isUserPickInSlip ? 'Added in Slip' : 'Add My Pick to Slip'}</span>
                            </button>
                          </div>

                          {/* Detailed Mathematical Comparison Note */}
                          {an.userPickVerdictNote && (
                            <div className="text-xs leading-relaxed pt-1 text-slate-300 border-t border-slate-800/80">
                              {an.userPickVerdictNote}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Primary Tactical Recommendation Box */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3.5">
                        {/* Primary Pick */}
                        <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-950/30 to-slate-900 border border-emerald-500/40 relative">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-black uppercase text-emerald-400 flex items-center space-x-1">
                              <Sparkles className="w-3 h-3" />
                              <span>AI Primary Recommendation</span>
                            </span>
                            <div className="flex items-center space-x-1.5">
                              <span className="text-[11px] font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded border border-emerald-500/30">
                                @ {typeof an.primaryBetRecommendation?.odds === 'number' && !isNaN(an.primaryBetRecommendation.odds) ? an.primaryBetRecommendation.odds.toFixed(2) : '1.50'}
                              </span>
                              <span className="text-[10px] font-extrabold text-emerald-300">
                                {an.primaryBetRecommendation?.confidence || 80}% Conf
                              </span>
                            </div>
                          </div>

                          <div className="text-sm font-black text-white mb-1">
                            {an.primaryBetRecommendation?.selection || 'Match Prediction'}
                          </div>

                          <p className="text-xs text-slate-300 leading-relaxed mb-2.5">
                            {an.primaryBetRecommendation?.tacticalReason || 'Tactical model recommendation'}
                          </p>

                          <button
                            type="button"
                            onClick={() => {
                              const sel = convertCustomGameToBetSelection(game, 'primary');
                              onAddSelection(sel);
                              triggerCopyNotice(`Added ${sel.selection} to active Bet Slip!`);
                            }}
                            className={`w-full py-1.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition ${
                              isPrimaryInSlip
                                ? 'bg-emerald-400 text-slate-950 font-black'
                                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                            }`}
                          >
                            {isPrimaryInSlip ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            <span>{isPrimaryInSlip ? 'Added in Active Slip' : 'Add AI Recommendation to Slip'}</span>
                          </button>
                        </div>

                        {/* Secondary Safe Alternative */}
                        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/80 relative">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-black uppercase text-sky-400 flex items-center space-x-1">
                              <Shield className="w-3 h-3" />
                              <span>Secondary Safe Insurance</span>
                            </span>
                            <div className="flex items-center space-x-1.5">
                              <span className="text-[11px] font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded border border-slate-700">
                                @ {typeof an.secondarySafeBet?.odds === 'number' && !isNaN(an.secondarySafeBet.odds) ? an.secondarySafeBet.odds.toFixed(2) : '1.30'}
                              </span>
                              <span className="text-[10px] font-extrabold text-sky-300">
                                {an.secondarySafeBet?.confidence || 85}% Conf
                              </span>
                            </div>
                          </div>

                          <div className="text-sm font-black text-white mb-1">
                            {an.secondarySafeBet?.selection || 'Safe Insurance Pick'}
                          </div>

                          <p className="text-xs text-slate-300 leading-relaxed mb-2.5">
                            {an.secondarySafeBet?.tacticalReason || 'Safe alternative selection'}
                          </p>

                          <button
                            type="button"
                            onClick={() => {
                              const sel = convertCustomGameToBetSelection(game, 'safe');
                              onAddSelection(sel);
                              triggerCopyNotice(`Added safe insurance pick to Bet Slip!`);
                            }}
                            className={`w-full py-1.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition ${
                              isSafeInSlip
                                ? 'bg-sky-400 text-slate-950 font-black'
                                : 'bg-slate-800 hover:bg-slate-700 text-sky-300 border border-sky-500/30'
                            }`}
                          >
                            {isSafeInSlip ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            <span>{isSafeInSlip ? 'Added in Active Slip' : 'Add Safe Insurance Pick'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Tactical Summary & Key Battle Notes */}
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-1">
                        <div>
                          <strong className="text-slate-200">Tactical Summary:</strong> {an.tacticalSummary}
                        </div>
                        <div>
                          <strong className="text-slate-200">Key Duel:</strong> {an.keyMatchupBattle}
                        </div>
                        {an.riskFactors && an.riskFactors.length > 0 && (
                          <div className="text-[11px] text-amber-300/90 pt-1 flex items-start space-x-1">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-400 mt-0.5" />
                            <span><strong>Risk Factor:</strong> {an.riskFactors[0]}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Footer Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-400">
            Showing <strong className="text-white">{activeHubTab === 'ALL_MATCHES' ? filteredGames.length : filteredMemoryRecords.length}</strong> records • {memoryRecords.length} teams in persistent winning memory.
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleCopyAnalysisReport}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition"
            >
              Export Report
            </button>

            {onOpenBetSlip && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBetSlip();
                }}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-black text-xs shadow-md transition"
              >
                View Active Bet Slip ({activeSelections.length})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
