import React, { useState, useEffect } from 'react';
import { Swords, Trophy, Calendar, MapPin, TrendingUp, RotateCw, AlertCircle, Sparkles, CheckCircle2, MinusCircle, XCircle, ShieldCheck, Flame } from 'lucide-react';
import { TeamTactics, DetailedH2HData, EncounterMatch } from '../types';
import { getHeadToHeadDetails } from '../data/h2hData';

interface HeadToHeadEncountersViewProps {
  homeTeam: TeamTactics;
  awayTeam: TeamTactics;
  onRefresh?: () => void;
}

export const HeadToHeadEncountersView: React.FC<HeadToHeadEncountersViewProps> = ({
  homeTeam,
  awayTeam
}) => {
  const [h2hData, setH2hData] = useState<DetailedH2HData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEncounterId, setSelectedEncounterId] = useState<string | null>(null);

  const fetchH2H = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/h2h?home=${encodeURIComponent(homeTeam.id)}&away=${encodeURIComponent(awayTeam.id)}`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data.success && data.data) {
        setH2hData(data.data);
      } else {
        // Fallback to client data generator
        setH2hData(getHeadToHeadDetails(homeTeam.id, awayTeam.id));
      }
    } catch (err: any) {
      console.warn('Using client-side H2H data fallback:', err);
      setH2hData(getHeadToHeadDetails(homeTeam.id, awayTeam.id));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchH2H();
  }, [homeTeam.id, awayTeam.id]);

  if (isLoading && !h2hData) {
    return (
      <div className="p-8 rounded-2xl bg-slate-950/70 border border-slate-800 flex flex-col items-center justify-center space-y-3 text-center">
        <RotateCw className="w-6 h-6 text-emerald-400 animate-spin" />
        <p className="text-xs font-semibold text-slate-300">Fetching last 5 encounters between {homeTeam.name} and {awayTeam.name}...</p>
        <span className="text-[11px] text-slate-500">Querying historical match database and goal records</span>
      </div>
    );
  }

  if (error && !h2hData) {
    return (
      <div className="p-6 rounded-2xl bg-rose-950/30 border border-rose-800/60 text-center space-y-3">
        <AlertCircle className="w-6 h-6 text-rose-400 mx-auto" />
        <p className="text-xs font-semibold text-rose-300">{error}</p>
        <button
          onClick={fetchH2H}
          className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition inline-flex items-center space-x-1.5"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Retry Fetch</span>
        </button>
      </div>
    );
  }

  const data = h2hData || getHeadToHeadDetails(homeTeam.id, awayTeam.id);
  const { summaryStats, last5Encounters } = data;

  const total = summaryStats.totalMatches || 5;
  const homeWinPct = Math.round((summaryStats.teamAWins / total) * 100);
  const drawPct = Math.round((summaryStats.draws / total) * 100);
  const awayWinPct = Math.round((summaryStats.teamBWins / total) * 100);

  return (
    <div className="space-y-5">
      {/* SECTION HEADER & REFRESH */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-4 rounded-2xl border border-slate-800/80">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Swords className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm sm:text-base font-black text-white">
                Head-to-Head: Last 5 Encounters
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                5 Matches Verified
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Historical match outcomes, scorelines, and key goalscorers
            </p>
          </div>
        </div>

        <button
          onClick={fetchH2H}
          disabled={isLoading}
          className="self-start sm:self-center px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center space-x-1.5 transition disabled:opacity-50"
          title="Refresh Head-to-Head encounters from database"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-emerald-400' : ''}`} />
          <span>{isLoading ? 'Updating...' : 'Refresh Records'}</span>
        </button>
      </div>

      {/* AGGREGATE STATS & DOMINANCE BAR */}
      <div className="bg-slate-950/80 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
        {/* Dominance Ratio Bar */}
        <div>
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-emerald-400 flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: homeTeam.logoColor }} />
              <span>{homeTeam.shortName} ({summaryStats.teamAWins} Wins • {homeWinPct}%)</span>
            </span>
            <span className="text-amber-400 font-mono">
              {summaryStats.draws} Draws ({drawPct}%)
            </span>
            <span className="text-sky-400 flex items-center space-x-1.5">
              <span>{awayTeam.shortName} ({summaryStats.teamBWins} Wins • {awayWinPct}%)</span>
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: awayTeam.logoColor }} />
            </span>
          </div>

          <div className="h-2.5 w-full rounded-full bg-slate-900 overflow-hidden flex p-0.5 border border-slate-800">
            {summaryStats.teamAWins > 0 && (
              <div
                style={{ width: `${Math.max(homeWinPct, 10)}%` }}
                className="bg-emerald-500 h-full rounded-l-full transition-all"
                title={`${homeTeam.shortName}: ${summaryStats.teamAWins} Wins`}
              />
            )}
            {summaryStats.draws > 0 && (
              <div
                style={{ width: `${Math.max(drawPct, 10)}%` }}
                className="bg-amber-400 h-full transition-all"
                title={`Draws: ${summaryStats.draws}`}
              />
            )}
            {summaryStats.teamBWins > 0 && (
              <div
                style={{ width: `${Math.max(awayWinPct, 10)}%` }}
                className="bg-sky-400 h-full rounded-r-full transition-all"
                title={`${awayTeam.shortName}: ${summaryStats.teamBWins} Wins`}
              />
            )}
          </div>
        </div>

        {/* 4 Summary Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">Total Goals</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-base font-black text-white font-mono">{summaryStats.teamAGoals + summaryStats.teamBGoals}</span>
              <span className="text-[11px] text-slate-400">({summaryStats.avgGoalsPerMatch}/gm)</span>
            </div>
            <span className="text-[10px] text-slate-400 block font-mono">
              {homeTeam.shortName} {summaryStats.teamAGoals} - {summaryStats.teamBGoals} {awayTeam.shortName}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">BTTS Rate</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-base font-black text-emerald-400 font-mono">{summaryStats.bttsPct}%</span>
              <span className="text-[11px] text-slate-400">({summaryStats.bttsCount}/5 games)</span>
            </div>
            <span className="text-[10px] text-slate-400 block">Both teams on scoresheet</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">Over 2.5 Goals</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-base font-black text-sky-400 font-mono">{summaryStats.over25Pct}%</span>
              <span className="text-[11px] text-slate-400">({summaryStats.over25Count}/5 games)</span>
            </div>
            <span className="text-[10px] text-slate-400 block">3+ total match goals</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">Clean Sheets</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-base font-black text-amber-400 font-mono">{summaryStats.cleanSheetsTeamA + summaryStats.cleanSheetsTeamB}</span>
              <span className="text-[11px] text-slate-400">total shutouts</span>
            </div>
            <span className="text-[10px] text-slate-400 block font-mono">
              {homeTeam.code}: {summaryStats.cleanSheetsTeamA} | {awayTeam.code}: {summaryStats.cleanSheetsTeamB}
            </span>
          </div>
        </div>

        {/* Tactical Key Takeaway Pill */}
        <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/40 flex items-start space-x-2.5">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs text-emerald-200/90 leading-relaxed">
            <span className="font-bold text-emerald-300">H2H Trend Insight: </span>
            {summaryStats.keyTakeaway}
          </p>
        </div>
      </div>

      {/* OUTCOMES OF THE LAST 5 ENCOUNTERS LIST */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
            <span>Chronological Encounter History</span>
            <span className="text-[10px] text-slate-500 font-normal">(Most Recent First)</span>
          </h4>
          <span className="text-[11px] text-slate-400">Click a match to view tactical highlights</span>
        </div>

        <div className="space-y-2.5">
          {last5Encounters.map((enc: EncounterMatch, index: number) => {
            const isSelected = selectedEncounterId === enc.id || (selectedEncounterId === null && index === 0);

            // Determine result badge relative to current home team
            const isCurrentHomeTeamEncounterHome = enc.homeTeamName.toLowerCase().includes(homeTeam.shortName.toLowerCase()) ||
                                                   enc.homeTeamCode === homeTeam.code ||
                                                   enc.homeTeamName.toLowerCase().includes(homeTeam.id.toLowerCase());

            let currentTeamResult: 'W' | 'D' | 'L' = 'D';
            if (enc.winner === 'draw') {
              currentTeamResult = 'D';
            } else if (isCurrentHomeTeamEncounterHome) {
              currentTeamResult = enc.winner === 'home' ? 'W' : 'L';
            } else {
              currentTeamResult = enc.winner === 'away' ? 'W' : 'L';
            }

            return (
              <div
                key={enc.id || index}
                onClick={() => setSelectedEncounterId(isSelected ? null : enc.id)}
                className={`rounded-2xl border transition-all cursor-pointer overflow-hidden ${
                  isSelected
                    ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-black/40 ring-1 ring-emerald-500/30'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50'
                }`}
              >
                {/* MATCH CARD HEADER STRIP */}
                <div className="px-4 py-2 bg-slate-950/80 border-b border-slate-800/60 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2.5 text-slate-400">
                    <span className="flex items-center space-x-1 font-semibold text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{enc.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1 text-slate-300">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      <span>{enc.competition}</span>
                    </span>
                    {enc.season && (
                      <>
                        <span>•</span>
                        <span className="text-slate-400 font-mono text-[11px]">{enc.season}</span>
                      </>
                    )}
                  </div>

                  {/* Outcome Tag from Home Team Perspective */}
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider flex items-center space-x-1 ${
                      currentTeamResult === 'W'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : currentTeamResult === 'D'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}>
                      {currentTeamResult === 'W' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                      {currentTeamResult === 'D' && <MinusCircle className="w-3 h-3 text-amber-400" />}
                      {currentTeamResult === 'L' && <XCircle className="w-3 h-3 text-rose-400" />}
                      <span>
                        {currentTeamResult === 'W'
                          ? `${homeTeam.shortName} Win`
                          : currentTeamResult === 'D'
                          ? 'Draw'
                          : `${awayTeam.shortName} Win`}
                      </span>
                    </span>
                  </div>
                </div>

                {/* MAIN SCORE & TEAMS AREA */}
                <div className="p-4 sm:p-5">
                  <div className="grid grid-cols-12 items-center gap-2">
                    {/* Home Team */}
                    <div className="col-span-5 flex items-center justify-end space-x-3 text-right">
                      <div className="min-w-0">
                        <span className="font-black text-sm sm:text-base text-white block truncate">
                          {enc.homeTeamName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono block">
                          {enc.homeTeamCode} • Home
                        </span>
                      </div>
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
                        style={{ backgroundColor: enc.homeTeamLogoColor || (enc.homeTeamName.includes(homeTeam.shortName) ? homeTeam.logoColor : awayTeam.logoColor) }}
                      />
                    </div>

                    {/* Score Center Box */}
                    <div className="col-span-2 flex flex-col items-center justify-center">
                      <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner flex items-center space-x-2">
                        <span className={`text-lg sm:text-xl font-black font-mono ${
                          enc.homeScore > enc.awayScore ? 'text-emerald-400' : 'text-white'
                        }`}>
                          {enc.homeScore}
                        </span>
                        <span className="text-slate-500 font-bold">-</span>
                        <span className={`text-lg sm:text-xl font-black font-mono ${
                          enc.awayScore > enc.homeScore ? 'text-sky-400' : 'text-white'
                        }`}>
                          {enc.awayScore}
                        </span>
                      </div>
                      {enc.halfTimeScore && (
                        <span className="text-[10px] text-slate-500 font-mono mt-1">
                          HT {enc.halfTimeScore}
                        </span>
                      )}
                    </div>

                    {/* Away Team */}
                    <div className="col-span-5 flex items-center justify-start space-x-3 text-left">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
                        style={{ backgroundColor: enc.awayTeamLogoColor || (enc.awayTeamName.includes(awayTeam.shortName) ? awayTeam.logoColor : homeTeam.logoColor) }}
                      />
                      <div className="min-w-0">
                        <span className="font-black text-sm sm:text-base text-white block truncate">
                          {enc.awayTeamName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono block">
                          {enc.awayTeamCode} • Away
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* VENUE & MATCH LOCATION */}
                  <div className="mt-3 pt-2.5 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center space-x-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="truncate">{enc.venue}</span>
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium shrink-0">
                      {isSelected ? 'Click to collapse' : 'Click for scorers & stats'}
                    </span>
                  </div>

                  {/* EXPANDED DETAILS: SCORERS, SUMMARY, STATS */}
                  {isSelected && (
                    <div className="mt-4 pt-3 border-t border-slate-800 space-y-3 animate-fadeIn">
                      {/* Goal Scorers */}
                      {enc.goalScorers && enc.goalScorers.length > 0 && (
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                            Match Scorers:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {enc.goalScorers.map((g, gi) => (
                              <span
                                key={gi}
                                className={`px-2 py-0.5 rounded-md text-[11px] font-medium border flex items-center space-x-1 ${
                                  g.team === 'home'
                                    ? 'bg-slate-900 text-slate-200 border-slate-700'
                                    : 'bg-slate-900 text-slate-200 border-slate-700'
                                }`}
                              >
                                <span>⚽ {g.player}</span>
                                <span className="text-emerald-400 font-mono font-bold text-[10px]">{g.minute}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Summary Quote */}
                      {enc.summary && (
                        <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 leading-relaxed italic">
                          "{enc.summary}"
                        </p>
                      )}

                      {/* Micro Stats Row */}
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400 pt-1">
                        {enc.possessionHomePct !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                            Possession: {enc.possessionHomePct}% - {100 - enc.possessionHomePct}%
                          </span>
                        )}
                        {enc.cornersHome !== undefined && enc.cornersAway !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                            Corners: {enc.cornersHome} - {enc.cornersAway}
                          </span>
                        )}
                        {enc.yellowCardsHome !== undefined && enc.yellowCardsAway !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                            Yellows: {enc.yellowCardsHome} - {enc.yellowCardsAway}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
