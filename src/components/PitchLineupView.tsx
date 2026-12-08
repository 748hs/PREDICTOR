import React, { useState } from 'react';
import { TeamTactics, StartingPlayer } from '../types';
import { Shield, Activity, AlertCircle, Award, Users, Swords, Layers } from 'lucide-react';
import { TacticalFormationMatchupView } from './TacticalFormationMatchupView';

interface PitchLineupViewProps {
  homeTeam: TeamTactics;
  awayTeam: TeamTactics;
}

export const PitchLineupView: React.FC<PitchLineupViewProps> = ({ homeTeam, awayTeam }) => {
  const [viewMode, setViewMode] = useState<'matchup' | 'home' | 'away'>('matchup');
  const [selectedPlayer, setSelectedPlayer] = useState<StartingPlayer | null>(null);

  const homeShape = homeTeam.formation?.shape || '4-3-3';
  const awayShape = awayTeam.formation?.shape || '4-2-3-1';

  const activeTeam = viewMode === 'away' ? awayTeam : homeTeam;
  const formation = activeTeam.formation;
  const startingXI = activeTeam.startingXI || [];
  const bench = activeTeam.bench || [];

  return (
    <div className="space-y-4">
      {/* Top View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-slate-950 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none w-full sm:w-auto">
          {/* Tactical Matchup Clash Mode */}
          <button
            onClick={() => {
              setViewMode('matchup');
              setSelectedPlayer(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 shrink-0 ${
              viewMode === 'matchup'
                ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/40'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>Tactical Clash ({homeShape} vs {awayShape})</span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-black ${
              viewMode === 'matchup' ? 'bg-slate-950/40 text-emerald-950' : 'bg-emerald-500/20 text-emerald-400'
            }`}>
              MATCHUP
            </span>
          </button>

          {/* Home Team XI Mode */}
          <button
            onClick={() => {
              setViewMode('home');
              setSelectedPlayer(null);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 shrink-0 ${
              viewMode === 'home'
                ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/40'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: homeTeam.logoColor }}
            />
            <span>{homeTeam.shortName} XI</span>
            <span className="font-mono text-[10px] bg-slate-950/60 px-1.5 py-0.5 rounded text-white">
              {homeShape}
            </span>
          </button>

          {/* Away Team XI Mode */}
          <button
            onClick={() => {
              setViewMode('away');
              setSelectedPlayer(null);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 shrink-0 ${
              viewMode === 'away'
                ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/40'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: awayTeam.logoColor }}
            />
            <span>{awayTeam.shortName} XI</span>
            <span className="font-mono text-[10px] bg-slate-950/60 px-1.5 py-0.5 rounded text-white">
              {awayShape}
            </span>
          </button>
        </div>

        <div className="hidden sm:block text-xs text-slate-400 font-medium">
          {viewMode === 'matchup' ? (
            <span className="text-emerald-400 font-semibold flex items-center space-x-1">
              <Layers className="w-3.5 h-3.5" />
              <span>Full 22-Player Dual Pitch Board</span>
            </span>
          ) : (
            <span>Formation: <strong className="text-white">{formation?.name || 'Pro Shape'}</strong></span>
          )}
        </div>
      </div>

      {/* RENDER VIEW MODE */}
      {viewMode === 'matchup' ? (
        <TacticalFormationMatchupView
          homeTeam={homeTeam}
          awayTeam={awayTeam}
        />
      ) : (
        <div className="space-y-4">
          {/* Formation Philosophy & Tactics */}
          {formation && (
            <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/80 text-xs">
              <div className="flex items-start space-x-2.5">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
                      {activeTeam.name} Tactical System & Philosophy
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      Overall Rating: <strong className="text-emerald-400">{activeTeam.overallRating}</strong>
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{formation.philosophy}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {formation.strengths.map((str, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px]">
                        ✓ {str}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Interactive 2D Tactical Pitch */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-emerald-950 rounded-2xl border-2 border-emerald-800/60 p-3 overflow-hidden shadow-2xl flex flex-col justify-between select-none">
            
            {/* Pitch Turf Pattern Lines */}
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            {/* Outer Boundary White Lines */}
            <div className="absolute inset-2 border border-emerald-400/40 rounded-xl pointer-events-none"></div>

            {/* Halfway Line & Center Circle */}
            <div className="absolute top-1/2 left-2 right-2 h-px bg-emerald-400/40 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 sm:w-28 h-20 sm:h-28 rounded-full border border-emerald-400/40 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400/60 pointer-events-none"></div>

            {/* Top Penalty Area (Opponent / Target End) */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-44 sm:w-56 h-16 sm:h-20 border-b border-x border-emerald-400/40 rounded-b-lg pointer-events-none"></div>
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 sm:w-28 h-7 sm:h-9 border-b border-x border-emerald-400/30 rounded-b-md pointer-events-none"></div>

            {/* Bottom Penalty Area (Defending End) */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-44 sm:w-56 h-16 sm:h-20 border-t border-x border-emerald-400/40 rounded-t-lg pointer-events-none"></div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 sm:w-28 h-7 sm:h-9 border-t border-x border-emerald-400/30 rounded-t-md pointer-events-none"></div>

            {/* Tactical Direction Label */}
            <div className="absolute top-4 right-4 text-[10px] font-bold tracking-widest text-emerald-400/60 uppercase pointer-events-none">
              Attacking Direction ↑
            </div>

            {/* Render 11 Starting Players */}
            <div className="relative w-full h-full">
              {startingXI.map((player) => {
                const isSelected = selectedPlayer?.id === player.id;
                return (
                  <div
                    key={player.id}
                    onClick={() => setSelectedPlayer(player)}
                    style={{
                      left: `${player.x}%`,
                      top: `${player.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute cursor-pointer group flex flex-col items-center z-10 transition-transform hover:scale-110 active:scale-95"
                  >
                    {/* Player Jersey Circle */}
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-black text-xs shadow-lg transition border-2 ${
                        isSelected
                          ? 'border-white scale-125 ring-4 ring-emerald-400/50'
                          : 'border-slate-900 hover:border-white'
                      }`}
                      style={{
                        backgroundColor: player.position === 'GK' ? '#eab308' : activeTeam.logoColor,
                        color: '#ffffff'
                      }}
                    >
                      {player.number}
                    </div>

                    {/* Player Name Pill */}
                    <div
                      className={`px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-semibold whitespace-nowrap mt-1 shadow-md transition border ${
                        isSelected
                          ? 'bg-white text-slate-950 border-white font-bold'
                          : 'bg-slate-950/90 text-slate-200 border-slate-800 group-hover:bg-slate-900 group-hover:text-white'
                      }`}
                    >
                      {player.name.split(' ').pop()}
                      <span className="text-[8px] font-mono text-emerald-400 ml-1">
                        {player.rating}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Player Details Card or Lineup Summary */}
          {selectedPlayer ? (
            <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-500/40 shadow-lg text-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white"
                    style={{ backgroundColor: activeTeam.logoColor }}
                  >
                    {selectedPlayer.number}
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-sm">{selectedPlayer.name}</h4>
                    <p className="text-slate-400 text-[11px]">
                      {selectedPlayer.position} • {selectedPlayer.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                    Rating: {selectedPlayer.rating}/100
                  </span>
                  <button
                    onClick={() => setSelectedPlayer(null)}
                    className="text-slate-500 hover:text-slate-300 text-xs"
                  >
                    ✕ Close
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">STATUS</span>
                  <span className="font-bold text-emerald-400 capitalize">{selectedPlayer.status.replace('_', ' ')}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">GOALS (SEASON)</span>
                  <span className="font-bold text-white">{selectedPlayer.goalsSeason ?? 'N/A'}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">ASSISTS (SEASON)</span>
                  <span className="font-bold text-white">{selectedPlayer.assistsSeason ?? 'N/A'}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">TACTICAL ROLE</span>
                  <span className="font-bold text-sky-400 truncate block">{selectedPlayer.role}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>Click any player on the tactical pitch to view individual role and capabilities.</span>
              <span className="text-[11px] text-emerald-400 font-medium">11 Starting • Verified</span>
            </div>
          )}

          {/* Starting 11 Table & Bench Roster */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Starting 11 List */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                <span className="font-bold text-white flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Starting XI Roster</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono">11 Players</span>
              </div>

              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {startingXI.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPlayer(p)}
                    className={`flex items-center justify-between p-1.5 rounded-lg cursor-pointer transition ${
                      selectedPlayer?.id === p.id
                        ? 'bg-emerald-500/20 border border-emerald-500/40 text-white'
                        : 'hover:bg-slate-900 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-5 text-center font-mono font-bold text-slate-400 text-[10px]">
                        #{p.number}
                      </span>
                      <div>
                        <span className="font-medium text-white">{p.name}</span>
                        <span className="text-[10px] text-slate-400 ml-1.5">({p.role})</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-emerald-400 font-mono text-[10px] border border-slate-800">
                        {p.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bench Substitutes */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                <span className="font-bold text-white flex items-center space-x-1.5">
                  <Activity className="w-3.5 h-3.5 text-sky-400" />
                  <span>Available Bench & Impact Subs</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono">{bench.length} Subs</span>
              </div>

              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {bench.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-1.5 rounded-lg bg-slate-900/50 text-slate-300 border border-slate-800/60"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-5 text-center font-mono font-bold text-slate-500 text-[10px]">
                        #{p.number}
                      </span>
                      <div>
                        <span className="font-medium text-slate-200">{p.name}</span>
                        <span className="text-[10px] text-slate-500 ml-1.5">({p.role})</span>
                      </div>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 font-mono text-[10px]">
                      {p.rating}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
