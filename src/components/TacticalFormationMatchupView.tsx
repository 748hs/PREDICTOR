import React, { useState, useMemo } from 'react';
import { TeamTactics, StartingPlayer } from '../types';
import {
  evaluateTacticalMatchup,
  SUPPORTED_FORMATIONS,
  getDualPitchPlayers
} from '../utils/tacticalMatchupEvaluator';
import {
  Swords,
  Shield,
  Zap,
  Target,
  Sparkles,
  RefreshCw,
  Sliders,
  ChevronDown,
  Info,
  Flame,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  TrendingUp,
  Award,
  Layers,
  Crosshair
} from 'lucide-react';

interface TacticalFormationMatchupViewProps {
  homeTeam: TeamTactics;
  awayTeam: TeamTactics;
  onSelectPlayer?: (player: StartingPlayer, team: TeamTactics) => void;
}

export const TacticalFormationMatchupView: React.FC<TacticalFormationMatchupViewProps> = ({
  homeTeam,
  awayTeam,
  onSelectPlayer
}) => {
  // Formation override state for interactive simulation
  const [homeShape, setHomeShape] = useState<string>(homeTeam.formation?.shape || '4-3-3');
  const [awayShape, setAwayShape] = useState<string>(awayTeam.formation?.shape || '4-2-3-1');
  
  // View mode: 'dual_pitch' (face-to-face clash), 'zone_breakdown', 'duels_grid'
  const [activeSubTab, setActiveSubTab] = useState<'pitch' | 'zones' | 'duels'>('pitch');
  
  // Pitch highlighting zone
  const [highlightZone, setHighlightZone] = useState<'all' | 'midfield' | 'flanks' | 'box'>('all');
  
  // Selected player on pitch
  const [selectedPlayer, setSelectedPlayer] = useState<{ player: StartingPlayer; team: TeamTactics; perspective: 'home' | 'away' } | null>(null);

  // Show tactical simulator controls
  const [showSimulator, setShowSimulator] = useState(false);

  // Calculate tactical matchup report
  const matchupReport = useMemo(() => {
    return evaluateTacticalMatchup(homeTeam, awayTeam, homeShape, awayShape);
  }, [homeTeam, awayTeam, homeShape, awayShape]);

  // Compute dual-pitch 11 players for each team
  const homeDualPlayers = useMemo(() => {
    return getDualPitchPlayers(homeTeam, 'home', homeShape);
  }, [homeTeam, homeShape]);

  const awayDualPlayers = useMemo(() => {
    return getDualPitchPlayers(awayTeam, 'away', awayShape);
  }, [awayTeam, awayShape]);

  const resetToPredicted = () => {
    setHomeShape(homeTeam.formation?.shape || '4-3-3');
    setAwayShape(awayTeam.formation?.shape || '4-2-3-1');
    setSelectedPlayer(null);
  };

  const isModified = homeShape !== (homeTeam.formation?.shape || '4-3-3') || awayShape !== (awayTeam.formation?.shape || '4-2-3-1');

  const supportedShapeList = Object.keys(SUPPORTED_FORMATIONS);

  return (
    <div className="space-y-5">
      {/* Top Banner: Predicted Formations Clash Overview */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 shadow-xl space-y-4">
        
        {/* Header Title & Mode Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Swords className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center space-x-2">
                <span>Predicted Formations & Tactical Matchup</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/30">
                  {homeShape} vs {awayShape}
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">
                Face-to-face starting shapes, positional overloads & 1v1 tactical battlegrounds
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-stretch sm:self-auto justify-end">
            <button
              onClick={() => setShowSimulator(!showSimulator)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 border ${
                showSimulator || isModified
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{showSimulator ? 'Hide Simulator' : 'Simulate Formations'}</span>
              {isModified && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>

            {isModified && (
              <button
                onClick={resetToPredicted}
                title="Reset to official predicted formations"
                className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Formation Simulation Selector Drawer (when opened) */}
        {showSimulator && (
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-emerald-500/30 text-xs space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-400 flex items-center space-x-1.5 text-[11px] uppercase tracking-wider">
                <Sliders className="w-3.5 h-3.5" />
                <span>Tactical Formation Simulator (Test Alternate Shapes)</span>
              </span>
              <span className="text-[10px] text-slate-400">
                Switch shapes to observe how midfield overloads & flank duels adapt dynamically
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Home Team Shape Selector */}
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-200 flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: homeTeam.logoColor }} />
                    <span>{homeTeam.name} (Home)</span>
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">{homeShape}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {supportedShapeList.map((shape) => (
                    <button
                      key={shape}
                      onClick={() => setHomeShape(shape)}
                      className={`px-2 py-1 rounded text-[10px] font-bold transition font-mono ${
                        homeShape === shape
                          ? 'bg-emerald-500 text-slate-950 shadow-sm'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              {/* Away Team Shape Selector */}
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-200 flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: awayTeam.logoColor }} />
                    <span>{awayTeam.name} (Away)</span>
                  </span>
                  <span className="text-[10px] text-sky-400 font-mono font-bold">{awayShape}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {supportedShapeList.map((shape) => (
                    <button
                      key={shape}
                      onClick={() => setAwayShape(shape)}
                      className={`px-2 py-1 rounded text-[10px] font-bold transition font-mono ${
                        awayShape === shape
                          ? 'bg-sky-500 text-slate-950 shadow-sm'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Head-to-Head Formation Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          {/* Home Formation Card */}
          <div className="md:col-span-5 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: homeTeam.logoColor }} />
                <span className="font-bold text-white text-xs sm:text-sm truncate">{homeTeam.name}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-black text-xs">
                {homeShape}
              </span>
            </div>

            <div className="text-[11px] text-slate-300 font-medium leading-tight">
              {matchupReport.homeFormation.name}
            </div>

            <p className="text-[10px] text-slate-400 line-clamp-2">
              {matchupReport.homeFormation.philosophy}
            </p>

            <div className="flex items-center justify-between text-[10px] pt-1 border-t border-slate-800/80 font-mono text-slate-400">
              <span>Attack: <strong className="text-emerald-400">{homeTeam.attackRating}</strong></span>
              <span>Midfield: <strong className="text-emerald-400">{homeTeam.midfieldRating}</strong></span>
              <span>Defense: <strong className="text-emerald-400">{homeTeam.defenceRating}</strong></span>
            </div>
          </div>

          {/* Tactical Center Clash Metric */}
          <div className="md:col-span-1 flex flex-row md:flex-col items-center justify-center gap-1.5 py-1 text-center">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-black text-amber-400 font-mono shadow-md">
              VS
            </div>
            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest hidden md:block">
              CLASH
            </div>
          </div>

          {/* Away Formation Card */}
          <div className="md:col-span-5 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: awayTeam.logoColor }} />
                <span className="font-bold text-white text-xs sm:text-sm truncate">{awayTeam.name}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono font-black text-xs">
                {awayShape}
              </span>
            </div>

            <div className="text-[11px] text-slate-300 font-medium leading-tight">
              {matchupReport.awayFormation.name}
            </div>

            <p className="text-[10px] text-slate-400 line-clamp-2">
              {matchupReport.awayFormation.philosophy}
            </p>

            <div className="flex items-center justify-between text-[10px] pt-1 border-t border-slate-800/80 font-mono text-slate-400">
              <span>Attack: <strong className="text-sky-400">{awayTeam.attackRating}</strong></span>
              <span>Midfield: <strong className="text-sky-400">{awayTeam.midfieldRating}</strong></span>
              <span>Defense: <strong className="text-sky-400">{awayTeam.defenceRating}</strong></span>
            </div>
          </div>
        </div>

        {/* Tactical Key Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono">Possession Share</span>
            <div className="flex items-center justify-between pt-1">
              <span className="font-bold text-emerald-400">{matchupReport.possessionForecast.homePct}%</span>
              <div className="w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden flex mx-1">
                <div className="bg-emerald-500 h-full" style={{ width: `${matchupReport.possessionForecast.homePct}%` }} />
                <div className="bg-sky-500 h-full" style={{ width: `${matchupReport.possessionForecast.awayPct}%` }} />
              </div>
              <span className="font-bold text-sky-400">{matchupReport.possessionForecast.awayPct}%</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono">Midfield Control</span>
            <span className="font-bold text-slate-200 truncate pt-1">
              {matchupReport.zoneAnalyses[0].advantage === 'home' ? `${homeTeam.shortName} (+${matchupReport.zoneAnalyses[0].advantagePct}%)` : matchupReport.zoneAnalyses[0].advantage === 'away' ? `${awayTeam.shortName} (+${matchupReport.zoneAnalyses[0].advantagePct}%)` : 'Evenly Contested'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono">Transition Edge</span>
            <span className="font-bold text-amber-400 truncate pt-1">
              {matchupReport.transitionAdvantage.team === 'home' ? `${homeTeam.shortName} Press` : `${awayTeam.shortName} Counter`}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono">Tactical Edge</span>
            <span className="font-bold text-emerald-400 truncate pt-1">
              {matchupReport.overallTacticalEdge === 'home' ? `${homeTeam.shortName} Advantage` : matchupReport.overallTacticalEdge === 'away' ? `${awayTeam.shortName} Advantage` : 'Tactically Balanced'}
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation: Pitch Visualizer vs Zone Breakdown vs Key Duels */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveSubTab('pitch')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center space-x-1.5 ${
              activeSubTab === 'pitch'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Dual-Pitch 2D Clash</span>
          </button>

          <button
            onClick={() => setActiveSubTab('zones')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center space-x-1.5 ${
              activeSubTab === 'zones'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>Zone Battles & Overloads</span>
          </button>

          <button
            onClick={() => setActiveSubTab('duels')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center space-x-1.5 ${
              activeSubTab === 'duels'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Key 1v1 Positional Duels</span>
          </button>
        </div>

        {/* Zone Highlight Filters when on Pitch */}
        {activeSubTab === 'pitch' && (
          <div className="hidden sm:flex items-center space-x-1 text-[11px]">
            <span className="text-slate-500 mr-1 font-mono text-[10px]">ZONE FILTER:</span>
            <button
              onClick={() => setHighlightZone('all')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                highlightZone === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Full Pitch
            </button>
            <button
              onClick={() => setHighlightZone('midfield')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                highlightZone === 'midfield' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Midfield Hub
            </button>
            <button
              onClick={() => setHighlightZone('flanks')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                highlightZone === 'flanks' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Flank Channels
            </button>
            <button
              onClick={() => setHighlightZone('box')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                highlightZone === 'box' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Box Duels
            </button>
          </div>
        )}
      </div>

      {/* VIEW 1: FULL DUAL-PITCH 2D CLASH (22 PLAYERS FACE-TO-FACE) */}
      {activeSubTab === 'pitch' && (
        <div className="space-y-4">
          
          {/* Pitch Direction Guide */}
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: awayTeam.logoColor }} />
              <span className="font-bold text-slate-200">{awayTeam.name}</span>
              <span className="text-[10px] font-mono text-sky-400 font-bold">({awayShape})</span>
              <span className="text-slate-500 text-[11px] flex items-center space-x-1">
                <span>Attacking Down</span>
                <ArrowDown className="w-3 h-3 text-sky-400 inline" />
              </span>
            </div>

            <div className="text-[11px] text-slate-400 hidden sm:block">
              Click any player on pitch to inspect tactical battle
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-slate-500 text-[11px] flex items-center space-x-1">
                <span>Attacking Up</span>
                <ArrowUp className="w-3 h-3 text-emerald-400 inline" />
              </span>
              <span className="font-bold text-slate-200">{homeTeam.name}</span>
              <span className="text-[10px] font-mono text-emerald-400 font-bold">({homeShape})</span>
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: homeTeam.logoColor }} />
            </div>
          </div>

          {/* Interactive Full Pitch Board */}
          <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] max-h-[640px] bg-emerald-950 rounded-2xl border-2 border-emerald-800/80 p-3 sm:p-4 overflow-hidden shadow-2xl flex flex-col justify-between select-none">
            
            {/* Pitch Grass Pattern Texture */}
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
            
            {/* Pitch Outer Boundary Line */}
            <div className="absolute inset-2 border border-emerald-400/40 rounded-xl pointer-events-none" />

            {/* Halfway Line & Center Circle */}
            <div className="absolute top-1/2 left-2 right-2 h-px bg-emerald-400/50 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 sm:w-36 h-28 sm:h-36 rounded-full border border-emerald-400/50 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400/80 pointer-events-none" />

            {/* Top Penalty Area (Away Team Goal End) */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-16 sm:h-20 border-b border-x border-emerald-400/40 rounded-b-lg pointer-events-none bg-emerald-900/10" />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 sm:w-28 h-6 sm:h-8 border-b border-x border-emerald-400/30 rounded-b-md pointer-events-none" />
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400/50 pointer-events-none" />

            {/* Bottom Penalty Area (Home Team Goal End) */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-16 sm:h-20 border-t border-x border-emerald-400/40 rounded-t-lg pointer-events-none bg-emerald-900/10" />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 sm:w-28 h-6 sm:h-8 border-t border-x border-emerald-400/30 rounded-t-md pointer-events-none" />
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400/50 pointer-events-none" />

            {/* Visual Zone Overlays (Highlights when selected) */}
            {highlightZone === 'midfield' && (
              <div className="absolute top-1/4 bottom-1/4 left-6 right-6 bg-emerald-500/10 border border-dashed border-emerald-400/50 rounded-2xl pointer-events-none animate-pulse flex items-center justify-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300/80 bg-slate-950/80 px-2 py-1 rounded">
                  Midfield Battle Zone
                </span>
              </div>
            )}

            {highlightZone === 'flanks' && (
              <>
                <div className="absolute top-6 bottom-6 left-2 w-20 sm:w-28 bg-sky-500/10 border border-dashed border-sky-400/50 rounded-xl pointer-events-none animate-pulse flex items-center justify-center">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-sky-300/80 -rotate-90">
                    Left Channel
                  </span>
                </div>
                <div className="absolute top-6 bottom-6 right-2 w-20 sm:w-28 bg-emerald-500/10 border border-dashed border-emerald-400/50 rounded-xl pointer-events-none animate-pulse flex items-center justify-center">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-300/80 rotate-90">
                    Right Channel
                  </span>
                </div>
              </>
            )}

            {highlightZone === 'box' && (
              <>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-52 sm:w-72 h-24 bg-amber-500/10 border border-dashed border-amber-400/50 rounded-b-2xl pointer-events-none animate-pulse" />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-52 sm:w-72 h-24 bg-amber-500/10 border border-dashed border-amber-400/50 rounded-t-2xl pointer-events-none animate-pulse" />
              </>
            )}

            {/* Render 11 Away Players (Top half, attacking down) */}
            <div className="relative w-full h-full pointer-events-auto">
              {awayDualPlayers.map((player) => {
                const isSelected = selectedPlayer?.player.id === player.id;
                return (
                  <div
                    key={`away-${player.id}`}
                    onClick={() => setSelectedPlayer({ player, team: awayTeam, perspective: 'away' })}
                    style={{
                      left: `${player.x}%`,
                      top: `${player.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute cursor-pointer group flex flex-col items-center z-20 transition-transform hover:scale-115 active:scale-95"
                  >
                    {/* Jersey Circle */}
                    <div
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-black text-[10px] sm:text-xs shadow-lg transition border-2 ${
                        isSelected
                          ? 'border-white scale-125 ring-4 ring-sky-400/70'
                          : 'border-slate-900 group-hover:border-white'
                      }`}
                      style={{
                        backgroundColor: player.position === 'GK' ? '#f59e0b' : awayTeam.logoColor,
                        color: '#ffffff'
                      }}
                    >
                      {player.number}
                    </div>

                    {/* Name & Rating Label */}
                    <div
                      className={`px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-semibold whitespace-nowrap mt-0.5 shadow-md transition border ${
                        isSelected
                          ? 'bg-white text-slate-950 border-white font-bold'
                          : 'bg-slate-950/90 text-slate-200 border-slate-800 group-hover:bg-slate-900 group-hover:text-white'
                      }`}
                    >
                      {player.name.split(' ').pop()}
                      <span className="text-[8px] font-mono text-sky-400 ml-1 font-bold">
                        {player.rating}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Render 11 Home Players (Bottom half, attacking up) */}
              {homeDualPlayers.map((player) => {
                const isSelected = selectedPlayer?.player.id === player.id;
                return (
                  <div
                    key={`home-${player.id}`}
                    onClick={() => setSelectedPlayer({ player, team: homeTeam, perspective: 'home' })}
                    style={{
                      left: `${player.x}%`,
                      top: `${player.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute cursor-pointer group flex flex-col items-center z-20 transition-transform hover:scale-115 active:scale-95"
                  >
                    {/* Jersey Circle */}
                    <div
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-black text-[10px] sm:text-xs shadow-lg transition border-2 ${
                        isSelected
                          ? 'border-white scale-125 ring-4 ring-emerald-400/70'
                          : 'border-slate-900 group-hover:border-white'
                      }`}
                      style={{
                        backgroundColor: player.position === 'GK' ? '#eab308' : homeTeam.logoColor,
                        color: '#ffffff'
                      }}
                    >
                      {player.number}
                    </div>

                    {/* Name & Rating Label */}
                    <div
                      className={`px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-semibold whitespace-nowrap mt-0.5 shadow-md transition border ${
                        isSelected
                          ? 'bg-white text-slate-950 border-white font-bold'
                          : 'bg-slate-950/90 text-slate-200 border-slate-800 group-hover:bg-slate-900 group-hover:text-white'
                      }`}
                    >
                      {player.name.split(' ').pop()}
                      <span className="text-[8px] font-mono text-emerald-400 ml-1 font-bold">
                        {player.rating}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Player Tactical Spotlight Card */}
          {selectedPlayer ? (
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40 shadow-lg text-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white shadow"
                    style={{ backgroundColor: selectedPlayer.team.logoColor }}
                  >
                    {selectedPlayer.player.number}
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center space-x-2">
                      <span>{selectedPlayer.player.name}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({selectedPlayer.team.shortName} • {selectedPlayer.perspective === 'home' ? 'Home' : 'Away'})
                      </span>
                    </h4>
                    <p className="text-slate-400 text-[11px]">
                      {selectedPlayer.player.position} • <strong className="text-emerald-400">{selectedPlayer.player.role}</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold font-mono">
                    Rating: {selectedPlayer.player.rating}/100
                  </span>
                  <button
                    onClick={() => setSelectedPlayer(null)}
                    className="text-slate-500 hover:text-slate-300 text-xs px-1.5 py-0.5 rounded hover:bg-slate-900"
                  >
                    ✕ Close
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] font-mono">TACTICAL ROLE</span>
                  <span className="font-bold text-white truncate block">{selectedPlayer.player.role}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] font-mono">SEASON GOALS</span>
                  <span className="font-bold text-emerald-400">{selectedPlayer.player.goalsSeason ?? 'N/A'}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] font-mono">SEASON ASSISTS</span>
                  <span className="font-bold text-sky-400">{selectedPlayer.player.assistsSeason ?? 'N/A'}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px] font-mono">FITNESS STATUS</span>
                  <span className="font-bold text-amber-400 capitalize">{selectedPlayer.player.status.replace('_', ' ')}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span className="flex items-center space-x-1.5">
                <Info className="w-3.5 h-3.5 text-emerald-400" />
                <span>Click any of the 22 player jerseys on the tactical pitch to inspect individual matchups and roles.</span>
              </span>
              <span className="text-[11px] text-emerald-400 font-mono font-medium hidden sm:block">
                22 Starting Players Synced
              </span>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: ZONE-BY-ZONE BATTLES & OVERLOADS */}
      {activeSubTab === 'zones' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchupReport.zoneAnalyses.map((zone, index) => {
              const isHomeAdv = zone.advantage === 'home';
              const isAwayAdv = zone.advantage === 'away';

              return (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 hover:border-slate-700 transition"
                >
                  {/* Zone Header */}
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-xs sm:text-sm flex items-center space-x-1.5">
                      <Target className="w-4 h-4 text-emerald-400" />
                      <span>{zone.zoneName}</span>
                    </h4>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono border ${
                      isHomeAdv
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : isAwayAdv
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}>
                      {isHomeAdv ? `${homeTeam.shortName} +${zone.advantagePct}%` : isAwayAdv ? `${awayTeam.shortName} +${zone.advantagePct}%` : 'Even Battle'}
                    </span>
                  </div>

                  {/* Rating comparison bar */}
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-emerald-400 font-bold">{homeTeam.shortName}: {zone.homeRatingAvg}</span>
                      <span className="text-slate-500">{zone.keyMismatch}</span>
                      <span className="text-sky-400 font-bold">{awayTeam.shortName}: {zone.awayRatingAvg}</span>
                    </div>

                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden flex">
                      <div
                        className="bg-emerald-500 h-full transition-all"
                        style={{ width: `${(zone.homeRatingAvg / (zone.homeRatingAvg + zone.awayRatingAvg)) * 100}%` }}
                      />
                      <div
                        className="bg-sky-500 h-full transition-all"
                        style={{ width: `${(zone.awayRatingAvg / (zone.homeRatingAvg + zone.awayRatingAvg)) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Tactical Verdict */}
                  <p className="text-[11px] text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/60">
                    {zone.tacticalVerdict}
                  </p>

                  {/* Involved Personnel */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
                    <div className="p-2 rounded bg-slate-900/80 border border-slate-800/80">
                      <span className="text-emerald-400 font-bold block mb-1">{homeTeam.shortName} Key Man</span>
                      <div className="text-slate-200 font-medium truncate">
                        {zone.homePlayers.map(p => `${p.name} (${p.rating})`).join(', ') || 'Team Shape'}
                      </div>
                    </div>
                    <div className="p-2 rounded bg-slate-900/80 border border-slate-800/80">
                      <span className="text-sky-400 font-bold block mb-1">{awayTeam.shortName} Key Man</span>
                      <div className="text-slate-200 font-medium truncate">
                        {zone.awayPlayers.map(p => `${p.name} (${p.rating})`).join(', ') || 'Team Shape'}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: KEY 1v1 POSITIONAL DUELS */}
      {activeSubTab === 'duels' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchupReport.keyDuels.map((duel) => {
              const homeAdv = duel.edge === 'home';
              const awayAdv = duel.edge === 'away';

              return (
                <div
                  key={duel.id}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 hover:border-slate-700 transition"
                >
                  {/* Duel Title & Zone */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      <span>{duel.duelTitle}</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {duel.zone}
                    </span>
                  </div>

                  {/* Face-to-Face Player Cards */}
                  <div className="grid grid-cols-5 gap-2 items-center text-xs">
                    {/* Home Player */}
                    <div className="col-span-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <span
                          className="w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold text-white shrink-0"
                          style={{ backgroundColor: homeTeam.logoColor }}
                        >
                          {duel.homePlayer.number}
                        </span>
                        <span className="font-bold text-white truncate text-[11px]">{duel.homePlayer.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 block truncate">{duel.homePlayer.role}</span>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold block">
                        Rating {duel.homePlayer.rating}
                      </span>
                    </div>

                    {/* Edge Badge in Center */}
                    <div className="col-span-1 text-center flex flex-col items-center justify-center">
                      <span className={`text-[10px] font-black font-mono px-1.5 py-0.5 rounded ${
                        homeAdv ? 'bg-emerald-500/20 text-emerald-400' : awayAdv ? 'bg-sky-500/20 text-sky-400' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {duel.ratingDiff > 0 ? `+${duel.ratingDiff}` : duel.ratingDiff < 0 ? `${duel.ratingDiff}` : 'EVEN'}
                      </span>
                      <span className="text-[8px] text-slate-500 font-mono uppercase mt-0.5">EDGE</span>
                    </div>

                    {/* Away Player */}
                    <div className="col-span-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <span
                          className="w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold text-white shrink-0"
                          style={{ backgroundColor: awayTeam.logoColor }}
                        >
                          {duel.awayPlayer.number}
                        </span>
                        <span className="font-bold text-white truncate text-[11px]">{duel.awayPlayer.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 block truncate">{duel.awayPlayer.role}</span>
                      <span className="text-[10px] font-mono text-sky-400 font-bold block">
                        Rating {duel.awayPlayer.rating}
                      </span>
                    </div>
                  </div>

                  {/* Tactical Factor */}
                  <p className="text-[11px] text-slate-300 leading-snug">
                    {duel.tacticalFactor}
                  </p>

                  {/* Actionable Betting Angle */}
                  <div className="flex items-start space-x-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-300">
                    <TrendingUp className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-200">Tactical Betting Angle:</strong> {duel.bettingAngle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Strategic Synthesis Insights */}
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Strategic Matchup Takeaways & Tactical Rules</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {matchupReport.tacticalKeyInsights.map((insight, idx) => (
            <div key={idx} className="flex items-start space-x-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-300 text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{insight}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
