import React from 'react';
import { motion } from 'motion/react';
import { Layers, Globe, Rocket, Sparkles, CheckCircle2 } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface RoadmapScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const RoadmapScreen: React.FC<RoadmapScreenProps> = ({ player, onNavigate }) => {
  const phases = [
    {
      phase: 'PHASE 1 MVP (CURRENT)',
      title: '3D Earth Globe First 10 Levels',
      status: 'Active',
      desc: '3D Globe puzzle board, hex/plate snapping, rotatable 360 view, timer, score, hint powerups, and 10 playable continent levels.',
      active: true,
    },
    {
      phase: 'PHASE 2 EXPANSION',
      title: 'Nature & Cities + Mars Terraforming',
      status: 'In Development',
      desc: 'Levels 11-50: Nature biomes (forests, rivers), smart cities, transport networks, and Mars terraforming expansion.',
      active: false,
    },
    {
      phase: 'PHASE 3 DEEP SPACE',
      title: 'Jupiter, Saturn & Galactic Alliance',
      status: 'Planned',
      desc: '100+ levels, multiplayer co-op restoration, global live events, and customizable architect bio-domes.',
      active: false,
    },
  ];

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="DEVELOPMENT ROADMAP" />

      <div className="flex-1 w-full overflow-y-auto p-4 space-y-4 pb-20">
        <div className="text-center space-y-1">
          <h2 className="text-lg font-bold font-display text-white">GAME DEVELOPMENT ROADMAP</h2>
          <p className="text-xs text-slate-300">
            Sketchverse Innovations Phase 1 MVP & Expansion Plan
          </p>
        </div>

        {phases.map((p, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl border space-y-2 ${
              p.active
                ? 'glass-card-glow border-cyan-400/50 shadow-xl'
                : 'glass-card border-white/10 opacity-80'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-cyan-300 font-bold">{p.phase}</span>
              <span
                className={`px-2 py-0.5 rounded-full ${
                  p.active
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {p.status}
              </span>
            </div>

            <h3 className="text-sm font-bold text-white font-display">{p.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      <BottomNav activeScreen="home" onNavigate={onNavigate} />
    </div>
  );
};
