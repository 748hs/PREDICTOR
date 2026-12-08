import React, { useState } from 'react';
import { Search, Calendar, Filter, RefreshCw, Copy, Sparkles, Activity, Clock, Play, Pause, ChevronDown, AlertTriangle } from 'lucide-react';
import { getDailyDates } from '../data/fixturesData';

interface DateLeagueFilterProps {
  selectedLeague: string;
  onSelectLeague: (leagueCode: string) => void;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  selectedGender?: 'all' | 'men' | 'women';
  onSelectGender?: (gender: 'all' | 'men' | 'women') => void;
  menCount?: number;
  womenCount?: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: 'time' | 'confidence' | 'goals';
  onSortChange: (sort: 'time' | 'confidence' | 'goals') => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  onOpenCopyModal?: () => void;
  bankersOnly?: boolean;
  onToggleBankersOnly?: () => void;
  bankerCount?: number;
  volatileOnly?: boolean;
  onToggleVolatileOnly?: () => void;
  volatileCount?: number;
  liveCount?: number;
  finishedCount?: number;
  autoUpdateInterval?: number; // in seconds (0 = manual)
  onAutoUpdateIntervalChange?: (seconds: number) => void;
  secondsUntilNextUpdate?: number;
  isAutoUpdatePaused?: boolean;
  onToggleAutoUpdatePause?: () => void;
}

export const DateLeagueFilter: React.FC<DateLeagueFilterProps> = ({
  selectedLeague,
  onSelectLeague,
  selectedDate,
  onSelectDate,
  selectedGender = 'all',
  onSelectGender,
  menCount = 0,
  womenCount = 0,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onRefresh,
  isRefreshing = false,
  onOpenCopyModal,
  bankersOnly = false,
  onToggleBankersOnly,
  bankerCount = 0,
  volatileOnly = false,
  onToggleVolatileOnly,
  volatileCount = 0,
  liveCount = 0,
  finishedCount = 0,
  autoUpdateInterval = 10,
  onAutoUpdateIntervalChange,
  secondsUntilNextUpdate = 10,
  isAutoUpdatePaused = false,
  onToggleAutoUpdatePause,
}) => {
  const [showAutoUpdateMenu, setShowAutoUpdateMenu] = useState<boolean>(false);

  const leagues = [
    { code: 'ALL', name: 'All Leagues', icon: '🌍' },
    { code: 'SUPERLIG', name: 'Süper Lig', icon: '🇹🇷' },
    { code: 'EPL', name: 'Premier League', icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { code: 'LALIGA', name: 'La Liga', icon: '🇪🇸' },
    { code: 'BUNDESLIGA', name: 'Bundesliga', icon: '🇩🇪' },
    { code: 'SERIEA', name: 'Serie A', icon: '🇮🇹' },
    { code: 'LIGUE1', name: 'Ligue 1', icon: '🇫🇷' },
    { code: 'SCOTPREM', name: 'Scottish Prem', icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
    { code: 'EREDIVISIE', name: 'Eredivisie', icon: '🇳🇱' },
    { code: 'LIGA_CZ', name: '1. Liga (Czech)', icon: '🇨🇿' },
    { code: 'GREECE', name: 'Super League', icon: '🇬🇷' },
    { code: 'ELITESERIEN', name: 'Eliteserien', icon: '🇳🇴' },
    { code: 'PROLEAGUE', name: 'Pro League', icon: '🇧🇪' },
    { code: 'MLS', name: 'MLS', icon: '🇺🇸' },
    { code: 'SWISS', name: 'Super League', icon: '🇨🇭' },
    { code: 'CUPS', name: 'Cups & Pokal', icon: '🏆' },
    { code: 'GLOBAL', name: 'Global / Other', icon: '🌐' }
  ];

  const totalMatchesCount = menCount + womenCount;

  const { 
    today, 
    todayDisplay, 
    tomorrow, 
    tomorrowDisplay, 
    day2, 
    day2Display, 
    day3, 
    day3Display, 
    day4, 
    day4Display, 
    day5, 
    day5Display, 
    day6, 
    day6Display 
  } = getDailyDates();

  const dateOptions = [
    { id: 'ALL', label: totalMatchesCount > 0 ? `🌟 All Matchdays (${totalMatchesCount})` : '🌟 All Matchdays' },
    { id: tomorrow, label: `Tomorrow (${tomorrowDisplay})` },
    { id: day2, label: `${day2Display}` },
    { id: day3, label: `⚽ Fri (${day3Display.split(',')[1]?.trim() || day3Display})` },
    { id: day4, label: `🏆 Sat (Weekend - ${day4Display.split(',')[1]?.trim() || day4Display})` },
    { id: day5, label: `🔥 Sun (Weekend - ${day5Display.split(',')[1]?.trim() || day5Display})` },
    { id: day6, label: `Mon (${day6Display.split(',')[1]?.trim() || day6Display})` },
    ...(liveCount > 0
      ? [{ id: 'LIVE', label: `🔴 Live (${liveCount})`, isLivePill: true }]
      : []),
    ...(finishedCount > 0
      ? [{ id: 'FINISHED', label: `Finished FT (${finishedCount})` }]
      : [])
  ];

  const intervalOptions = [
    { value: 10, label: 'Every 10s (Fast Live - Default)' },
    { value: 20, label: 'Every 20s (Balanced)' },
    { value: 30, label: 'Every 30s' },
    { value: 60, label: 'Every 1 min' },
    { value: 0, label: 'Manual Only (Paused)' }
  ];

  return (
    <div className="space-y-3.5 mb-6">
      
      {/* Top Search & Controls Row */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="input-search-match"
            type="text"
            placeholder="Search from your 359 registered master teams (e.g. Real Madrid, Galatasaray, Bodø/Glimt, Al Nassr)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
          />
        </div>

        {/* Auto-Update Pill, Sort & Action Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          
          {/* Auto-Update Live Ticker Pill */}
          {onAutoUpdateIntervalChange && (
            <div className="relative">
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl text-xs overflow-hidden shadow-sm">
                <button
                  type="button"
                  id="btn-toggle-auto-sync"
                  onClick={onToggleAutoUpdatePause}
                  className={`flex items-center space-x-1.5 px-3 py-2 transition font-medium ${
                    isAutoUpdatePaused || autoUpdateInterval === 0
                      ? 'text-amber-400 hover:text-amber-300 bg-amber-500/10'
                      : 'text-emerald-400 hover:text-emerald-300 bg-emerald-500/10'
                  }`}
                  title={isAutoUpdatePaused ? 'Resume live automatic game updates' : 'Pause automatic live updates'}
                >
                  <span className={`w-2 h-2 rounded-full ${isAutoUpdatePaused || autoUpdateInterval === 0 ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
                  <span className="hidden sm:inline font-semibold">Auto-Update:</span>
                  <span className="font-mono font-bold">
                    {isAutoUpdatePaused || autoUpdateInterval === 0 ? 'Paused' : `${secondsUntilNextUpdate}s`}
                  </span>
                </button>

                <button
                  type="button"
                  id="btn-auto-update-menu"
                  onClick={() => setShowAutoUpdateMenu(prev => !prev)}
                  className="px-2 py-2 text-slate-400 hover:text-slate-200 border-l border-slate-800 hover:bg-slate-800 transition"
                  title="Configure Auto-Update Frequency"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Interval Dropdown Menu */}
              {showAutoUpdateMenu && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setShowAutoUpdateMenu(false)}
                  />
                  <div className="absolute right-0 mt-1.5 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-40 text-xs">
                    <div className="px-2.5 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800/80 mb-1">
                      Auto-Update Interval
                    </div>
                    {intervalOptions.map(opt => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          onAutoUpdateIntervalChange(opt.value);
                          setShowAutoUpdateMenu(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between transition ${
                          autoUpdateInterval === opt.value
                            ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                            : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {autoUpdateInterval === opt.value && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Sort Selector */}
          <div className="flex items-center space-x-1.5 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              id="select-sort-fixtures"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as any)}
              aria-label="Sort Match Fixtures"
              className="bg-transparent text-slate-300 text-xs py-0.5 pr-1 focus:ring-0 outline-none cursor-pointer font-medium"
            >
              <option value="confidence" className="bg-slate-900">AI Confidence</option>
              <option value="time" className="bg-slate-900">Kickoff Time</option>
              <option value="goals" className="bg-slate-900">Goal Expectancy</option>
            </select>
          </div>

          {/* Copy Games Quick Trigger */}
          {onOpenCopyModal && (
            <button
              type="button"
              id="btn-filter-copy-games"
              onClick={onOpenCopyModal}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-400 text-xs font-semibold flex items-center space-x-1.5 transition shadow-sm"
              title="Copy and export matches, predictions, and bet slips"
            >
              <Copy className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Copy</span>
            </button>
          )}

          {/* Manual Refresh Trigger */}
          {onRefresh && (
            <button
              id="btn-filter-refresh"
              onClick={onRefresh}
              disabled={isRefreshing}
              className={`p-2 rounded-xl border transition flex items-center justify-center ${
                isRefreshing
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white'
              }`}
              title="Sync match models and live market odds now"
              aria-label="Refresh Fixtures"
            >
              <RefreshCw className={`w-4 h-4 text-emerald-400 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>

      </div>

      {/* Gender Category & Date Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        {/* Gender Toggle Pill Group */}
        {onSelectGender && (
          <div className="inline-flex p-1 bg-slate-900/90 border border-slate-800 rounded-xl space-x-1 shrink-0 shadow-sm">
            <button
              type="button"
              id="btn-gender-filter-all"
              onClick={() => onSelectGender('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center space-x-1.5 ${
                selectedGender === 'all'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>⚽</span>
              <span>All Football</span>
              {totalMatchesCount > 0 && (
                <span className="text-[10px] opacity-70 ml-0.5">({totalMatchesCount})</span>
              )}
            </button>

            <button
              type="button"
              id="btn-gender-filter-men"
              onClick={() => onSelectGender('men')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center space-x-1.5 ${
                selectedGender === 'men'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>👨</span>
              <span>Men's Teams</span>
              {menCount > 0 && (
                <span className="text-[10px] font-mono font-bold bg-slate-800 px-1.5 py-0.5 rounded-full text-slate-300">
                  {menCount}
                </span>
              )}
            </button>

            <button
              type="button"
              id="btn-gender-filter-women"
              onClick={() => onSelectGender('women')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center space-x-1.5 ${
                selectedGender === 'women'
                  ? 'bg-fuchsia-500/25 text-fuchsia-300 border border-fuchsia-500/40 shadow-sm ring-1 ring-fuchsia-500/30'
                  : 'text-fuchsia-400/80 hover:text-fuchsia-300 hover:bg-fuchsia-950/20'
              }`}
            >
              <span>👩</span>
              <span>Women's Teams</span>
              {womenCount > 0 && (
                <span className="text-[10px] font-mono font-bold bg-fuchsia-950/80 text-fuchsia-300 px-1.5 py-0.5 rounded-full border border-fuchsia-700/50">
                  {womenCount}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Date Selector Tabs */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
          <Calendar className="w-4 h-4 text-slate-400 hidden md:block mr-1 shrink-0" />
          {dateOptions.map((d) => (
            <button
              key={d.id}
              id={`tab-date-${d.id}`}
              onClick={() => onSelectDate(d.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center space-x-1.5 ${
                selectedDate === d.id
                  ? d.id === 'LIVE'
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                    : 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : d.id === 'LIVE'
                  ? 'bg-rose-950/40 text-rose-300 border border-rose-800/50 hover:bg-rose-900/40 animate-pulse'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>{d.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* League Filter Chips & Bankers Toggle */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {onToggleBankersOnly && (
          <button
            id="btn-filter-bankers-only"
            type="button"
            onClick={onToggleBankersOnly}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition border ${
              bankersOnly
                ? 'bg-gradient-to-r from-amber-500/25 to-yellow-500/25 text-amber-300 border-amber-500/60 shadow-md shadow-amber-950/40 ring-1 ring-amber-500/30'
                : 'bg-slate-900/90 text-amber-400/90 border-amber-500/30 hover:border-amber-500/60 hover:bg-amber-950/20'
            }`}
            title="Filter to high-probability games with confidence exceeding 85%"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>Bankers Only ({bankerCount})</span>
          </button>
        )}

        {onToggleVolatileOnly && (
          <button
            id="btn-filter-volatile-only"
            type="button"
            onClick={onToggleVolatileOnly}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition border ${
              volatileOnly
                ? 'bg-amber-500/25 text-amber-300 border-amber-500/70 shadow-md shadow-amber-950/40 ring-1 ring-amber-500/30'
                : 'bg-slate-900/90 text-amber-300/80 border-amber-500/30 hover:border-amber-500/60 hover:bg-amber-950/20'
            }`}
            title="Filter to volatile fixtures with < 5% gap (Draw / Stalemate trap risk)"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>Volatile &lt;5% ({volatileCount})</span>
          </button>
        )}

        {leagues.map((l) => (
          <button
            key={l.code}
            id={`filter-league-${l.code}`}
            onClick={() => onSelectLeague(l.code)}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition border ${
              selectedLeague === l.code && !bankersOnly
                ? 'bg-slate-800 text-emerald-400 border-emerald-500/40 shadow-sm font-bold'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <span>{l.icon}</span>
            <span>{l.name}</span>
          </button>
        ))}
      </div>

    </div>
  );
};
