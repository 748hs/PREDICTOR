import React from 'react';
import { TeamTactics } from '../types';
import { AlertTriangle, ShieldAlert, HeartCrack, CheckCircle, Flame, ShieldCheck } from 'lucide-react';

interface InjuriesAndCardsViewProps {
  homeTeam: TeamTactics;
  awayTeam: TeamTactics;
}

export const InjuriesAndCardsView: React.FC<InjuriesAndCardsViewProps> = ({ homeTeam, awayTeam }) => {
  const renderTeamSection = (team: TeamTactics, label: 'Home' | 'Away') => {
    const injuries = team.injuries || [];
    const suspensions = team.suspensions || [];

    const hasIssues = injuries.length > 0 || suspensions.length > 0;

    return (
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
        
        {/* Team Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: team.logoColor }}
            />
            <h3 className="font-bold text-white text-sm">
              {team.name} ({label})
            </h3>
          </div>

          <span
            className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
              hasIssues
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
            }`}
          >
            {hasIssues
              ? `${injuries.length} Injured • ${suspensions.length} Suspended`
              : 'Squad 100% Fit'}
          </span>
        </div>

        {/* Suspensions & Red Cards */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>Red Cards & Disciplinary Suspensions</span>
          </h4>

          {suspensions.length > 0 ? (
            <div className="space-y-2">
              {suspensions.map((susp) => (
                <div
                  key={susp.id}
                  className="p-2.5 rounded-lg bg-rose-950/30 border border-rose-800/40 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-rose-200">{susp.name}</span>
                    <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                      {susp.reason}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Position: {susp.position} (Rating {susp.rating})</span>
                    <span className="text-rose-400 font-medium">Banned: {susp.matchesSuspended} Match</span>
                  </div>
                  <p className="text-[11px] text-slate-300 pt-0.5">
                    <strong>Tactical Impact:</strong> {susp.tacticalImpact}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800/60 text-xs text-slate-400 flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Zero red card bans or card accumulation suspensions.</span>
            </div>
          )}
        </div>

        {/* Medical Room & Key Injuries */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <HeartCrack className="w-3.5 h-3.5 text-amber-400" />
            <span>Injuries & Medical Room</span>
          </h4>

          {injuries.length > 0 ? (
            <div className="space-y-2">
              {injuries.map((inj) => (
                <div
                  key={inj.id}
                  className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-white">{inj.name}</span>
                      <span className="text-slate-400 font-mono text-[10px]">({inj.position})</span>
                    </div>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        inj.impactSeverity === 'critical'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {inj.impactSeverity.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Diagnosis: <strong className="text-slate-200">{inj.injuryType}</strong></span>
                    <span>Return: <strong className="text-amber-400">{inj.expectedReturn}</strong></span>
                  </div>

                  <p className="text-[11px] text-slate-300 bg-slate-950 p-1.5 rounded border border-slate-800/80">
                    <strong className="text-slate-400">Tactical Cost:</strong> {inj.tacticalImpact}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800/60 text-xs text-slate-400 flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>All key players declared match fit with zero reported injuries.</span>
            </div>
          )}
        </div>

      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Alert Header */}
      <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 flex items-start space-x-3 text-xs">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-white">Squad Availability & Disciplinary Report</h4>
          <p className="text-slate-400 leading-relaxed">
            Starting XI lineups, injury severity ratings, and red card suspensions are dynamically factored into the algorithmic goal expectancy and zero-risk away shield protections.
          </p>
        </div>
      </div>

      {/* Grid of Home and Away squad health */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderTeamSection(homeTeam, 'Home')}
        {renderTeamSection(awayTeam, 'Away')}
      </div>
    </div>
  );
};
