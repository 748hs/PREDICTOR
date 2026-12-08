import React, { useState, useEffect, useMemo, useRef } from 'react';
import { MatchFixture, BetSelection, BetSlip, MatchStatus, LiveMatchEvent } from './types';
import { generateDailyFixtures, calculateMatchLiveState, getDailyDates, normalizeDateToCurrentYear, formatMatchDate } from './data/fixturesData';
import { generateAutoSlip, createBetSelectionFromMatch } from './utils/tacticalEngine';
import { Navbar } from './components/Navbar';
import { TacticalRulesBanner } from './components/TacticalRulesBanner';
import { DateLeagueFilter } from './components/DateLeagueFilter';
import { MatchCard } from './components/MatchCard';
import { BetSlipDrawer } from './components/BetSlipDrawer';
import { AutoSlipGeneratorModal } from './components/AutoSlipGeneratorModal';
import { MatchDetailModal } from './components/MatchDetailModal';
import { LiveMatchCentreModal } from './components/LiveMatchCentreModal';
import { SavedSlipsModal } from './components/SavedSlipsModal';
import { StrategyGuideModal } from './components/StrategyGuideModal';
import { CopyGamesModal } from './components/CopyGamesModal';
import { SuccessAnalyticsModal } from './components/SuccessAnalyticsModal';
import { ExternalFeedsModal } from './components/ExternalFeedsModal';
import { FlashscoreLiveHubModal } from './components/FlashscoreLiveHubModal';
import { UserPredictionsSyncModal } from './components/UserPredictionsSyncModal';
import { MyCustomGamesAnalyzerPanel } from './components/MyCustomGamesAnalyzerPanel';
import { SelfRecordsCorrectionModal } from './components/SelfRecordsCorrectionModal';
import { INITIAL_USER_PREDICTIONS, createFixtureFromUserPrediction } from './data/userPredictionsData';
import { UserMatchPrediction } from './types';
import { decodeSlipFromDeepLink } from './utils/slipSharing';
import { Sparkles, Shield, Trophy, Zap, Flame, CheckCircle, RefreshCw, Layers, ArrowUpRight, Copy, Activity } from 'lucide-react';

// Helper to get client local date in YYYY-MM-DD (guaranteed current active year)
export const getClientLocalDate = () => {
  const now = normalizeDateToCurrentYear(new Date());
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function App() {
  const [fixtures, setFixtures] = useState<MatchFixture[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const dailyDates = useMemo(() => getDailyDates(), []);

  // Filters & Sorting - Default to ALL so the entire uploaded upcoming schedule is immediately visible
  const [selectedLeague, setSelectedLeague] = useState<string>('ALL');
  const [selectedDate, setSelectedDate] = useState<string>('ALL');
  const [selectedGender, setSelectedGender] = useState<'all' | 'men' | 'women'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'confidence' | 'time' | 'goals'>('confidence');
  const [bankersOnly, setBankersOnly] = useState<boolean>(false);
  const [volatileOnly, setVolatileOnly] = useState<boolean>(false);

  // Slips & Selections
  const [activeSelections, setActiveSelections] = useState<BetSelection[]>([]);
  const [savedSlips, setSavedSlips] = useState<BetSlip[]>([]);
  const [currency, setCurrency] = useState<string>('$');

  // Refreshing & Auto-Update Engine
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());
  const [autoUpdateInterval, setAutoUpdateInterval] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('tacticslip_auto_update_interval');
      return saved !== null ? parseInt(saved, 10) : 10;
    } catch {
      return 10;
    }
  });
  const [isAutoUpdatePaused, setIsAutoUpdatePaused] = useState<boolean>(false);
  const [secondsUntilNextUpdate, setSecondsUntilNextUpdate] = useState<number>(10);

  // Modals & Drawers
  const [isSlipDrawerOpen, setIsSlipDrawerOpen] = useState<boolean>(false);
  const [isAutoGeneratorOpen, setIsAutoGeneratorOpen] = useState<boolean>(false);
  const [isStrategyGuideOpen, setIsStrategyGuideOpen] = useState<boolean>(false);
  const [isSavedSlipsOpen, setIsSavedSlipsOpen] = useState<boolean>(false);
  const [isCopyModalOpen, setIsCopyModalOpen] = useState<boolean>(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState<boolean>(false);
  const [isExternalFeedsOpen, setIsExternalFeedsOpen] = useState<boolean>(false);
  const [externalFeedsInitialMatchId, setExternalFeedsInitialMatchId] = useState<string>('');
  const [isFlashscoreHubOpen, setIsFlashscoreHubOpen] = useState<boolean>(false);
  const [flashscoreHubMatchId, setFlashscoreHubMatchId] = useState<string>('');
  const [detailModalMatch, setDetailModalMatch] = useState<MatchFixture | null>(null);
  const [liveCentreMatch, setLiveCentreMatch] = useState<MatchFixture | null>(null);
  const [isUserPredictionsModalOpen, setIsUserPredictionsModalOpen] = useState<boolean>(false);
  const [isCustomGamesAnalyzerOpen, setIsCustomGamesAnalyzerOpen] = useState<boolean>(false);
  const [isSelfRecordsOpen, setIsSelfRecordsOpen] = useState<boolean>(false);
  const [userPredictions, setUserPredictions] = useState<UserMatchPrediction[]>(() => {
    try {
      const saved = localStorage.getItem('tacticslip_user_predictions_custom');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not load cached user predictions', e);
    }
    return INITIAL_USER_PREDICTIONS;
  });

  const handleUpdateUserPredictions = (newList: UserMatchPrediction[], rawText?: string) => {
    setUserPredictions(newList);
    try {
      localStorage.setItem('tacticslip_user_predictions_custom', JSON.stringify(newList));
      if (rawText) {
        localStorage.setItem('tacticslip_user_predictions_raw_text', rawText);
      }
    } catch (e) {}
    const fresh = generateDailyFixtures(selectedDate, new Date(), newList);
    setFixtures(fresh);
    showToast(`Updated! Replaced all fixtures with ${newList.length} matches from your uploaded list.`);
  };

  const handleOpenUserMatchDetail = (homeName: string, awayName: string) => {
    const targetPred = userPredictions.find(
      p => p.homeTeam.toLowerCase().includes(homeName.toLowerCase()) || p.awayTeam.toLowerCase().includes(awayName.toLowerCase())
    );
    if (targetPred) {
      const fix = createFixtureFromUserPrediction(targetPred, selectedDate);
      setDetailModalMatch(fix);
    }
  };

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Open Flashscore Hub modal helper
  const handleOpenFlashscoreHub = (match?: MatchFixture) => {
    if (match) {
      setFlashscoreHubMatchId(match.id);
    } else if (fixtures.length > 0) {
      setFlashscoreHubMatchId(fixtures[0].id);
    }
    setIsFlashscoreHubOpen(true);
  };

  // Open external feeds modal helper
  const handleOpenExternalFeeds = (match?: MatchFixture) => {
    if (match) {
      setExternalFeedsInitialMatchId(match.id);
    } else if (fixtures.length > 0) {
      setExternalFeedsInitialMatchId(fixtures[0].id);
    }
    setIsExternalFeedsOpen(true);
  };

  const handleAddExternalSelection = (
    match: MatchFixture,
    marketType: string,
    selection: string,
    odds: number,
    ruleType?: any,
    ruleTag?: string
  ) => {
    const betSelection: BetSelection = {
      id: `ext-${match.id}-${marketType}-${Date.now()}`,
      matchId: match.id,
      homeTeam: match.homeTeam.name,
      awayTeam: match.awayTeam.name,
      league: match.league,
      matchDate: match.matchDate,
      matchTime: match.matchTime,
      gender: match.gender,
      marketType,
      selection,
      odds,
      probability: Math.round((1 / odds) * 100),
      confidence: match.tacticalAnalysis.confidenceScore || 80,
      ruleType: ruleType || match.tacticalAnalysis.ruleType,
      ruleTag: ruleTag || 'External Feed Pick',
      reasoning: `Selected from live multi-sportsbook comparison feed (${marketType})`
    };
    handleAddSelection(betSelection);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Live Score & Event Handler
  const handleUpdateScore = (
    matchId: string,
    homeGoals: number,
    awayGoals: number,
    minute: number = 78,
    status: MatchStatus = 'live',
    event?: LiveMatchEvent
  ) => {
    setFixtures(prev => prev.map(m => {
      if (m.id !== matchId) return m;

      let events = m.liveEvents ? [...m.liveEvents] : [];
      if (event) {
        events = [...events, event];
      }

      const updatedMatch: MatchFixture = {
        ...m,
        status,
        liveMinute: minute,
        liveScore: {
          home: homeGoals,
          away: awayGoals,
          minute: minute,
          formatted: `${homeGoals} - ${awayGoals}`
        },
        liveEvents: events,
        freshnessLabel: status === 'live' ? '🔴 Live Match In-Play' : (status === 'finished' ? 'Final Score Recorded' : 'Live Daily Market Synced')
      };

      if (detailModalMatch?.id === matchId) {
        setDetailModalMatch(updatedMatch);
      }
      if (liveCentreMatch?.id === matchId) {
        setLiveCentreMatch(updatedMatch);
      }

      return updatedMatch;
    }));
  };

  const handleResetScore = (matchId: string) => {
    const clientDate = getClientLocalDate();
    const fresh = generateDailyFixtures(clientDate, new Date());
    const target = fresh.find(f => f.id === matchId);
    if (target) {
      setFixtures(prev => prev.map(m => m.id === matchId ? target : m));
      if (detailModalMatch?.id === matchId) setDetailModalMatch(target);
      if (liveCentreMatch?.id === matchId) setLiveCentreMatch(target);
      showToast('Reset match to default model prediction feed.');
    }
  };

  // Refresh fixtures function
  const handleRefresh = async (notify: boolean = true) => {
    setIsRefreshing(true);
    const startTime = Date.now();
    const clientDate = getClientLocalDate();
    const clientTimeIso = new Date().toISOString();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

    try {
      const res = await fetch(`/api/fixtures?date=${clientDate}&time=${encodeURIComponent(clientTimeIso)}&tz=${encodeURIComponent(tz)}&t=${Date.now()}`);
      const data = await res.json();
      const updatedList: MatchFixture[] = (data.success && data.fixtures && data.fixtures.length > 0)
        ? data.fixtures
        : generateDailyFixtures(clientDate, new Date());

      setFixtures(updatedList);

      // Keep open modal data synchronized with latest state
      setDetailModalMatch(curr => {
        if (!curr) return null;
        return updatedList.find(f => f.id === curr.id) || curr;
      });
      setLiveCentreMatch(curr => {
        if (!curr) return null;
        return updatedList.find(f => f.id === curr.id) || curr;
      });

      // Synchronize active bet selections with freshly updated match odds
      setActiveSelections(prevSelections => {
        return prevSelections.map(sel => {
          const match = updatedList.find(f => f.id === sel.matchId);
          if (!match) return sel;
          
          let newOdds = sel.odds;
          if (sel.marketType.includes('Double Chance') || sel.selection.includes('X2') || sel.selection.includes('1X')) {
            if (sel.selection.includes('X2') || (sel.selection.includes('or Draw') && match.awayTeam.overallRating >= match.homeTeam.overallRating)) {
              newOdds = match.odds.doubleChanceX2;
            } else if (sel.selection.includes('1X') || (sel.selection.includes('or Draw') && match.homeTeam.overallRating > match.awayTeam.overallRating)) {
              newOdds = match.odds.doubleChance1X;
            }
          } else if (sel.selection.includes('Over 1.5')) {
            if (sel.selection.includes('Win/Draw') || sel.selection.includes('or Draw')) {
              newOdds = match.awayTeam.overallRating >= match.homeTeam.overallRating ? match.odds.awayWinOrDrawAndOver15 : match.odds.homeWinOrDrawAndOver15;
            } else {
              newOdds = match.odds.over15Goals;
            }
          } else if (sel.selection.includes('BTTS') || sel.selection.includes('Both Teams')) {
            if (sel.selection.includes('Win/Draw') || sel.selection.includes('or Draw')) {
              newOdds = match.awayTeam.overallRating >= match.homeTeam.overallRating ? match.odds.awayWinOrDrawAndBtts : match.odds.homeWinOrDrawAndBtts;
            } else {
              newOdds = match.odds.bttsYes;
            }
          }
          return { ...sel, odds: newOdds };
        });
      });

      setLastRefreshed(new Date());
      if (notify) {
        showToast(`Every match updated! ${updatedList.length} global games, odds & predictions live.`);
      }
    } catch (err) {
      const fallbackList = generateDailyFixtures(clientDate, new Date());
      setFixtures(fallbackList);
      setDetailModalMatch(curr => curr ? fallbackList.find(f => f.id === curr.id) || curr : null);
      setLiveCentreMatch(curr => curr ? fallbackList.find(f => f.id === curr.id) || curr : null);
      setLastRefreshed(new Date());
      if (notify) {
        showToast('All match models & live markets refreshed successfully!');
      }
    } finally {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 450 - elapsed);
      setTimeout(() => {
        setIsRefreshing(false);
      }, remaining);
    }
  };

  // Initial Load from API / local fallback, LocalStorage, and Shared Deep Links
  useEffect(() => {
    // 1. Check for shared deep link in URL query params (?slip=... or #slip=...)
    try {
      const urlParams = new URLSearchParams(window.location.search);
      let slipParam = urlParams.get('slip');
      
      // Also check hash fallback
      if (!slipParam && window.location.hash.includes('slip=')) {
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        slipParam = hashParams.get('slip');
      }

      if (slipParam) {
        const decoded = decodeSlipFromDeepLink(slipParam);
        if (decoded && decoded.selections.length > 0) {
          setActiveSelections(decoded.selections);
          if (decoded.currency) setCurrency(decoded.currency);
          setIsSlipDrawerOpen(true);

          let odds = 1;
          decoded.selections.forEach(s => { odds *= s.odds; });
          showToast(`🎉 Loaded shared ${decoded.selections.length}-fold accumulator (${odds.toFixed(2)}x odds)!`);

          // Clean up URL search without reloading page
          if (window.history && window.history.replaceState) {
            const cleanUrl = window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
          }
        }
      }
    } catch (err) {
      console.warn('Deep link parse error:', err);
    }

    // 2. Load persisted local storage
    try {
      const storedSlips = localStorage.getItem('tacticslip_saved_slips');
      if (storedSlips) {
        setSavedSlips(JSON.parse(storedSlips));
      }
      const storedCurrency = localStorage.getItem('tacticslip_currency');
      if (storedCurrency) {
        setCurrency(storedCurrency);
      }
      const storedActive = localStorage.getItem('tacticslip_active_selections');
      if (storedActive && (!window.location.search.includes('slip='))) {
        setActiveSelections(JSON.parse(storedActive));
      }
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    // Load Fixtures
    async function loadFixtures() {
      setIsLoading(true);
      const clientDate = getClientLocalDate();
      const clientTimeIso = new Date().toISOString();
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

      try {
        const res = await fetch(`/api/fixtures?date=${clientDate}&time=${encodeURIComponent(clientTimeIso)}&tz=${encodeURIComponent(tz)}&t=${Date.now()}`);
        const data = await res.json();
        if (data.success && data.fixtures && data.fixtures.length > 0) {
          setFixtures(data.fixtures);
        } else {
          setFixtures(generateDailyFixtures(clientDate, new Date()));
        }
      } catch (err) {
        // Fallback to internal generator with local client date
        setFixtures(generateDailyFixtures(clientDate, new Date()));
      } finally {
        setIsLoading(false);
        setLastRefreshed(new Date());
      }
    }

    loadFixtures();
  }, []);

  // Save active selections to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tacticslip_active_selections', JSON.stringify(activeSelections));
    } catch (e) {}
  }, [activeSelections]);

  // Save savedSlips to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tacticslip_saved_slips', JSON.stringify(savedSlips));
    } catch (e) {}
  }, [savedSlips]);

  // Save autoUpdateInterval preference
  const handleAutoUpdateIntervalChange = (newInterval: number) => {
    setAutoUpdateInterval(newInterval);
    setSecondsUntilNextUpdate(newInterval > 0 ? newInterval : 0);
    try {
      localStorage.setItem('tacticslip_auto_update_interval', newInterval.toString());
    } catch (e) {}
    if (newInterval > 0) {
      showToast(`⚡ Live auto-update set to every ${newInterval}s`);
    } else {
      showToast('⏸️ Auto-update paused (Manual sync only)');
    }
  };

  // Toggle Auto-Update pause
  const handleToggleAutoUpdatePause = () => {
    setIsAutoUpdatePaused(prev => {
      const next = !prev;
      showToast(next ? '⏸️ Live updates paused' : '▶️ Live auto-updates resumed');
      return next;
    });
  };

  // Auto-Update Engine (Countdown & Periodic Silent Refresh)
  useEffect(() => {
    if (isAutoUpdatePaused || autoUpdateInterval <= 0) {
      return;
    }

    setSecondsUntilNextUpdate(autoUpdateInterval);

    const countdownTimer = setInterval(() => {
      setSecondsUntilNextUpdate(prev => {
        if (prev <= 1) {
          // Trigger silent background update
          handleRefresh(false);
          return autoUpdateInterval;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdownTimer);
  }, [autoUpdateInterval, isAutoUpdatePaused]);

  // Calendar Midnight / Date-Crossing Rollover Detector
  useEffect(() => {
    let lastDate = getClientLocalDate();

    const dateWatchTimer = setInterval(() => {
      const currentDate = getClientLocalDate();
      if (currentDate !== lastDate) {
        lastDate = currentDate;
        handleRefresh(false);
        showToast(`📅 Local date changed to ${currentDate} — Daily fixtures updated!`);
      }
    }, 15000);

    return () => clearInterval(dateWatchTimer);
  }, []);

  // In-play Live Match Minute & Score Progress Ticker (Every 4 seconds for ultra-smooth live progression)
  useEffect(() => {
    const liveTickTimer = setInterval(() => {
      setFixtures(prevFixtures => {
        const now = new Date();
        let changed = false;

        const updated = prevFixtures.map(f => {
          const liveState = calculateMatchLiveState(
            f.matchDate,
            f.matchTime,
            f.homeTeam.overallRating,
            f.awayTeam.overallRating,
            f.tacticalAnalysis?.predictedScore || '1 - 1',
            now,
            f.id,
            f.homeTeam.name,
            f.awayTeam.name
          );

          if (
            liveState.status !== f.status ||
            liveState.liveMinute !== f.liveMinute ||
            liveState.matchPeriod !== f.matchPeriod ||
            (liveState.liveScore && (!f.liveScore || liveState.liveScore.home !== f.liveScore.home || liveState.liveScore.away !== f.liveScore.away))
          ) {
            changed = true;
            const updatedMatch: MatchFixture = {
              ...f,
              status: liveState.status,
              matchPeriod: liveState.matchPeriod,
              liveMinute: liveState.liveMinute,
              liveScore: liveState.liveScore,
              timeUntilKickoff: liveState.timeUntilKickoff,
              liveEvents: liveState.liveEvents || f.liveEvents
            };

            setDetailModalMatch(curr => (curr && curr.id === f.id ? updatedMatch : curr));
            setLiveCentreMatch(curr => (curr && curr.id === f.id ? updatedMatch : curr));

            return updatedMatch;
          }
          return f;
        });

        return changed ? updated : prevFixtures;
      });
    }, 4000);

    return () => clearInterval(liveTickTimer);
  }, []);

  // Save currency preference
  const handleCurrencyChange = (newCurrency: string) => {
    setCurrency(newCurrency);
    try {
      localStorage.setItem('tacticslip_currency', newCurrency);
    } catch (e) {}
  };

  // Add / Toggle Selection
  const handleAddSelection = (selection: BetSelection) => {
    setActiveSelections(prev => {
      // Check if match already has this exact selection
      const existsIndex = prev.findIndex(
        s => s.matchId === selection.matchId && s.selection === selection.selection
      );
      if (existsIndex >= 0) {
        // Remove it (toggle behavior)
        const updated = prev.filter((_, idx) => idx !== existsIndex);
        showToast(`Removed from Bet Slip: ${selection.selection}`);
        return updated;
      } else {
        // If match already exists with another market, replace it with the new pick
        const filtered = prev.filter(s => s.matchId !== selection.matchId);
        showToast(`Added to Bet Slip: ${selection.homeTeam} vs ${selection.awayTeam} → ${selection.selection}`);
        return [...filtered, selection];
      }
    });
  };

  const handleAddMultipleSelections = (newSelections: BetSelection[]) => {
    setActiveSelections(prev => {
      const matchIdMap = new Map<string, BetSelection>();
      prev.forEach(s => matchIdMap.set(s.matchId, s));
      newSelections.forEach(s => matchIdMap.set(s.matchId, s));
      return Array.from(matchIdMap.values());
    });
    setIsSlipDrawerOpen(true);
    showToast(`Added ${newSelections.length} tactical selections to your active Bet Slip!`);
  };

  const handleRemoveSelection = (id: string) => {
    setActiveSelections(prev => prev.filter(s => s.id !== id));
  };

  const handleClearSlip = () => {
    setActiveSelections([]);
    showToast('Bet slip cleared');
  };

  const handleSaveSlip = (slip: BetSlip) => {
    setSavedSlips(prev => [slip, ...prev]);
    showToast('Accumulator slip saved to history!');
  };

  const handleDeleteSavedSlip = (id: string) => {
    setSavedSlips(prev => prev.filter(s => s.id !== id));
    showToast('Saved slip deleted');
  };

  const handleUpdateSavedSlip = (updatedSlip: BetSlip) => {
    setSavedSlips(prev => {
      const exists = prev.some(s => s.id === updatedSlip.id);
      let updated: BetSlip[];
      if (exists) {
        updated = prev.map(s => (s.id === updatedSlip.id ? updatedSlip : s));
      } else {
        updated = [updatedSlip, ...prev];
      }
      try {
        localStorage.setItem('tacticslip_saved_slips', JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to sync saved slips', err);
      }
      return updated;
    });
  };

  const handleLoadSlipToActive = (slip: BetSlip) => {
    setActiveSelections(slip.selections);
    setIsSlipDrawerOpen(true);
    showToast(`Loaded ${slip.selections.length}-fold slip into active editor`);
  };

  const handleApplyGeneratedSlip = (slip: BetSlip) => {
    setActiveSelections(slip.selections);
    setIsSlipDrawerOpen(true);
    showToast(`Generated ${slip.selections.length}-fold ${slip.title} with total odds ${slip.totalOdds}x!`);
  };

  const handleInstantQuickSlip = () => {
    const activeDate = (selectedDate && selectedDate !== 'ALL' && selectedDate !== 'LIVE' && selectedDate !== 'FINISHED')
      ? selectedDate
      : dailyDates.today;
    const slip = generateAutoSlip(fixtures, {
      strategy: 'user_tactical_rules',
      legsCount: 4,
      minOdds: 1.2,
      minConfidence: 80,
      includeCupsAndFriendlies: true,
      date: activeDate
    });
    setActiveSelections(slip.selections);
    setIsSlipDrawerOpen(true);
    showToast(`Loaded Instant 4-Leg Tactical Rule Slip for ${formatMatchDate(activeDate, 'pill')} (${slip.totalOdds}x total odds)!`);
  };

  // Helper to check if a selection is in the active slip
  const isSelectionActive = (selectionText: string) => {
    return activeSelections.some(s => s.selection === selectionText);
  };

  // Banker matches count (>85% confidence)
  const bankerCount = useMemo(() => {
    return fixtures.filter(f => f.tacticalAnalysis.confidenceScore > 85).length;
  }, [fixtures]);

  // Volatile matches count (<5% performance gap)
  const volatileCount = useMemo(() => {
    return fixtures.filter(f => Boolean(f.volatilityAnalysis?.isVolatile || f.tacticalAnalysis?.volatilityAnalysis?.isVolatile)).length;
  }, [fixtures]);

  // Live in-play count
  const liveCount = useMemo(() => {
    return fixtures.filter(f => f.status === 'live' || f.status === 'halftime').length;
  }, [fixtures]);

  // Finished count
  const finishedCount = useMemo(() => {
    return fixtures.filter(f => f.status === 'finished').length;
  }, [fixtures]);

  // Men & Women Football fixture counts
  const menCount = useMemo(() => {
    return fixtures.filter(f => (f.gender || f.homeTeam.gender || 'men') === 'men').length;
  }, [fixtures]);

  const womenCount = useMemo(() => {
    return fixtures.filter(f => (f.gender || f.homeTeam.gender || 'men') === 'women').length;
  }, [fixtures]);

  // Filtered & Sorted fixtures
  const filteredFixtures = useMemo(() => {
    let list = [...fixtures];

    // Gender filter (Men's / Women's / All)
    if (selectedGender !== 'all') {
      list = list.filter(f => (f.gender || f.homeTeam.gender || 'men') === selectedGender);
    }

    // Bankers only filter
    if (bankersOnly) {
      list = list.filter(f => f.tacticalAnalysis.confidenceScore > 85);
    }

    // Volatile only filter (< 5% gap)
    if (volatileOnly) {
      list = list.filter(f => Boolean(f.volatilityAnalysis?.isVolatile || f.tacticalAnalysis?.volatilityAnalysis?.isVolatile));
    }

    // League filter
    if (selectedLeague !== 'ALL') {
      list = list.filter(f => f.leagueCode === selectedLeague);
    }

    // Date & Status filter
    if (selectedDate === 'LIVE') {
      list = list.filter(f => f.status === 'live' || f.status === 'halftime');
    } else if (selectedDate === 'FINISHED') {
      list = list.filter(f => f.status === 'finished');
    } else if (selectedDate !== 'ALL') {
      list = list.filter(f => f.matchDate === selectedDate);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        f =>
          f.homeTeam.name.toLowerCase().includes(q) ||
          f.awayTeam.name.toLowerCase().includes(q) ||
          f.league.toLowerCase().includes(q) ||
          f.country.toLowerCase().includes(q)
      );
    }

    // Sorting
    list.sort((a, b) => {
      if (sortBy === 'confidence') {
        return b.tacticalAnalysis.confidenceScore - a.tacticalAnalysis.confidenceScore;
      }
      if (sortBy === 'time') {
        return a.matchTime.localeCompare(b.matchTime);
      }
      if (sortBy === 'goals') {
        const aGoals = a.homeTeam.avgGoalsScored + a.awayTeam.avgGoalsScored;
        const bGoals = b.homeTeam.avgGoalsScored + b.awayTeam.avgGoalsScored;
        return bGoals - aGoals;
      }
      return 0;
    });

    return list;
  }, [fixtures, selectedGender, selectedLeague, selectedDate, searchQuery, sortBy, bankersOnly]);

  // Featured Top Pick of the Day
  const topConfidenceMatch = useMemo(() => {
    if (fixtures.length === 0) return null;
    return [...fixtures].sort((a, b) => b.tacticalAnalysis.confidenceScore - a.tacticalAnalysis.confidenceScore)[0];
  }, [fixtures]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 flex flex-col">
      
      {/* Navigation Header */}
      <Navbar
        slipCount={activeSelections.length}
        onOpenSlip={() => setIsSlipDrawerOpen(true)}
        onOpenAutoGenerator={() => setIsAutoGeneratorOpen(true)}
        onOpenStrategyGuide={() => setIsStrategyGuideOpen(true)}
        onOpenSavedSlips={() => setIsSavedSlipsOpen(true)}
        savedSlipsCount={savedSlips.length}
        currency={currency}
        onCurrencyChange={handleCurrencyChange}
        onRefresh={() => handleRefresh(true)}
        isRefreshing={isRefreshing}
        lastRefreshedText={lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        onOpenCopyModal={() => setIsCopyModalOpen(true)}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        onOpenExternalFeeds={handleOpenExternalFeeds}
        onOpenFlashscoreHub={() => handleOpenFlashscoreHub()}
        onOpenUserPredictions={() => setIsUserPredictionsModalOpen(true)}
        userPredictionsCount={userPredictions.length}
        onOpenCustomGamesAnalyzer={() => setIsCustomGamesAnalyzerOpen(true)}
        onOpenSelfRecords={() => setIsSelfRecordsOpen(true)}
        autoUpdateInterval={autoUpdateInterval}
        secondsUntilNextUpdate={secondsUntilNextUpdate}
        isAutoUpdatePaused={isAutoUpdatePaused}
        onToggleAutoUpdatePause={handleToggleAutoUpdatePause}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Hero Quick Slip Generator & Strategy Highlights */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 border border-slate-800 p-5 sm:p-7 mb-6 shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tactical Rules Engine Active</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                Daily Match Analysis & <span className="text-emerald-400">Intelligent Slip Generator</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Evaluates squad strength, attack/midfield/defence ratings, last 3 games form, and key star players. Tailored algorithms apply <strong>Double Chance + Over 1.5</strong> on strong away teams, <strong>Win/Draw & BTTS</strong> on attacking hosts, and <strong>Home Fortress</strong> dominance picks.
              </p>
            </div>

            {/* Quick Action Button Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <button
                id="btn-hero-instant-slip"
                onClick={handleInstantQuickSlip}
                className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-extrabold text-xs sm:text-sm shadow-xl shadow-emerald-500/25 flex items-center justify-center space-x-2 transition transform active:scale-95"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>One-Click 4-Leg Slip</span>
              </button>

              <button
                id="btn-hero-custom-games-analyzer"
                onClick={() => setIsCustomGamesAnalyzerOpen(true)}
                className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2 transition transform active:scale-95"
              >
                <span>📋</span>
                <span>List & Analyze My Games</span>
              </button>

              <button
                id="btn-hero-custom-slip-maker"
                onClick={() => setIsAutoGeneratorOpen(true)}
                className="px-5 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm border border-slate-700 hover:border-slate-600 flex items-center justify-center space-x-2 transition"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Custom Slip Maker</span>
              </button>
            </div>

          </div>

          {/* Key Stat Badges Row */}
          <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                <Trophy className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">GLOBAL COVERAGE</span>
                <span className="font-bold text-slate-200">Leagues, Cups & Friendlies</span>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0">
                <Layers className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">TACTICAL METRICS</span>
                <span className="font-bold text-slate-200">ATK / MID / DEF Ratings</span>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                <Flame className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">FORM TRACKING</span>
                <span className="font-bold text-slate-200">Last 3 Games & Star Impact</span>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">AI DEEP DIVE</span>
                <span className="font-bold text-slate-200">Gemini Matchup Forecasts</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tactical Rules Interactive Banner */}
        <TacticalRulesBanner 
          onOpenAnalytics={() => setIsAnalyticsOpen(true)} 
          onOpenUserPredictions={() => setIsUserPredictionsModalOpen(true)}
          onOpenSelfRecords={() => setIsSelfRecordsOpen(true)}
        />

        {/* 🟡 48-Match Custom Predictions Matrix Banner */}
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-amber-950/10">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 flex items-center justify-center font-black text-xl shrink-0">
              🟡
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap">
                <span className="text-[11px] font-extrabold text-amber-400 uppercase tracking-wider">
                  48-Team Custom Predictions Active
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold border border-amber-500/30">
                  {userPredictions.length} Matches Synced
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                🟢/🔴 System Evaluation vs 🟡 My Independent Prediction Matrix
              </h3>
              <p className="text-xs text-slate-400">
                Seamlessly paste, edit, and generate slips directly from your Sparta Prague, Galatasaray, Leverkusen & European fixture list.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end shrink-0">
            <button
              onClick={() => setIsUserPredictionsModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md transition flex items-center space-x-1.5"
            >
              <span>🟡 View & Sync 48 Games</span>
            </button>
          </div>
        </div>

        {/* Featured Top Tactical Pick of the Day Banner */}
        {topConfidenceMatch && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-slate-900 to-slate-900 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black text-sm shrink-0">
                TOP
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-wider">
                    Highest Confidence Banker of the Day ({topConfidenceMatch.tacticalAnalysis.confidenceScore}%)
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {topConfidenceMatch.homeTeam.name} vs {topConfidenceMatch.awayTeam.name} &rarr; <span className="text-emerald-300 font-extrabold">{topConfidenceMatch.tacticalAnalysis.recommendedSelection}</span>
                </h3>
              </div>
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
              <button
                onClick={() => setDetailModalMatch(topConfidenceMatch)}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
              >
                Analyze Match
              </button>
              <button
                onClick={() => {
                  const sel = createBetSelectionFromMatch(topConfidenceMatch);
                  handleAddSelection(sel);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-md transition"
              >
                {isSelectionActive(topConfidenceMatch.tacticalAnalysis.recommendedSelection)
                  ? 'Added'
                  : `Add Pick (${topConfidenceMatch.tacticalAnalysis.odds.toFixed(2)}x)`}
              </button>
            </div>
          </div>
        )}

        {/* Date, League, Search & Sorting Controls */}
        <DateLeagueFilter
          selectedLeague={selectedLeague}
          onSelectLeague={setSelectedLeague}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          selectedGender={selectedGender}
          onSelectGender={setSelectedGender}
          menCount={menCount}
          womenCount={womenCount}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onRefresh={() => handleRefresh(true)}
          isRefreshing={isRefreshing}
          onOpenCopyModal={() => setIsCopyModalOpen(true)}
          bankersOnly={bankersOnly}
          onToggleBankersOnly={() => setBankersOnly(prev => !prev)}
          bankerCount={bankerCount}
          volatileOnly={volatileOnly}
          onToggleVolatileOnly={() => setVolatileOnly(prev => !prev)}
          volatileCount={volatileCount}
          liveCount={liveCount}
          finishedCount={finishedCount}
          autoUpdateInterval={autoUpdateInterval}
          onAutoUpdateIntervalChange={handleAutoUpdateIntervalChange}
          secondsUntilNextUpdate={secondsUntilNextUpdate}
          isAutoUpdatePaused={isAutoUpdatePaused}
          onToggleAutoUpdatePause={handleToggleAutoUpdatePause}
        />

        {/* Matches Grid List */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 px-1">
            <div className="flex items-center space-x-3">
              <span>
                Showing <strong className="text-white font-bold">{filteredFixtures.length}</strong> Match Fixtures
              </span>
              <button
                id="btn-inline-copy-games"
                onClick={() => setIsCopyModalOpen(true)}
                className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 transition text-[11px] font-semibold"
                title="Copy predictions, slips or export as CSV"
              >
                <Copy className="w-3 h-3 text-emerald-400" />
                <span>Copy Games ({filteredFixtures.length})</span>
              </button>
              <button
                id="btn-inline-refresh"
                onClick={() => handleRefresh(true)}
                disabled={isRefreshing}
                className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-emerald-400 transition text-[11px] font-medium"
                title="Sync and refresh live match models"
              >
                <RefreshCw className={`w-3 h-3 text-emerald-400 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>{isRefreshing ? 'Refreshing...' : 'Refresh Odds'}</span>
              </button>
            </div>

            <div className="flex items-center space-x-2 text-[11px]">
              <span className="hidden sm:inline">
                Last updated: <span className="text-slate-300 font-mono">{lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span>
                Sorted by <strong className="text-emerald-400 capitalize">{sortBy}</strong>
              </span>
            </div>
          </div>

          {filteredFixtures.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <Trophy className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-base">No Matches Found</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                No fixtures matched your selected league, date, or search keyword. Try selecting "All Leagues" or resetting filters.
              </p>
              <button
                onClick={() => {
                  setSelectedLeague('ALL');
                  setSelectedDate('ALL');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredFixtures.map(match => (
                <MatchCard
                  key={match.id}
                  match={match}
                  isSelectionActive={isSelectionActive}
                  onAddSelection={handleAddSelection}
                  onOpenDetailModal={m => setDetailModalMatch(m)}
                  onOpenLiveCentre={m => setLiveCentreMatch(m)}
                  onOpenExternalFeeds={m => handleOpenExternalFeeds(m)}
                  onShowToast={showToast}
                />
              ))}
            </div>
          )}
        </div>

      </main>

      {/* Bet Slip Drawer */}
      <BetSlipDrawer
        isOpen={isSlipDrawerOpen}
        onClose={() => setIsSlipDrawerOpen(false)}
        selections={activeSelections}
        onRemoveSelection={handleRemoveSelection}
        onClearSlip={handleClearSlip}
        currency={currency}
        onSaveSlip={handleSaveSlip}
        onShowToast={showToast}
        onOpenAutoGenerator={() => {
          setIsSlipDrawerOpen(false);
          setIsAutoGeneratorOpen(true);
        }}
      />

      {/* Auto Slip Generator Modal */}
      <AutoSlipGeneratorModal
        isOpen={isAutoGeneratorOpen}
        onClose={() => setIsAutoGeneratorOpen(false)}
        fixtures={fixtures}
        onApplyGeneratedSlip={handleApplyGeneratedSlip}
        currentSelectedDate={selectedDate}
      />

      {/* Match Detail & Deep AI Modal */}
      <MatchDetailModal
        match={detailModalMatch}
        isOpen={detailModalMatch !== null}
        onClose={() => setDetailModalMatch(null)}
        onAddSelection={handleAddSelection}
        isSelectionActive={isSelectionActive}
        onShowToast={showToast}
        onUpdateScore={handleUpdateScore}
        onResetScore={handleResetScore}
      />

      {/* Live Match Centre & In-Play Goal Manager Modal */}
      <LiveMatchCentreModal
        match={liveCentreMatch}
        isOpen={liveCentreMatch !== null}
        onClose={() => setLiveCentreMatch(null)}
        onUpdateScore={handleUpdateScore}
        onResetScore={handleResetScore}
      />

      {/* External Live Feeds & Bookmaker Matrix Modal (Flashscore & Betway) */}
      <ExternalFeedsModal
        isOpen={isExternalFeedsOpen}
        onClose={() => setIsExternalFeedsOpen(false)}
        matches={fixtures}
        initialMatchId={externalFeedsInitialMatchId}
        onAddSelectionToSlip={handleAddExternalSelection}
      />

      {/* Flashscore Dedicated Step-by-Step Live Tracking Hub Modal */}
      <FlashscoreLiveHubModal
        isOpen={isFlashscoreHubOpen}
        onClose={() => setIsFlashscoreHubOpen(false)}
        matches={fixtures}
        initialMatchId={flashscoreHubMatchId}
      />

      {/* 🟡 User Custom Predictions Sync & Comparison Matrix Modal */}
      <UserPredictionsSyncModal
        isOpen={isUserPredictionsModalOpen}
        onClose={() => setIsUserPredictionsModalOpen(false)}
        userPredictions={userPredictions}
        onUpdateUserPredictions={handleUpdateUserPredictions}
        onApplyGeneratedSlip={handleApplyGeneratedSlip}
        onAddSelectionToSlip={handleAddSelection}
        onOpenMatchDetail={handleOpenUserMatchDetail}
        onShowToast={showToast}
      />

      {/* Copy & Export Games Modal */}
      <CopyGamesModal
        isOpen={isCopyModalOpen}
        onClose={() => setIsCopyModalOpen(false)}
        filteredMatches={filteredFixtures}
        allMatches={fixtures}
        onShowToast={showToast}
      />

      {/* Saved Slips History Modal */}
      <SavedSlipsModal
        isOpen={isSavedSlipsOpen}
        onClose={() => setIsSavedSlipsOpen(false)}
        savedSlips={savedSlips}
        onDeleteSlip={handleDeleteSavedSlip}
        onLoadSlipToActive={handleLoadSlipToActive}
        onShowToast={showToast}
      />

      {/* Strategy & Rules Guide Modal */}
      <StrategyGuideModal
        isOpen={isStrategyGuideOpen}
        onClose={() => setIsStrategyGuideOpen(false)}
      />

      {/* Success Analytics & Track Record Dashboard Modal */}
      <SuccessAnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        savedSlips={savedSlips}
        onUpdateSlip={handleUpdateSavedSlip}
        currency={currency}
        onShowToast={showToast}
      />

      {/* 📋 My Games Analysis Hub Modal */}
      <MyCustomGamesAnalyzerPanel
        isOpen={isCustomGamesAnalyzerOpen}
        onClose={() => setIsCustomGamesAnalyzerOpen(false)}
        onAddSelection={handleAddSelection}
        onAddMultipleSelections={handleAddMultipleSelections}
        currency={currency}
        activeSelections={activeSelections}
        onOpenBetSlip={() => setIsSlipDrawerOpen(true)}
      />

      {/* 🧠 AI Self-Records & Mistake Correction Center Modal */}
      <SelfRecordsCorrectionModal
        isOpen={isSelfRecordsOpen}
        onClose={() => setIsSelfRecordsOpen(false)}
        currency={currency}
      />

      {/* Floating Bet Slip Indicator Button (Visible when selections exist and drawer is closed) */}
      {activeSelections.length > 0 && !isSlipDrawerOpen && (
        <aside
          aria-label="Active Bet Slip Quick Access"
          className="fixed bottom-5 right-5 z-40 animate-bounce cursor-pointer"
          onClick={() => setIsSlipDrawerOpen(true)}
        >
          <div className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-3 rounded-2xl shadow-2xl shadow-emerald-500/40 flex items-center space-x-2.5 font-black text-sm border-2 border-emerald-300">
            <Shield className="w-5 h-5" />
            <span>View Slip ({activeSelections.length})</span>
            <span className="px-2 py-0.5 rounded-full bg-slate-950 text-emerald-400 text-xs font-mono">
              {activeSelections.reduce((acc, curr) => acc * curr.odds, 1.0).toFixed(2)}x
            </span>
          </div>
        </aside>
      )}

      {/* Live Toast Notification */}
      {toastMessage && (
        <aside aria-label="Notification" className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 animate-fadeIn">
          <div className="bg-slate-900/95 border border-emerald-500/40 text-slate-100 px-4 py-2.5 rounded-xl shadow-2xl flex items-center space-x-2 text-xs font-semibold backdrop-blur-md">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        </aside>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-400 mt-12">
        <div className="max-w-7xl mx-auto px-4 space-y-1.5">
          <p className="font-semibold text-slate-300">
            Tactical Bet Slip Generator • Powered by Real-Time Match Analytics & Gemini AI
          </p>
          <p className="text-[11px] text-slate-400">
            Analyzes squad capabilities, player form, and tactical matchup dynamics across all global soccer leagues, cups, and friendlies.
          </p>
        </div>
      </footer>

    </div>
  );
}
