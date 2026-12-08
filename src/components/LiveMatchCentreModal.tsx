import React, { useState } from 'react';
import { MatchFixture, LiveMatchEvent, MatchStatus } from '../types';
import { 
  Activity, X, Plus, Minus, Clock, Shield, Sparkles, CheckCircle2, 
  Flame, Award, RotateCcw, UserPlus, Flag, AlertCircle, Play, Pause 
} from 'lucide-react';

interface LiveMatchCentreModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: MatchFixture | null;
  onUpdateScore: (
    matchId: string, 
    homeGoals: number, 
    awayGoals: number, 
    minute?: number, 
    status?: MatchStatus, 
    event?: LiveMatchEvent
  ) => void;
  onResetScore?: (matchId: string) => void;
}

export const LiveMatchCentreModal: React.FC<LiveMatchCentreModalProps> = ({
  isOpen,
  onClose,
  match,
  onUpdateScore,
  onResetScore
}) => {
  const [newScorerName, setNewScorerName] = useState<string>('');
  const [newScorerTeam, setNewScorerTeam] = useState<'home' | 'away'>('away');
  const [newScorerMinute, setNewScorerMinute] = useState<number>(78);
  const [newAssistBy, setNewAssistBy] = useState<string>('');
  const [showAddEventForm, setShowAddEventForm] = useState<boolean>(false);

  if (!isOpen || !match) return null;

  const currentHome = match.liveScore?.home ?? 0;
  const currentAway = match.liveScore?.away ?? 0;
  const currentMinute = match.liveMinute ?? 78;
  const totalGoals = currentHome + currentAway;

  // Key player suggestions for quick scorer adding
  const homePlayers = match.homeTeam.keyPlayers?.map(p => p.name) || [match.homeTeam.shortName + ' Forward'];
  const awayPlayers = match.awayTeam.keyPlayers?.map(p => p.name) || [match.awayTeam.shortName + ' Forward'];

  // Check tactical market outcomes live
  const isOver15Hit = totalGoals >= 2;
  const isOver25Hit = totalGoals >= 3;
  const isBttsHit = currentHome > 0 && currentAway > 0;
  const isAwayX2Winning = currentAway >= currentHome;
  const isHome1XWinning = currentHome >= currentAway;

  const handleQuickGoal = (team: 'home' | 'away') => {
    const updatedHome = team === 'home' ? currentHome + 1 : currentHome;
    const updatedAway = team === 'away' ? currentAway + 1 : currentAway;
    const defaultScorer = team === 'home' ? homePlayers[0] : awayPlayers[0];

    const newEvent: LiveMatchEvent = {
      id: `ev-${Date.now()}`,
      minute: currentMinute,
      type: 'goal',
      team,
      teamName: team === 'home' ? match.homeTeam.name : match.awayTeam.name,
      playerName: defaultScorer,
      description: `Live Goal by ${defaultScorer} for ${team === 'home' ? match.homeTeam.shortName : match.awayTeam.shortName}`
    };

    onUpdateScore(match.id, updatedHome, updatedAway, currentMinute, match.status === 'upcoming' ? 'live' : match.status, newEvent);
  };

  const handleAdjustGoal = (team: 'home' | 'away', delta: number) => {
    const nextHome = team === 'home' ? Math.max(0, currentHome + delta) : currentHome;
    const nextAway = team === 'away' ? Math.max(0, currentAway + delta) : currentAway;
    onUpdateScore(match.id, nextHome, nextAway, currentMinute, match.status);
  };

  const handleAdjustMinute = (delta: number) => {
    const nextMin = Math.min(90, Math.max(1, currentMinute + delta));
    onUpdateScore(match.id, currentHome, currentAway, nextMin, match.status);
  };

  const handleStatusChange = (newStatus: MatchStatus) => {
    const nextMin = newStatus === 'halftime' ? 45 : newStatus === 'finished' ? 90 : currentMinute;
    onUpdateScore(match.id, currentHome, currentAway, nextMin, newStatus);
  };

  const handleAddNewCustomEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScorerName.trim()) return;

    const updatedHome = newScorerTeam === 'home' ? currentHome + 1 : currentHome;
    const updatedAway = newScorerTeam === 'away' ? currentAway + 1 : currentAway;

    const event: LiveMatchEvent = {
      id: `ev-${Date.now()}`,
      minute: newScorerMinute,
      type: 'goal',
      team: newScorerTeam,
      teamName: newScorerTeam === 'home' ? match.homeTeam.name : match.awayTeam.name,
      playerName: newScorerName.trim(),
      assistBy: newAssistBy.trim() || undefined,
      description: `Goal logged: ${newScorerName.trim()} (${newScorerMinute}')`
    };

    onUpdateScore(match.id, updatedHome, updatedAway, Math.max(currentMinute, newScorerMinute), 'live', event);
    setNewScorerName('');
    setNewAssistBy('');
    setShowAddEventForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <span className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <Activity className="w-4 h-4 animate-pulse" />
            </span>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Live Match Centre</span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                <span className="text-xs text-slate-400 font-mono">
                  {match.status === 'live' ? `${match.liveMinute || currentMinute}' In-Play` : match.status.toUpperCase()}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-black text-white">
                {match.homeTeam.name} vs {match.awayTeam.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Big Live Scoreboard */}
        <div className="p-5 sm:p-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 text-center">
          
          <div className="flex items-center justify-center space-x-2 mb-3 flex-wrap gap-1">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-black animate-pulse flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>{match.status === 'halftime' ? 'HALF TIME BREAK' : match.status === 'finished' ? 'FULL TIME (FT)' : `LIVE ${currentMinute}'`}</span>
            </span>

            {(match.gender === 'women' || match.homeTeam.gender === 'women' || match.awayTeam.gender === 'women') ? (
              <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500/25 border border-fuchsia-500/50 text-fuchsia-300 text-xs font-bold flex items-center space-x-1">
                <span>👩</span>
                <span>Women's Football</span>
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium flex items-center space-x-1">
                <span>👨</span>
                <span>Men's Football</span>
              </span>
            )}

            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-300 font-semibold">{match.league}</span>
          </div>

          <div className="grid grid-cols-7 items-center gap-2 max-w-lg mx-auto my-2">
            {/* Home Team */}
            <div className="col-span-3 text-right">
              <div className="font-extrabold text-slate-100 text-sm sm:text-base truncate">
                {match.homeTeam.name}
              </div>
              <div className="text-[11px] text-slate-400">
                {match.homeTeam.formation?.shape || '4-3-3'}
              </div>
            </div>

            {/* Score */}
            <div className="col-span-1 flex flex-col items-center justify-center">
              <div className="px-3.5 py-1.5 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner flex items-center space-x-2">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">{currentHome}</span>
                <span className="text-slate-500 font-bold text-lg">-</span>
                <span className={`text-2xl sm:text-3xl font-black font-mono ${currentAway >= 3 ? 'text-emerald-400' : 'text-white'}`}>
                  {currentAway}
                </span>
              </div>
            </div>

            {/* Away Team */}
            <div className="col-span-3 text-left">
              <div className="font-extrabold text-slate-100 text-sm sm:text-base truncate flex items-center space-x-1">
                <span>{match.awayTeam.name}</span>
                {currentAway >= 3 && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                    3 GOALS
                  </span>
                )}
              </div>
              <div className="text-[11px] text-slate-400">
                {match.awayTeam.formation?.shape || '4-3-3'}
              </div>
            </div>
          </div>

          {/* Winning Tactical Bet Status Live */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 pt-3 border-t border-slate-800/80">
            {isOver15Hit && (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Over 1.5 Goals HIT ({totalGoals} Goals)</span>
              </span>
            )}
            {isOver25Hit && (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Over 2.5 Goals HIT</span>
              </span>
            )}
            {isAwayX2Winning && (
              <span className="px-2.5 py-1 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center space-x-1">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>{match.awayTeam.shortName} X2 Shield Active (Winning)</span>
              </span>
            )}
            {isBttsHit && (
              <span className="px-2.5 py-1 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold flex items-center space-x-1">
                <Flame className="w-3.5 h-3.5 text-purple-400" />
                <span>BTTS Yes HIT</span>
              </span>
            )}
          </div>
        </div>

        {/* Quick Goal & Status Controls */}
        <div className="p-4 sm:p-5 space-y-4 max-h-[60vh] overflow-y-auto">
          
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Quick Live Score Updater</span>
              </span>
              <span className="text-[11px] text-slate-400">Click to instantly sync real-life score</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Home Team Goal Stepper */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div className="truncate pr-2">
                  <div className="text-xs font-bold text-slate-200 truncate">{match.homeTeam.shortName}</div>
                  <div className="text-[10px] text-slate-400">{currentHome} Goal(s)</div>
                </div>
                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleAdjustGoal('home', -1)}
                    disabled={currentHome <= 0}
                    className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 flex items-center justify-center transition"
                    title="Subtract 1 goal"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickGoal('home')}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1 shadow-sm transition"
                    title={`Add goal for ${match.homeTeam.name}`}
                  >
                    <Plus className="w-3 h-3" />
                    <span>Goal</span>
                  </button>
                </div>
              </div>

              {/* Away Team Goal Stepper */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div className="truncate pr-2">
                  <div className="text-xs font-bold text-slate-200 truncate">{match.awayTeam.shortName}</div>
                  <div className="text-[10px] text-slate-400">{currentAway} Goal(s)</div>
                </div>
                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleAdjustGoal('away', -1)}
                    disabled={currentAway <= 0}
                    className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 flex items-center justify-center transition"
                    title="Subtract 1 goal"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickGoal('away')}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1 shadow-sm transition"
                    title={`Add goal for ${match.awayTeam.name}`}
                  >
                    <Plus className="w-3 h-3" />
                    <span>Goal</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Period & Minute Adjuster */}
            <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-slate-800/80">
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] text-slate-400 font-medium">Period:</span>
                {(['live', 'halftime', 'finished'] as MatchStatus[]).map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleStatusChange(st)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase transition ${
                      match.status === st
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {st === 'live' ? 'Live (2H)' : st === 'halftime' ? 'Half Time' : 'Full Time (FT)'}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <span className="text-[11px] text-slate-300 font-mono">{currentMinute}'</span>
                <button
                  type="button"
                  onClick={() => handleAdjustMinute(-5)}
                  className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
                >
                  -5m
                </button>
                <button
                  type="button"
                  onClick={() => handleAdjustMinute(5)}
                  className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
                >
                  +5m
                </button>
              </div>
            </div>
          </div>

          {/* Goalscorers & Live Events Timeline */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                <Flag className="w-3.5 h-3.5 text-emerald-400" />
                <span>Live Goals & Events Timeline</span>
              </span>

              <button
                type="button"
                onClick={() => setShowAddEventForm(prev => !prev)}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center space-x-1 transition"
              >
                <Plus className="w-3 h-3" />
                <span>{showAddEventForm ? 'Cancel' : 'Log Goalscorer'}</span>
              </button>
            </div>

            {/* Add Custom Goalscorer Event Form */}
            {showAddEventForm && (
              <form onSubmit={handleAddNewCustomEvent} className="p-3 bg-slate-900 border border-slate-800 rounded-xl mb-3 space-y-2.5">
                <div className="text-[11px] font-bold text-slate-300">Log Goalscorer</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-0.5">Scoring Team</label>
                    <select
                      value={newScorerTeam}
                      onChange={(e) => setNewScorerTeam(e.target.value as 'home' | 'away')}
                      className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 outline-none"
                    >
                      <option value="away">{match.awayTeam.name}</option>
                      <option value="home">{match.homeTeam.name}</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-0.5">Player Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Robert Lewandowski, Lamine Yamal"
                      value={newScorerName}
                      onChange={(e) => setNewScorerName(e.target.value)}
                      className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-0.5">Minute</label>
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={newScorerMinute}
                      onChange={(e) => setNewScorerMinute(parseInt(e.target.value, 10) || 78)}
                      className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"
                  >
                    Save Goal
                  </button>
                </div>
              </form>
            )}

            {/* Events List */}
            {match.liveEvents && match.liveEvents.length > 0 ? (
              <div className="space-y-2">
                {match.liveEvents.map((ev, idx) => (
                  <div
                    key={ev.id || idx}
                    className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition ${
                      ev.team === 'away'
                        ? 'bg-slate-900/90 border-slate-800'
                        : 'bg-slate-900/60 border-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className="w-8 py-0.5 text-center rounded bg-slate-800 text-emerald-400 font-mono font-bold text-[11px]">
                        {ev.minute}'
                      </span>
                      <div>
                        <div className="font-bold text-slate-200 flex items-center space-x-1.5">
                          <span>{ev.type === 'goal' ? '⚽' : ev.type === 'yellow_card' ? '🟨' : '🟥'}</span>
                          <span>{ev.playerName}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({ev.teamName})</span>
                        </div>
                        {ev.assistBy && (
                          <div className="text-[10px] text-slate-400">
                            Assist: {ev.assistBy}
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="text-[10px] font-semibold text-emerald-400">
                      {ev.description || 'Goal'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 text-xs text-slate-400">
                No goal events recorded yet for this game. Use the quick buttons above to log goals!
              </div>
            )}
          </div>

          {/* Reset button */}
          {onResetScore && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => onResetScore(match.id)}
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center space-x-1 transition"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset to Default Model Score</span>
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
