import { StartingPlayer, InjuredPlayer, SuspendedPlayer, FormationInfo } from '../types';

export interface TeamSquadData {
  formation: FormationInfo;
  startingXI: StartingPlayer[];
  bench: StartingPlayer[];
  injuries: InjuredPlayer[];
  suspensions: SuspendedPlayer[];
}

export const TEAM_SQUAD_DATA: Record<string, TeamSquadData> = {
  barcelona: {
    formation: {
      name: '4-3-3 Attacking Possession',
      shape: '4-3-3',
      philosophy: 'High defensive line with rapid wide overloads, aggressive counter-pressing & inverted wingers.',
      strengths: ['1v1 Flank Overloads', 'Through-ball penetrations (Pedri/Yamal)', 'High box presence'],
      weaknesses: ['Space behind high defensive line', 'Vulnerability to direct long-ball counters']
    },
    startingXI: [
      { id: 'bar-1', name: 'Marc-André ter Stegen', number: 1, position: 'GK', role: 'Sweeper Keeper', rating: 88, status: 'starting', x: 50, y: 88 },
      { id: 'bar-2', name: 'Jules Koundé', number: 23, position: 'DEF', role: 'Inverted Right Back', rating: 87, status: 'in_form', x: 82, y: 70 },
      { id: 'bar-3', name: 'Pau Cubarsí', number: 2, position: 'DEF', role: 'Ball-Playing Centre-Back', rating: 85, status: 'starting', x: 62, y: 72 },
      { id: 'bar-4', name: 'Íñigo Martínez', number: 5, position: 'DEF', role: 'Covering Centre-Back', rating: 84, status: 'starting', x: 38, y: 72 },
      { id: 'bar-5', name: 'Alejandro Balde', number: 3, position: 'DEF', role: 'Attacking Wing-Back', rating: 86, status: 'in_form', x: 18, y: 70 },
      { id: 'bar-6', name: 'Marc Casadó', number: 17, position: 'MID', role: 'Defensive Anchor Pivot', rating: 83, status: 'starting', x: 50, y: 52 },
      { id: 'bar-7', name: 'Pedri', number: 8, position: 'MID', role: 'Advanced Playmaker', rating: 90, status: 'key_man', x: 32, y: 42 },
      { id: 'bar-8', name: 'Dani Olmo', number: 20, position: 'MID', role: 'Shadow Striker / Half-Space', rating: 87, status: 'in_form', x: 68, y: 42 },
      { id: 'bar-9', name: 'Lamine Yamal', number: 19, position: 'FWD', role: 'Inverted Right Winger', rating: 91, status: 'key_man', x: 84, y: 22 },
      { id: 'bar-10', name: 'Robert Lewandowski', number: 9, position: 'FWD', role: 'Complete Target Striker', rating: 89, status: 'key_man', x: 50, y: 16 },
      { id: 'bar-11', name: 'Raphinha', number: 11, position: 'FWD', role: 'Inside Forward / Presser', rating: 88, status: 'in_form', x: 16, y: 22 }
    ],
    bench: [
      { id: 'bar-b1', name: 'Ferran Torres', number: 7, position: 'FWD', role: 'Impact Sub Striker', rating: 82, status: 'starting', x: 50, y: 0 },
      { id: 'bar-b2', name: 'Fermín López', number: 16, position: 'MID', role: 'Box-to-Box Engine', rating: 83, status: 'starting', x: 50, y: 0 },
      { id: 'bar-b3', name: 'Andreas Christensen', number: 15, position: 'DEF', role: 'Backup Centre-Back', rating: 83, status: 'starting', x: 50, y: 0 },
      { id: 'bar-b4', name: 'Iñaki Peña', number: 13, position: 'GK', role: 'Substitute GK', rating: 78, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'bar-inj-1', name: 'Gavi', position: 'MID', rating: 88, injuryType: 'Knee Meniscus Rehab', expectedReturn: '2-3 weeks', impactSeverity: 'moderate', tacticalImpact: '-4% Midfield recovery press intensity' },
      { id: 'bar-inj-2', name: 'Ronald Araújo', position: 'DEF', rating: 87, injuryType: 'Hamstring Tendon Strain', expectedReturn: '10 days', impactSeverity: 'critical', tacticalImpact: '-6% Recovery pace in defensive transition' }
    ],
    suspensions: [
      { id: 'bar-susp-1', name: 'Frenkie de Jong', position: 'MID', rating: 87, reason: 'Yellow Card Accumulation', matchesSuspended: 1, tacticalImpact: 'Replaced by Marc Casadó in central pivot role' }
    ]
  },

  sevilla: {
    formation: {
      name: '4-2-3-1 High Press & Wing Crosses',
      shape: '4-2-3-1',
      philosophy: 'Aggressive home intensity with double pivot protection, overloading wide channels to feed box runs.',
      strengths: ['Physical home duel success (58%)', 'Aerial crossing delivery', 'Rapid early game tempo'],
      weaknesses: ['Vulnerable when caught committing fullbacks high', 'Fatigue in last 25 minutes']
    },
    startingXI: [
      { id: 'sev-1', name: 'Ørjan Nyland', number: 13, position: 'GK', role: 'Traditional Shot-Stopper', rating: 80, status: 'starting', x: 50, y: 88 },
      { id: 'sev-2', name: 'José Ángel Carmona', number: 32, position: 'DEF', role: 'Physical Right Back', rating: 79, status: 'starting', x: 80, y: 72 },
      { id: 'sev-3', name: 'Loïc Badé', number: 22, position: 'DEF', role: 'Aggressive Stopper', rating: 82, status: 'key_man', x: 62, y: 74 },
      { id: 'sev-4', name: 'Nemanja Gudelj', number: 6, position: 'DEF', role: 'Veteran Ball-Winner', rating: 80, status: 'starting', x: 38, y: 74 },
      { id: 'sev-5', name: 'Adrià Pedrosa', number: 3, position: 'DEF', role: 'Overlapping Left Back', rating: 79, status: 'starting', x: 20, y: 72 },
      { id: 'sev-6', name: 'Lucien Agoumé', number: 42, position: 'MID', role: 'Defensive Anchor', rating: 79, status: 'starting', x: 60, y: 56 },
      { id: 'sev-7', name: 'Djibril Sow', number: 18, position: 'MID', role: 'Box-to-Box Midfielder', rating: 80, status: 'starting', x: 40, y: 56 },
      { id: 'sev-8', name: 'Dodi Lukebakio', number: 11, position: 'FWD', role: 'Direct Right Winger', rating: 83, status: 'in_form', x: 82, y: 35 },
      { id: 'sev-9', name: 'Saúl Ñíguez', number: 17, position: 'MID', role: 'Central Playmaker / Late Runner', rating: 81, status: 'starting', x: 50, y: 38 },
      { id: 'sev-10', name: 'Chidera Ejuke', number: 21, position: 'FWD', role: 'Dribbling Left Winger', rating: 80, status: 'in_form', x: 18, y: 35 },
      { id: 'sev-11', name: 'Isaac Romero', number: 7, position: 'FWD', role: 'High-Pressing Channel Runner', rating: 81, status: 'key_man', x: 50, y: 18 }
    ],
    bench: [
      { id: 'sev-b1', name: 'Kelechi Iheanacho', number: 9, position: 'FWD', role: 'Sub Striker', rating: 79, status: 'starting', x: 50, y: 0 },
      { id: 'sev-b2', name: 'Suso', number: 10, position: 'MID', role: 'Creative Sub', rating: 80, status: 'starting', x: 50, y: 0 },
      { id: 'sev-b3', name: 'Tanguy Nianzou', number: 4, position: 'DEF', role: 'Sub Centre-Back', rating: 77, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'sev-inj-1', name: 'Albert Sambi Lokonga', position: 'MID', rating: 80, injuryType: 'Hamstring Strain', expectedReturn: '1 week', impactSeverity: 'moderate', tacticalImpact: 'Midfield ball circulation depth reduced' }
    ],
    suspensions: [
      { id: 'sev-susp-1', name: 'Juanlu Sánchez', position: 'DEF', rating: 78, reason: 'Red Card (Direct)', matchesSuspended: 1, tacticalImpact: 'Red card in previous match; unavailable for wingback rotations' }
    ]
  },

  real_madrid: {
    formation: {
      name: '4-3-3 Fluid Dynamic Transition',
      shape: '4-3-3',
      philosophy: 'Fastest counter-attacking transition in Europe powered by Mbappé and Vinícius with Bellingham crashing box.',
      strengths: ['Devastating pace on break (95 rating)', 'World-class 1v1 execution', 'Clutch late match scoring'],
      weaknesses: ['Occasional defensive complacency when pressing in middle third']
    },
    startingXI: [
      { id: 'rma-1', name: 'Thibaut Courtois', number: 1, position: 'GK', role: 'Elite Wall Goalkeeper', rating: 91, status: 'key_man', x: 50, y: 88 },
      { id: 'rma-2', name: 'Dani Carvajal', number: 2, position: 'DEF', role: 'Leader Right Back', rating: 88, status: 'key_man', x: 82, y: 72 },
      { id: 'rma-3', name: 'Éder Militão', number: 3, position: 'DEF', role: 'Rapid Cover Centre-Back', rating: 87, status: 'starting', x: 62, y: 74 },
      { id: 'rma-4', name: 'Antonio Rüdiger', number: 22, position: 'DEF', role: 'Enforcer Centre-Back', rating: 89, status: 'in_form', x: 38, y: 74 },
      { id: 'rma-5', name: 'Ferland Mendy', number: 23, position: 'DEF', role: 'Lockdown Left Back', rating: 85, status: 'starting', x: 18, y: 72 },
      { id: 'rma-6', name: 'Aurélien Tchouaméni', number: 14, position: 'MID', role: 'Defensive Screen Destroyer', rating: 87, status: 'starting', x: 50, y: 54 },
      { id: 'rma-7', name: 'Federico Valverde', number: 8, position: 'MID', role: 'Box-to-Box Power Engine', rating: 89, status: 'in_form', x: 70, y: 44 },
      { id: 'rma-8', name: 'Jude Bellingham', number: 5, position: 'MID', role: 'Free Roaming Attacking Midfielder', rating: 91, status: 'key_man', x: 30, y: 40 },
      { id: 'rma-9', name: 'Rodrygo', number: 11, position: 'FWD', role: 'Technical Right Winger', rating: 88, status: 'in_form', x: 82, y: 22 },
      { id: 'rma-10', name: 'Kylian Mbappé', number: 9, position: 'FWD', role: 'Explosive Central Spearhead', rating: 94, status: 'key_man', x: 50, y: 15 },
      { id: 'rma-11', name: 'Vinícius Júnior', number: 7, position: 'FWD', role: 'Direct Dribbling Left Winger', rating: 93, status: 'key_man', x: 18, y: 22 }
    ],
    bench: [
      { id: 'rma-b1', name: 'Luka Modrić', number: 10, position: 'MID', role: 'Master Orchestrator Sub', rating: 86, status: 'starting', x: 50, y: 0 },
      { id: 'rma-b2', name: 'Brahim Díaz', number: 21, position: 'FWD', role: 'Impact Dribbler', rating: 84, status: 'starting', x: 50, y: 0 },
      { id: 'rma-b3', name: 'Endrick', number: 16, position: 'FWD', role: 'Striker Sub', rating: 82, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'rma-inj-1', name: 'David Alaba', position: 'DEF', rating: 85, injuryType: 'Cruciate Ligament Conditioning', expectedReturn: '3 weeks', impactSeverity: 'moderate', tacticalImpact: 'Rüdiger & Militão starting tandem cemented' },
      { id: 'rma-inj-2', name: 'Eduardo Camavinga', position: 'MID', rating: 87, injuryType: 'Knee Sprain', expectedReturn: '10 days', impactSeverity: 'moderate', tacticalImpact: 'Midfield physical rotation slightly limited' }
    ],
    suspensions: []
  },

  arsenal: {
    formation: {
      name: '4-3-3 Controlled Set-Piece & Pressing',
      shape: '4-3-3',
      philosophy: 'Elite set-piece efficiency, impenetrable defensive rest structure & Saka/Martinelli isolation 1v1s.',
      strengths: ['Best set-piece xG in Premier League', 'Saliba & Gabriel brick wall', 'Rice midfield duel win rate (72%)'],
      weaknesses: ['Struggles breaking deep 10-man low blocks when early goal fails']
    },
    startingXI: [
      { id: 'ars-1', name: 'David Raya', number: 22, position: 'GK', role: 'Golden Glove Keeper', rating: 87, status: 'in_form', x: 50, y: 88 },
      { id: 'ars-2', name: 'Ben White', number: 4, position: 'DEF', role: 'Overlapping Right Fullback', rating: 85, status: 'starting', x: 82, y: 72 },
      { id: 'ars-3', name: 'William Saliba', number: 2, position: 'DEF', role: 'Rolls-Royce Centre-Back', rating: 90, status: 'key_man', x: 62, y: 74 },
      { id: 'ars-4', name: 'Gabriel Magalhães', number: 6, position: 'DEF', role: 'Dominant Aerial Stopper', rating: 88, status: 'in_form', x: 38, y: 74 },
      { id: 'ars-5', name: 'Jurriën Timber', number: 12, position: 'DEF', role: 'Inverted Left Fullback', rating: 84, status: 'starting', x: 18, y: 72 },
      { id: 'ars-6', name: 'Thomas Partey', number: 5, position: 'MID', role: 'Deep Ball Progressor', rating: 85, status: 'starting', x: 50, y: 55 },
      { id: 'ars-7', name: 'Declan Rice', number: 41, position: 'MID', role: 'All-Action Power Engine', rating: 89, status: 'key_man', x: 34, y: 44 },
      { id: 'ars-8', name: 'Martin Ødegaard', number: 8, position: 'MID', role: 'Captain & Chance Creator', rating: 90, status: 'key_man', x: 66, y: 42 },
      { id: 'ars-9', name: 'Bukayo Saka', number: 7, position: 'FWD', role: 'Star Right Winger', rating: 91, status: 'key_man', x: 84, y: 22 },
      { id: 'ars-10', name: 'Kai Havertz', number: 29, position: 'FWD', role: 'Space-Creating Target Forward', rating: 86, status: 'in_form', x: 50, y: 16 },
      { id: 'ars-11', name: 'Gabriel Martinelli', number: 11, position: 'FWD', role: 'Lightning Left Winger', rating: 87, status: 'starting', x: 16, y: 22 }
    ],
    bench: [
      { id: 'ars-b1', name: 'Leandro Trossard', number: 19, position: 'FWD', role: 'Clutch Goalscorer Sub', rating: 85, status: 'in_form', x: 50, y: 0 },
      { id: 'ars-b2', name: 'Mikel Merino', number: 23, position: 'MID', role: 'Physical Duel Sub', rating: 84, status: 'starting', x: 50, y: 0 },
      { id: 'ars-b3', name: 'Riccardo Calafiori', number: 33, position: 'DEF', role: 'Versatile Defender', rating: 83, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'ars-inj-1', name: 'Takehiro Tomiyasu', position: 'DEF', rating: 82, injuryType: 'Calf Tightness', expectedReturn: '1-2 weeks', impactSeverity: 'minor', tacticalImpact: 'Fullback rotation slightly reduced' }
    ],
    suspensions: []
  },

  chelsea: {
    formation: {
      name: '4-2-3-1 High-Octane Attacking',
      shape: '4-2-3-1',
      philosophy: 'Cole Palmer playmaker orchestrator with high energy press, exploiting channels and transitions.',
      strengths: ['Cole Palmer creative genius (14 assists)', 'Quick transition speed', 'High shot volume (15.2 per match)'],
      weaknesses: ['Young defensive structure prone to individual lapse', 'High foul count']
    },
    startingXI: [
      { id: 'che-1', name: 'Robert Sánchez', number: 1, position: 'GK', role: 'Shot Stopper', rating: 81, status: 'starting', x: 50, y: 88 },
      { id: 'che-2', name: 'Malo Gusto', number: 27, position: 'DEF', role: 'Dynamic Right Back', rating: 82, status: 'starting', x: 80, y: 72 },
      { id: 'che-3', name: 'Wesley Fofana', number: 29, position: 'DEF', role: 'Athletic Recovery CB', rating: 84, status: 'starting', x: 62, y: 74 },
      { id: 'che-4', name: 'Levi Colwill', number: 6, position: 'DEF', role: 'Ball-Playing Left CB', rating: 84, status: 'in_form', x: 38, y: 74 },
      { id: 'che-5', name: 'Marc Cucurella', number: 3, position: 'DEF', role: 'Relentless Inverting Left Back', rating: 84, status: 'in_form', x: 20, y: 72 },
      { id: 'che-6', name: 'Moisés Caicedo', number: 25, position: 'MID', role: 'Ball Recovery Specialist', rating: 86, status: 'key_man', x: 40, y: 55 },
      { id: 'che-7', name: 'Roméo Lavia', number: 45, position: 'MID', role: 'Press-Resistant Pivot', rating: 82, status: 'starting', x: 60, y: 55 },
      { id: 'che-8', name: 'Noni Madueke', number: 11, position: 'FWD', role: 'Direct 1v1 Right Winger', rating: 83, status: 'in_form', x: 82, y: 35 },
      { id: 'che-9', name: 'Cole Palmer', number: 20, position: 'MID', role: 'Talisman Free Playmaker', rating: 91, status: 'key_man', x: 50, y: 36 },
      { id: 'che-10', name: 'Pedro Neto', number: 7, position: 'FWD', role: 'Explosive Left Winger', rating: 84, status: 'in_form', x: 18, y: 35 },
      { id: 'che-11', name: 'Nicolas Jackson', number: 15, position: 'FWD', role: 'Dynamic Channel Striker', rating: 84, status: 'in_form', x: 50, y: 16 }
    ],
    bench: [
      { id: 'che-b1', name: 'Christopher Nkunku', number: 18, position: 'FWD', role: 'Clinical Second Striker', rating: 85, status: 'in_form', x: 50, y: 0 },
      { id: 'che-b2', name: 'Enzo Fernández', number: 8, position: 'MID', role: 'Deep Playmaker', rating: 85, status: 'starting', x: 50, y: 0 },
      { id: 'che-b3', name: 'João Félix', number: 14, position: 'FWD', role: 'Creative Forward Sub', rating: 83, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'che-inj-1', name: 'Reece James', position: 'DEF', rating: 86, injuryType: 'Hamstring Management', expectedReturn: 'Doubtful for 90m', impactSeverity: 'moderate', tacticalImpact: 'Malo Gusto continues at right back' }
    ],
    suspensions: []
  },

  man_city: {
    formation: {
      name: '3-2-4-1 Dominant Positional Play',
      shape: '3-2-4-1',
      philosophy: 'Total possession stranglehold with Haaland finishing off De Bruyne/Foden cutbacks.',
      strengths: ['Highest average possession in world (68%)', 'Haaland 1.05 goals per match', 'Surgical passing accuracy (91%)'],
      weaknesses: ['High risk on rapid central counters if counter-press is bypassed']
    },
    startingXI: [
      { id: 'mci-1', name: 'Ederson', number: 31, position: 'GK', role: 'Laser Passer GK', rating: 89, status: 'key_man', x: 50, y: 88 },
      { id: 'mci-2', name: 'Manuel Akanji', number: 25, position: 'DEF', role: 'Right Centre-Back', rating: 86, status: 'starting', x: 78, y: 74 },
      { id: 'mci-3', name: 'Rúben Dias', number: 3, position: 'DEF', role: 'Defensive Commander', rating: 90, status: 'key_man', x: 50, y: 76 },
      { id: 'mci-4', name: 'Joško Gvardiol', number: 24, position: 'DEF', role: 'Attacking Left CB / Inverted', rating: 88, status: 'in_form', x: 22, y: 74 },
      { id: 'mci-5', name: 'Mateo Kovačić', number: 8, position: 'MID', role: 'Press Resistance Driver', rating: 85, status: 'starting', x: 40, y: 58 },
      { id: 'mci-6', name: 'Rico Lewis', number: 82, position: 'MID', role: 'Inverted Fullback Pivot', rating: 83, status: 'in_form', x: 60, y: 58 },
      { id: 'mci-7', name: 'Bernardo Silva', number: 20, position: 'MID', role: 'Workrate Engine Winger', rating: 89, status: 'key_man', x: 80, y: 38 },
      { id: 'mci-8', name: 'Kevin De Bruyne', number: 17, position: 'MID', role: 'Vision Master & Playmaker', rating: 92, status: 'key_man', x: 60, y: 34 },
      { id: 'mci-9', name: 'Phil Foden', number: 47, position: 'MID', role: 'PFA Player of the Year Winger', rating: 90, status: 'key_man', x: 40, y: 34 },
      { id: 'mci-10', name: 'Jérémy Doku', number: 11, position: 'FWD', role: 'Direct 1v1 Dribble Machine', rating: 86, status: 'in_form', x: 20, y: 38 },
      { id: 'mci-11', name: 'Erling Haaland', number: 9, position: 'FWD', role: 'Unstoppable Goal Phenomenon', rating: 94, status: 'key_man', x: 50, y: 15 }
    ],
    bench: [
      { id: 'mci-b1', name: 'İlkay Gündoğan', number: 19, position: 'MID', role: 'Calm Controller Sub', rating: 86, status: 'starting', x: 50, y: 0 },
      { id: 'mci-b2', name: 'Jack Grealish', number: 10, position: 'FWD', role: 'Ball Retention Sub', rating: 85, status: 'starting', x: 50, y: 0 },
      { id: 'mci-b3', name: 'John Stones', number: 5, position: 'DEF', role: 'Tactical Hybrid CB', rating: 87, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'mci-inj-1', name: 'Rodri', position: 'MID', rating: 92, injuryType: 'ACL Rehabilitation', expectedReturn: 'Long term', impactSeverity: 'critical', tacticalImpact: '-8% Defensive transition screen; Kovačić stepping up' },
      { id: 'mci-inj-2', name: 'Oscar Bobb', position: 'FWD', rating: 80, injuryType: 'Bone Fracture Recovery', expectedReturn: '4 weeks', impactSeverity: 'minor', tacticalImpact: 'Wide squad depth option sidelined' }
    ],
    suspensions: []
  },

  inter_milan: {
    formation: {
      name: '3-5-2 Fluid Two-Striker Dominance',
      shape: '3-5-2',
      philosophy: 'Italian tactical masterpiece: Inzaghi 3-5-2 with overlapping centre-backs and deadly Lautaro-Thuram partnership.',
      strengths: ['Lautaro & Thuram strike telepathy', 'Wingback box arrivals (Dimarco)', 'Impenetrable defensive low block (0.75 goals/game)'],
      weaknesses: ['Can be stretched by rapid switches of play to wide isolated wingers']
    },
    startingXI: [
      { id: 'int-1', name: 'Yann Sommer', number: 1, position: 'GK', role: 'Calm Veteran Stopper', rating: 86, status: 'starting', x: 50, y: 88 },
      { id: 'int-2', name: 'Benjamin Pavard', number: 28, position: 'DEF', role: 'Wide Overlapping CB', rating: 86, status: 'starting', x: 78, y: 74 },
      { id: 'int-3', name: 'Francesco Acerbi', number: 15, position: 'DEF', role: 'Central Aerial Enforcer', rating: 84, status: 'starting', x: 50, y: 76 },
      { id: 'int-4', name: 'Alessandro Bastoni', number: 95, position: 'DEF', role: 'World-Class Playmaking CB', rating: 89, status: 'key_man', x: 22, y: 74 },
      { id: 'int-5', name: 'Denzel Dumfries', number: 2, position: 'DEF', role: 'Power Right Wing-Back', rating: 84, status: 'in_form', x: 86, y: 48 },
      { id: 'int-6', name: 'Nicolò Barella', number: 23, position: 'MID', role: 'Dynamo Box-to-Box Midfielder', rating: 89, status: 'key_man', x: 65, y: 52 },
      { id: 'int-7', name: 'Hakan Çalhanoğlu', number: 20, position: 'MID', role: 'Elite Regista & Set-Piece King', rating: 88, status: 'key_man', x: 50, y: 56 },
      { id: 'int-8', name: 'Henrikh Mkhitaryan', number: 22, position: 'MID', role: 'Intelligent Space Connector', rating: 84, status: 'starting', x: 35, y: 52 },
      { id: 'int-9', name: 'Federico Dimarco', number: 32, position: 'DEF', role: 'Lethal Crossing Left Wing-Back', rating: 87, status: 'in_form', x: 14, y: 48 },
      { id: 'int-10', name: 'Marcus Thuram', number: 9, position: 'FWD', role: 'Pacey Channel-Breaking Striker', rating: 87, status: 'in_form', x: 62, y: 20 },
      { id: 'int-11', name: 'Lautaro Martínez', number: 10, position: 'FWD', role: 'Captain & Ballon d\'Or Finalist', rating: 91, status: 'key_man', x: 38, y: 18 }
    ],
    bench: [
      { id: 'int-b1', name: 'Mehdi Taremi', number: 99, position: 'FWD', role: 'Intelligent Hold-up Striker', rating: 82, status: 'starting', x: 50, y: 0 },
      { id: 'int-b2', name: 'Davide Frattesi', number: 16, position: 'MID', role: 'Super-Sub Goalscorer', rating: 83, status: 'in_form', x: 50, y: 0 },
      { id: 'int-b3', name: 'Stefan de Vrij', number: 6, position: 'DEF', role: 'Solid CB Rotation', rating: 82, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'int-inj-1', name: 'Carlos Augusto', position: 'DEF', rating: 81, injuryType: 'Muscle Fatigue Knock', expectedReturn: '5 days', impactSeverity: 'minor', tacticalImpact: 'Dimarco retains full 90m wing-back responsibility' }
    ],
    suspensions: []
  },

  bayern_munich: {
    formation: {
      name: '4-2-3-1 High Press & Wing Overload',
      shape: '4-2-3-1',
      philosophy: 'Kompany aggressive counter-pressing with Musiala magic and Kane dropping to spray passes to Olise/Sané.',
      strengths: ['Harry Kane 30+ goal output & false 9 distribution', 'Musiala unplayable dribbling in half-spaces', 'Over 3.1 xG per game at home'],
      weaknesses: ['High defensive line vulnerable against rapid diagonal balls']
    },
    startingXI: [
      { id: 'bay-1', name: 'Manuel Neuer', number: 1, position: 'GK', role: 'Legendary Sweeper Keeper', rating: 88, status: 'key_man', x: 50, y: 88 },
      { id: 'bay-2', name: 'Konrad Laimer', number: 27, position: 'DEF', role: 'Workhorse Right Back', rating: 82, status: 'starting', x: 82, y: 72 },
      { id: 'bay-3', name: 'Dayot Upamecano', number: 2, position: 'DEF', role: 'Physical Power Centre-Back', rating: 85, status: 'starting', x: 62, y: 74 },
      { id: 'bay-4', name: 'Kim Min-jae', number: 3, position: 'DEF', role: 'The Monster Aggressive CB', rating: 86, status: 'in_form', x: 38, y: 74 },
      { id: 'bay-5', name: 'Alphonso Davies', number: 19, position: 'DEF', role: 'Roadrunner Rapid Left Back', rating: 87, status: 'in_form', x: 18, y: 72 },
      { id: 'bay-6', name: 'Joshua Kimmich', number: 6, position: 'MID', role: 'Midfield Brain & Pass Master', rating: 89, status: 'key_man', x: 40, y: 55 },
      { id: 'bay-7', name: 'Aleksandar Pavlović', number: 45, position: 'MID', role: 'Prodigy Deep Playmaker', rating: 84, status: 'in_form', x: 60, y: 55 },
      { id: 'bay-8', name: 'Michael Olise', number: 17, position: 'FWD', role: 'Sensational Cutting Winger', rating: 87, status: 'in_form', x: 82, y: 35 },
      { id: 'bay-9', name: 'Jamal Musiala', number: 42, position: 'MID', role: 'Wizard Attacking Midfielder', rating: 91, status: 'key_man', x: 50, y: 36 },
      { id: 'bay-10', name: 'Serge Gnabry', number: 7, position: 'FWD', role: 'Direct Scoring Winger', rating: 84, status: 'in_form', x: 18, y: 35 },
      { id: 'bay-11', name: 'Harry Kane', number: 9, position: 'FWD', role: 'World-Class Striker & Playmaker', rating: 93, status: 'key_man', x: 50, y: 16 }
    ],
    bench: [
      { id: 'bay-b1', name: 'Leroy Sané', number: 10, position: 'FWD', role: 'Explosive Winger Sub', rating: 86, status: 'starting', x: 50, y: 0 },
      { id: 'bay-b2', name: 'Thomas Müller', number: 25, position: 'FWD', role: 'Space Interpreter Legend', rating: 84, status: 'starting', x: 50, y: 0 },
      { id: 'bay-b3', name: 'Kingsley Coman', number: 11, position: 'FWD', role: 'Speed Winger', rating: 84, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'bay-inj-1', name: 'Hiroki Ito', position: 'DEF', rating: 81, injuryType: 'Metatarsal Fracture Recovery', expectedReturn: '3 weeks', impactSeverity: 'moderate', tacticalImpact: 'Kim Min-jae and Upamecano starting partnership locked' },
      { id: 'bay-inj-2', name: 'Josip Stanišić', position: 'DEF', rating: 82, injuryType: 'Collateral Ligament Tear', expectedReturn: '2-3 weeks', impactSeverity: 'moderate', tacticalImpact: 'Laimer starts at RB' }
    ],
    suspensions: []
  },

  dortmund: {
    formation: {
      name: '4-3-3 Fast Transition Attack',
      shape: '4-3-3',
      philosophy: 'Sahin vertical football targeting Guirassy hold-up play and Brandt through-balls.',
      strengths: ['Fast counter-attacks', 'Brandt 13 key passes', 'Yellow Wall home crowd advantage'],
      weaknesses: ['Vulnerable when caught on turnover']
    },
    startingXI: [
      { id: 'bvb-1', name: 'Gregor Kobel', number: 1, position: 'GK', role: 'Elite Shot Stopper', rating: 87, status: 'key_man', x: 50, y: 88 },
      { id: 'bvb-2', name: 'Julian Ryerson', number: 26, position: 'DEF', role: 'Tenacious Right Back', rating: 81, status: 'starting', x: 80, y: 72 },
      { id: 'bvb-3', name: 'Waldemar Anton', number: 3, position: 'DEF', role: 'Solid Centre-Back', rating: 83, status: 'starting', x: 62, y: 74 },
      { id: 'bvb-4', name: 'Nico Schlotterbeck', number: 4, position: 'DEF', role: 'Playmaking CB', rating: 86, status: 'key_man', x: 38, y: 74 },
      { id: 'bvb-5', name: 'Ramy Bensebaini', number: 5, position: 'DEF', role: 'Left Fullback', rating: 80, status: 'starting', x: 20, y: 72 },
      { id: 'bvb-6', name: 'Emre Can', number: 23, position: 'MID', role: 'Physical Anchor Captain', rating: 82, status: 'starting', x: 50, y: 55 },
      { id: 'bvb-7', name: 'Marcel Sabitzer', number: 20, position: 'MID', role: 'Box-to-Box Shooter', rating: 84, status: 'in_form', x: 68, y: 44 },
      { id: 'bvb-8', name: 'Julian Brandt', number: 10, position: 'MID', role: 'Chief Creator', rating: 85, status: 'key_man', x: 32, y: 44 },
      { id: 'bvb-9', name: 'Karim Adeyemi', number: 27, position: 'FWD', role: 'Rocket Speed Winger', rating: 82, status: 'in_form', x: 82, y: 22 },
      { id: 'bvb-10', name: 'Serhou Guirassy', number: 9, position: 'FWD', role: 'Clinical Fox in Box', rating: 86, status: 'key_man', x: 50, y: 16 },
      { id: 'bvb-11', name: 'Jamie Gittens', number: 43, position: 'FWD', role: 'Direct Dribbler', rating: 81, status: 'in_form', x: 18, y: 22 }
    ],
    bench: [
      { id: 'bvb-b1', name: 'Maximilian Beier', number: 14, position: 'FWD', role: 'Speed Forward Sub', rating: 80, status: 'starting', x: 50, y: 0 },
      { id: 'bvb-b2', name: 'Felix Nmecha', number: 8, position: 'MID', role: 'Midfield Sub', rating: 80, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'bvb-inj-1', name: 'Niklas Süle', position: 'DEF', rating: 82, injuryType: 'Syndesmosis Knock', expectedReturn: '2 weeks', impactSeverity: 'minor', tacticalImpact: 'Anton and Schlotterbeck continue at CB' }
    ],
    suspensions: []
  },

  leverkusen: {
    formation: {
      name: '3-4-2-1 Total Fluid Mastery',
      shape: '3-4-2-1',
      philosophy: 'Xabi Alonso unbeaten tactical machine with Grimaldo and Frimpong creating relentless 5-man attacking fronts.',
      strengths: ['Late game clutch goals', 'Wirtz Ballon d\'Or level playmaking', 'Wing-back scoring machine (Frimpong & Grimaldo)'],
      weaknesses: ['Can leave space behind wingbacks against elite counter-pressers']
    },
    startingXI: [
      { id: 'lev-1', name: 'Lukáš Hrádecký', number: 1, position: 'GK', role: 'Captain Shot Stopper', rating: 84, status: 'starting', x: 50, y: 88 },
      { id: 'lev-2', name: 'Edmond Tapsoba', number: 12, position: 'DEF', role: 'Calm Ball Playing CB', rating: 85, status: 'in_form', x: 78, y: 74 },
      { id: 'lev-3', name: 'Jonathan Tah', number: 4, position: 'DEF', role: 'Aerial Rock CB', rating: 86, status: 'key_man', x: 50, y: 76 },
      { id: 'lev-4', name: 'Piero Hincapié', number: 3, position: 'DEF', role: 'Aggressive Left CB', rating: 83, status: 'starting', x: 22, y: 74 },
      { id: 'lev-5', name: 'Jeremie Frimpong', number: 30, position: 'DEF', role: 'Rocket Attacking Wingback', rating: 87, status: 'key_man', x: 86, y: 48 },
      { id: 'lev-6', name: 'Granit Xhaka', number: 34, position: 'MID', role: 'Midfield General & Leader', rating: 88, status: 'key_man', x: 60, y: 56 },
      { id: 'lev-7', name: 'Robert Andrich', number: 8, position: 'MID', role: 'Physical Destroyer', rating: 83, status: 'starting', x: 40, y: 56 },
      { id: 'lev-8', name: 'Alejandro Grimaldo', number: 20, position: 'DEF', role: 'Dead-Ball Wizard Wingback', rating: 88, status: 'key_man', x: 14, y: 48 },
      { id: 'lev-9', name: 'Florian Wirtz', number: 10, position: 'MID', role: 'Genius Free Playmaker', rating: 92, status: 'key_man', x: 65, y: 32 },
      { id: 'lev-10', name: 'Martin Terrier', number: 11, position: 'MID', role: 'Half-Space Inside Forward', rating: 82, status: 'starting', x: 35, y: 32 },
      { id: 'lev-11', name: 'Victor Boniface', number: 22, position: 'FWD', role: 'Powerhouse Striker', rating: 86, status: 'key_man', x: 50, y: 16 }
    ],
    bench: [
      { id: 'lev-b1', name: 'Patrik Schick', number: 14, position: 'FWD', role: 'Clutch Sub Striker', rating: 82, status: 'in_form', x: 50, y: 0 },
      { id: 'lev-b2', name: 'Amine Adli', number: 21, position: 'FWD', role: 'Speed Sub', rating: 81, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'lev-inj-1', name: 'Exequiel Palacios', position: 'MID', rating: 84, injuryType: 'Muscle Fatigue', expectedReturn: '1 week', impactSeverity: 'minor', tacticalImpact: 'Andrich partners Xhaka in double pivot' }
    ],
    suspensions: []
  },

  psg: {
    formation: {
      name: '4-3-3 Fast Vertical Pressing',
      shape: '4-3-3',
      philosophy: 'Luis Enrique possession football with lightning wings Barcola and Dembélé creating overloads.',
      strengths: ['High pressing turnover rate', 'Wide 1v1 dribble success (71%)', 'Hakimi offensive wing output'],
      weaknesses: ['Occasional finishing inconsistency without a fixed 30-goal focal number 9']
    },
    startingXI: [
      { id: 'psg-1', name: 'Gianluigi Donnarumma', number: 1, position: 'GK', role: 'Giant Shot-Stopper', rating: 88, status: 'key_man', x: 50, y: 88 },
      { id: 'psg-2', name: 'Achraf Hakimi', number: 2, position: 'DEF', role: 'Super-Weapon Right Wingback', rating: 89, status: 'key_man', x: 82, y: 70 },
      { id: 'psg-3', name: 'Marquinhos', number: 5, position: 'DEF', role: 'Captain & Anticipation CB', rating: 87, status: 'key_man', x: 62, y: 74 },
      { id: 'psg-4', name: 'Willian Pacho', number: 51, position: 'DEF', role: 'Aggressive Stopper CB', rating: 84, status: 'in_form', x: 38, y: 74 },
      { id: 'psg-5', name: 'Nuno Mendes', number: 25, position: 'DEF', role: 'Speed Merchant Left Back', rating: 86, status: 'in_form', x: 18, y: 70 },
      { id: 'psg-6', name: 'Vitinha', number: 17, position: 'MID', role: 'Metronome Tempo Controller', rating: 88, status: 'key_man', x: 50, y: 55 },
      { id: 'psg-7', name: 'Warren Zaïre-Emery', number: 33, position: 'MID', role: 'Wonderkid Powerhouse', rating: 85, status: 'in_form', x: 70, y: 45 },
      { id: 'psg-8', name: 'Fabián Ruiz', number: 8, position: 'MID', role: 'Silky Left-Footed Playmaker', rating: 85, status: 'in_form', x: 30, y: 45 },
      { id: 'psg-9', name: 'Ousmane Dembélé', number: 10, position: 'FWD', role: 'Two-Footed Chaos Winger', rating: 87, status: 'key_man', x: 82, y: 22 },
      { id: 'psg-10', name: 'Marco Asensio', number: 11, position: 'FWD', role: 'False Nine Link Player', rating: 83, status: 'starting', x: 50, y: 16 },
      { id: 'psg-11', name: 'Bradley Barcola', number: 29, position: 'FWD', role: 'Lethal Inverted Left Winger', rating: 86, status: 'in_form', x: 18, y: 22 }
    ],
    bench: [
      { id: 'psg-b1', name: 'Kang-in Lee', number: 19, position: 'MID', role: 'Creative Sub', rating: 83, status: 'in_form', x: 50, y: 0 },
      { id: 'psg-b2', name: 'Randal Kolo Muani', number: 23, position: 'FWD', role: 'Striker Sub', rating: 82, status: 'starting', x: 50, y: 0 },
      { id: 'psg-b3', name: 'Lucas Beraldo', number: 35, position: 'DEF', role: 'CB Sub', rating: 80, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'psg-inj-1', name: 'Lucas Hernández', position: 'DEF', rating: 84, injuryType: 'ACL Recovery', expectedReturn: '6 weeks', impactSeverity: 'moderate', tacticalImpact: 'Pacho firmly entrenched at LCB' },
      { id: 'psg-inj-2', name: 'Gonçalo Ramos', position: 'FWD', rating: 83, injuryType: 'Ankle Ligament Surgery', expectedReturn: '1 month', impactSeverity: 'moderate', tacticalImpact: 'Asensio/Barcola sharing false nine role' }
    ],
    suspensions: []
  },

  liverpool: {
    formation: {
      name: '4-3-3 Arne Slot Controlled Dominance',
      shape: '4-3-3',
      philosophy: 'Compact midfield possession, rapid wing overloads with Díaz and Gakpo, high-line counter-press anchored by Van Dijk.',
      strengths: ['Wide 1v1 explosive isolation (Luis Díaz)', 'Midfield ball circulation (Mac Allister & Gravenberch)', 'Set-piece aerial threat (Van Dijk)'],
      weaknesses: ['Transition space behind advancing fullbacks']
    },
    startingXI: [
      { id: 'liv-1', name: 'Alisson Becker', number: 1, position: 'GK', role: 'Elite Sweeper Keeper', rating: 89, status: 'key_man', x: 50, y: 88 },
      { id: 'liv-2', name: 'Trent Alexander-Arnold', number: 66, position: 'DEF', role: 'Inverted Playmaking Right Back', rating: 88, status: 'key_man', x: 82, y: 70 },
      { id: 'liv-3', name: 'Ibrahima Konaté', number: 5, position: 'DEF', role: 'Power Recovery CB', rating: 86, status: 'in_form', x: 62, y: 74 },
      { id: 'liv-4', name: 'Virgil van Dijk', number: 4, position: 'DEF', role: 'Captain & Aerial Bedrock', rating: 90, status: 'key_man', x: 38, y: 74 },
      { id: 'liv-5', name: 'Andy Robertson', number: 26, position: 'DEF', role: 'Relentless Overlapping Left Back', rating: 86, status: 'starting', x: 18, y: 70 },
      { id: 'liv-6', name: 'Ryan Gravenberch', number: 38, position: 'MID', role: 'Dynamic Deep Pivot', rating: 86, status: 'in_form', x: 50, y: 55 },
      { id: 'liv-7', name: 'Dominik Szoboszlai', number: 8, position: 'MID', role: 'High-Press Box Engine', rating: 87, status: 'starting', x: 70, y: 44 },
      { id: 'liv-8', name: 'Alexis Mac Allister', number: 10, position: 'MID', role: 'Tempo Conductor Playmaker', rating: 88, status: 'key_man', x: 30, y: 44 },
      { id: 'liv-9', name: 'Federico Chiesa', number: 14, position: 'FWD', role: 'Direct Explosive Right Winger', rating: 84, status: 'in_form', x: 84, y: 22 },
      { id: 'liv-10', name: 'Cody Gakpo', number: 18, position: 'FWD', role: 'Clinical Complete Forward', rating: 87, status: 'in_form', x: 50, y: 16 },
      { id: 'liv-11', name: 'Luis Díaz', number: 7, position: 'FWD', role: 'Lethal Inverted Left Winger', rating: 89, status: 'key_man', x: 16, y: 22 }
    ],
    bench: [
      { id: 'liv-b1', name: 'Darwin Núñez', number: 9, position: 'FWD', role: 'Impact Target Striker', rating: 85, status: 'in_form', x: 50, y: 0 },
      { id: 'liv-b2', name: 'Diogo Jota', number: 20, position: 'FWD', role: 'Instinctive Box Finisher', rating: 85, status: 'starting', x: 50, y: 0 },
      { id: 'liv-b3', name: 'Curtis Jones', number: 17, position: 'MID', role: 'Midfield Controller Sub', rating: 82, status: 'starting', x: 50, y: 0 },
      { id: 'liv-b4', name: 'Conor Bradley', number: 84, position: 'DEF', role: 'Explosive Fullback Sub', rating: 81, status: 'starting', x: 50, y: 0 },
      { id: 'liv-b5', name: 'Caoimhín Kelleher', number: 62, position: 'GK', role: 'Reliable Shot Stopper', rating: 81, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: 'liv-inj-1', name: 'Harvey Elliott', position: 'MID', rating: 82, injuryType: 'Foot Contusion Rehab', expectedReturn: '1-2 weeks', impactSeverity: 'minor', tacticalImpact: 'Szoboszlai and Jones managing right half-space duties' }
    ],
    suspensions: []
  },

  barcelona_femeni: {
    formation: {
      name: '4-3-3 Total Tiki-Taka Dominance',
      shape: '4-3-3',
      philosophy: 'Unrivalled positional possession with Bonmatí & Putellas orchestrating, high fullbacks, and Hansen-Paralluelo lethal wing pace.',
      strengths: ['Midfield possession monopoly (Bonmatí/Putellas)', 'Lethal wing creation (Hansen)', 'Aggressive counter-pressing in opponent half'],
      weaknesses: ['Vulnerability to deep counter-attacks over high backline']
    },
    startingXI: [
      { id: 'bf-1', name: 'Cata Coll', number: 13, position: 'GK', role: 'Ball-Playing Sweeper Keeper', rating: 90, status: 'starting', x: 50, y: 88 },
      { id: 'bf-2', name: 'Ona Batlle', number: 22, position: 'DEF', role: 'Inverted Dynamic Right Back', rating: 91, status: 'in_form', x: 82, y: 70 },
      { id: 'bf-3', name: 'Irene Paredes', number: 2, position: 'DEF', role: 'Defensive Anchor & Aerial Leader', rating: 90, status: 'starting', x: 62, y: 74 },
      { id: 'bf-4', name: 'Mapi León', number: 4, position: 'DEF', role: 'World-Class Left-Foot Distributor', rating: 92, status: 'key_man', x: 38, y: 74 },
      { id: 'bf-5', name: 'Fridolina Rolfö', number: 16, position: 'DEF', role: 'Powerhouse Overlapping Left Back', rating: 90, status: 'starting', x: 18, y: 70 },
      { id: 'bf-6', name: 'Patri Guijarro', number: 12, position: 'MID', role: 'Deep-Lying Shield & Box Finisher', rating: 92, status: 'key_man', x: 50, y: 55 },
      { id: 'bf-7', name: 'Aitana Bonmatí', number: 14, position: 'MID', role: 'Ballon dOr World Midfield Maestro', rating: 95, status: 'key_man', x: 70, y: 44 },
      { id: 'bf-8', name: 'Alexia Putellas', number: 11, position: 'MID', role: 'Legendary Playmaking Captain', rating: 94, status: 'key_man', x: 30, y: 44 },
      { id: 'bf-9', name: 'Caroline Graham Hansen', number: 10, position: 'FWD', role: 'World #1 1v1 Right Winger', rating: 94, status: 'key_man', x: 84, y: 22 },
      { id: 'bf-10', name: 'Ewa Pajor', number: 17, position: 'FWD', role: 'Explosive Center Forward', rating: 91, status: 'in_form', x: 50, y: 16 },
      { id: 'bf-11', name: 'Salma Paralluelo', number: 7, position: 'FWD', role: 'High-Speed Inverted Left Winger', rating: 91, status: 'in_form', x: 16, y: 22 }
    ],
    bench: [
      { id: 'bf-b1', name: 'Claudia Pina', number: 6, position: 'FWD', role: 'Technical Inside Forward', rating: 88, status: 'in_form', x: 50, y: 0 },
      { id: 'bf-b2', name: 'Keira Walsh', number: 21, position: 'MID', role: 'Elite Regista Distributor', rating: 90, status: 'starting', x: 50, y: 0 },
      { id: 'bf-b3', name: 'Marta Torrejón', number: 8, position: 'DEF', role: 'Veteran Defensive Cover', rating: 85, status: 'starting', x: 50, y: 0 },
      { id: 'bf-b4', name: 'Gemma Font', number: 1, position: 'GK', role: 'Backup Goalkeeper', rating: 82, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [],
    suspensions: []
  },

  chelsea_women: {
    formation: {
      name: '4-2-3-1 Explosive Attack',
      shape: '4-2-3-1',
      philosophy: 'Fast vertical progression through Lauren James, lethal box presence from Kerr, with Cuthbert anchoring the engine room.',
      strengths: ['Unstoppable 1v1 isolation play (James)', 'Relentless pressing transitions', 'Lethal set-piece danger (Bright)'],
      weaknesses: ['Space behind advanced fullbacks']
    },
    startingXI: [
      { id: 'cw-1', name: 'Hannah Hampton', number: 1, position: 'GK', role: 'Agile Shot Stopper', rating: 89, status: 'in_form', x: 50, y: 88 },
      { id: 'cw-2', name: 'Lucy Bronze', number: 22, position: 'DEF', role: 'Legendary Attacking Right Back', rating: 90, status: 'key_man', x: 82, y: 70 },
      { id: 'cw-3', name: 'Millie Bright', number: 4, position: 'DEF', role: 'Captain & Dominant Stopper', rating: 90, status: 'key_man', x: 62, y: 74 },
      { id: 'cw-4', name: 'Kadeisha Buchanan', number: 21, position: 'DEF', role: 'Athletic Recovery CB', rating: 88, status: 'starting', x: 38, y: 74 },
      { id: 'cw-5', name: 'Niamh Charles', number: 7, position: 'DEF', role: 'Dynamic Left Back', rating: 87, status: 'starting', x: 18, y: 70 },
      { id: 'cw-6', name: 'Erin Cuthbert', number: 22, position: 'MID', role: 'Tireless Midfield Enforcer', rating: 90, status: 'key_man', x: 62, y: 56 },
      { id: 'cw-7', name: 'Sjoeke Nüsken', number: 6, position: 'MID', role: 'Box-to-Box Threat', rating: 88, status: 'in_form', x: 38, y: 56 },
      { id: 'cw-8', name: 'Johanna Rytting Kaneryd', number: 19, position: 'FWD', role: 'Direct Line-Breaker Winger', rating: 88, status: 'starting', x: 82, y: 36 },
      { id: 'cw-9', name: 'Lauren James', number: 10, position: 'MID', role: 'World-Class Magician #10', rating: 93, status: 'key_man', x: 50, y: 36 },
      { id: 'cw-10', name: 'Guro Reiten', number: 11, position: 'FWD', role: 'Pinpoint Crosser & Inside Winger', rating: 89, status: 'in_form', x: 18, y: 36 },
      { id: 'cw-11', name: 'Sam Kerr', number: 20, position: 'FWD', role: 'World-Class Poacher & Leader', rating: 92, status: 'key_man', x: 50, y: 16 }
    ],
    bench: [
      { id: 'cw-b1', name: 'Aggie Beever-Jones', number: 33, position: 'FWD', role: 'High-Impact Striker', rating: 87, status: 'in_form', x: 50, y: 0 },
      { id: 'cw-b2', name: 'Mayra Ramírez', number: 7, position: 'FWD', role: 'Physical Power Forward', rating: 88, status: 'starting', x: 50, y: 0 },
      { id: 'cw-b3', name: 'Sandy Baltimore', number: 17, position: 'MID', role: 'Speedy Winger Sub', rating: 86, status: 'starting', x: 50, y: 0 },
      { id: 'cw-b4', name: 'Zecira Musovic', number: 1, position: 'GK', role: 'Reliable Shot Stopper', rating: 84, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [],
    suspensions: []
  },

  lyon_feminin: {
    formation: {
      name: '4-3-3 European Champion Setup',
      shape: '4-3-3',
      philosophy: 'Physical supremacy, dominant aerial threat (Renard, Hegerberg), and lightning wing breaks (Diani).',
      strengths: ['Unrivalled European experience', 'Set-piece dominance (Renard)', 'Deadly penalty box finishing (Hegerberg)'],
      weaknesses: ['Can be stretched by quick narrow combination play']
    },
    startingXI: [
      { id: 'ol-1', name: 'Christiane Endler', number: 1, position: 'GK', role: 'World #1 Goalkeeper', rating: 93, status: 'key_man', x: 50, y: 88 },
      { id: 'ol-2', name: 'Ellie Carpenter', number: 12, position: 'DEF', role: 'Speedy Overlapping Fullback', rating: 89, status: 'in_form', x: 82, y: 70 },
      { id: 'ol-3', name: 'Vanessa Gilles', number: 21, position: 'DEF', role: 'Dominant Dual-Winner CB', rating: 88, status: 'starting', x: 62, y: 74 },
      { id: 'ol-4', name: 'Wendie Renard', number: 3, position: 'DEF', role: 'Towering Iconic Captain', rating: 91, status: 'key_man', x: 38, y: 74 },
      { id: 'ol-5', name: 'Selma Bacha', number: 4, position: 'DEF', role: 'Dynamic Left Back & Crosser', rating: 90, status: 'key_man', x: 18, y: 70 },
      { id: 'ol-6', name: 'Damaris Egurrola', number: 6, position: 'MID', role: 'Deep Shield Destroyer', rating: 88, status: 'starting', x: 50, y: 55 },
      { id: 'ol-7', name: 'Lindsey Horan', number: 26, position: 'MID', role: 'Complete Midfield Conductor', rating: 91, status: 'key_man', x: 70, y: 44 },
      { id: 'ol-8', name: 'Daniëlle van de Donk', number: 17, position: 'MID', role: 'Tenacious High-Press #8', rating: 89, status: 'in_form', x: 30, y: 44 },
      { id: 'ol-9', name: 'Kadidiatou Diani', number: 11, position: 'FWD', role: 'Explosive Speed Winger', rating: 92, status: 'key_man', x: 84, y: 22 },
      { id: 'ol-10', name: 'Ada Hegerberg', number: 14, position: 'FWD', role: 'All-Time UWCL Top Scorer', rating: 93, status: 'key_man', x: 50, y: 16 },
      { id: 'ol-11', name: 'Melchie Dumornay', number: 19, position: 'FWD', role: 'Generational Dynamic Attacker', rating: 90, status: 'in_form', x: 16, y: 22 }
    ],
    bench: [
      { id: 'ol-b1', name: 'Eugénie Le Sommer', number: 9, position: 'FWD', role: 'French Legend Poacher', rating: 87, status: 'in_form', x: 50, y: 0 },
      { id: 'ol-b2', name: 'Amel Majri', number: 7, position: 'MID', role: 'Creative Left-Foot Maestro', rating: 87, status: 'starting', x: 50, y: 0 },
      { id: 'ol-b3', name: 'Laura Benkarth', number: 30, position: 'GK', role: 'Backup Shot Stopper', rating: 83, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [],
    suspensions: []
  },

  arsenal_women: {
    formation: {
      name: '4-2-3-1 High Fluidity',
      shape: '4-2-3-1',
      philosophy: 'Controlled build-up from Williamson, rapid wing play from Beth Mead, and lethal channel running by Alessia Russo.',
      strengths: ['World-class distribution from deep (Williamson)', 'High-volume crossing and set-pieces (Mead)', 'Clinical Russo holdup play'],
      weaknesses: ['Transition vulnerability against rapid physical wingers']
    },
    startingXI: [
      { id: 'aw-1', name: 'Manuela Zinsberger', number: 1, position: 'GK', role: 'Reliable Shot Stopper', rating: 88, status: 'starting', x: 50, y: 88 },
      { id: 'aw-2', name: 'Emily Fox', number: 2, position: 'DEF', role: 'Athletic Modern Right Back', rating: 89, status: 'in_form', x: 82, y: 70 },
      { id: 'aw-3', name: 'Lotte Wubben-Moy', number: 3, position: 'DEF', role: 'Stopper Center Back', rating: 87, status: 'starting', x: 62, y: 74 },
      { id: 'aw-4', name: 'Leah Williamson', number: 6, position: 'DEF', role: 'Ball-Playing Captain & Leader', rating: 90, status: 'key_man', x: 38, y: 74 },
      { id: 'aw-5', name: 'Katie McCabe', number: 11, position: 'DEF', role: 'Tenacious Aggressive Left Back', rating: 89, status: 'in_form', x: 18, y: 70 },
      { id: 'aw-6', name: 'Lia Wälti', number: 13, position: 'MID', role: 'Two-Footed Deep Anchor', rating: 89, status: 'key_man', x: 62, y: 56 },
      { id: 'aw-7', name: 'Kim Little', number: 10, position: 'MID', role: 'Midfield Controller & Veteran', rating: 90, status: 'key_man', x: 38, y: 56 },
      { id: 'aw-8', name: 'Beth Mead', number: 9, position: 'FWD', role: 'Golden Boot Right Winger', rating: 90, status: 'key_man', x: 82, y: 36 },
      { id: 'aw-9', name: 'Mariona Caldentey', number: 8, position: 'MID', role: 'Technical Inside Playmaker', rating: 89, status: 'in_form', x: 50, y: 36 },
      { id: 'aw-10', name: 'Caitlin Foord', number: 19, position: 'FWD', role: 'Direct Powerful Winger', rating: 88, status: 'starting', x: 18, y: 36 },
      { id: 'aw-11', name: 'Alessia Russo', number: 23, position: 'FWD', role: 'Complete Dynamic Striker', rating: 91, status: 'key_man', x: 50, y: 16 }
    ],
    bench: [
      { id: 'aw-b1', name: 'Stina Blackstenius', number: 25, position: 'FWD', role: 'Direct Line Runner', rating: 87, status: 'in_form', x: 50, y: 0 },
      { id: 'aw-b2', name: 'Frida Maanum', number: 12, position: 'MID', role: 'Power Box Midfielder', rating: 87, status: 'starting', x: 50, y: 0 },
      { id: 'aw-b3', name: 'Steph Catley', number: 7, position: 'DEF', role: 'Experienced Fullback', rating: 86, status: 'starting', x: 50, y: 0 },
      { id: 'aw-b4', name: 'Daphne van Domselaar', number: 14, position: 'GK', role: 'Dutch International GK', rating: 86, status: 'starting', x: 50, y: 0 }
    ],
    injuries: [],
    suspensions: []
  }
};


export const DEFAULT_GENERIC_SQUAD = (teamId: string, teamName: string, overall: number, primaryColor: string): TeamSquadData => {
  return {
    formation: {
      name: '4-3-3 Balanced Pro System',
      shape: '4-3-3',
      philosophy: `Disciplined tactical setup emphasizing solid midfield shape, compact transitions & direct flank progression for ${teamName}.`,
      strengths: ['Compact defensive lines', 'Organized transition structure', 'Physical duel commitment'],
      weaknesses: ['Limited creative depth against top-5 world sides']
    },
    startingXI: [
      { id: `${teamId}-gk`, name: 'Starting Keeper', number: 1, position: 'GK', role: 'Goalkeeper', rating: Math.max(74, overall - 2), status: 'starting', x: 50, y: 88 },
      { id: `${teamId}-rb`, name: 'Right Back', number: 2, position: 'DEF', role: 'Right Fullback', rating: Math.max(73, overall - 3), status: 'starting', x: 80, y: 72 },
      { id: `${teamId}-rcb`, name: 'Right CB', number: 4, position: 'DEF', role: 'Centre-Back', rating: Math.max(75, overall - 1), status: 'starting', x: 62, y: 74 },
      { id: `${teamId}-lcb`, name: 'Left CB', number: 5, position: 'DEF', role: 'Centre-Back', rating: Math.max(75, overall - 1), status: 'starting', x: 38, y: 74 },
      { id: `${teamId}-lb`, name: 'Left Back', number: 3, position: 'DEF', role: 'Left Fullback', rating: Math.max(73, overall - 3), status: 'starting', x: 20, y: 72 },
      { id: `${teamId}-dm`, name: 'Defensive Mid', number: 6, position: 'MID', role: 'Anchor Pivot', rating: Math.max(74, overall - 2), status: 'starting', x: 50, y: 56 },
      { id: `${teamId}-rcm`, name: 'Right Midfielder', number: 8, position: 'MID', role: 'Box-to-Box', rating: Math.max(76, overall), status: 'starting', x: 68, y: 45 },
      { id: `${teamId}-lcm`, name: 'Left Midfielder', number: 10, position: 'MID', role: 'Advanced Playmaker', rating: Math.max(77, overall + 1), status: 'in_form', x: 32, y: 45 },
      { id: `${teamId}-rw`, name: 'Right Winger', number: 7, position: 'FWD', role: 'Direct Winger', rating: Math.max(77, overall + 1), status: 'in_form', x: 82, y: 22 },
      { id: `${teamId}-st`, name: 'Centre Forward', number: 9, position: 'FWD', role: 'Target Striker', rating: Math.max(78, overall + 2), status: 'key_man', x: 50, y: 16 },
      { id: `${teamId}-lw`, name: 'Left Winger', number: 11, position: 'FWD', role: 'Inside Forward', rating: Math.max(76, overall), status: 'starting', x: 18, y: 22 }
    ],
    bench: [
      { id: `${teamId}-b1`, name: 'Impact Striker', number: 19, position: 'FWD', role: 'Sub Striker', rating: Math.max(72, overall - 4), status: 'starting', x: 50, y: 0 },
      { id: `${teamId}-b2`, name: 'Midfield Sub', number: 16, position: 'MID', role: 'Energy Sub', rating: Math.max(72, overall - 4), status: 'starting', x: 50, y: 0 },
      { id: `${teamId}-b3`, name: 'Defender Sub', number: 14, position: 'DEF', role: 'CB Sub', rating: Math.max(71, overall - 5), status: 'starting', x: 50, y: 0 }
    ],
    injuries: [
      { id: `${teamId}-inj-1`, name: 'Squad Rotation Player', position: 'MID', rating: Math.max(72, overall - 3), injuryType: 'Hamstring Tightness', expectedReturn: '1 week', impactSeverity: 'minor', tacticalImpact: 'Squad rotation covered by bench' }
    ],
    suspensions: []
  };
};
