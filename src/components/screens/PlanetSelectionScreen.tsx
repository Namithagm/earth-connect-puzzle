import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Lock, Sparkles, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { PlanetData, PlayerProfile, ScreenType } from '../../types';
import { INITIAL_PLANETS } from '../../utils/data';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { Globe3D } from '../Globe3D';
import { sound } from '../../utils/audio';

interface PlanetSelectionScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const PlanetSelectionScreen: React.FC<PlanetSelectionScreenProps> = ({
  player,
  onNavigate,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const planet = INITIAL_PLANETS[selectedIndex];

  const handlePrev = () => {
    sound.playTap();
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : INITIAL_PLANETS.length - 1));
  };

  const handleNext = () => {
    sound.playTap();
    setSelectedIndex((prev) => (prev < INITIAL_PLANETS.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="PLANET EXPANSIONS" />

      {/* Main Area */}
      <div className="flex-1 w-full overflow-y-auto p-4 flex flex-col justify-between pb-20">
        {/* Planet Navigation Header Controls */}
        <div className="flex items-center justify-between z-10 pt-1">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full bg-slate-900/80 border border-white/10 hover:border-cyan-400 text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="text-center">
            <h2 className="text-xl font-bold font-display text-white tracking-wide">
              {planet.name}
            </h2>
            <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
              {planet.subtitle}
            </p>
          </div>

          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-slate-900/80 border border-white/10 hover:border-cyan-400 text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Center 3D Planet Render */}
        <div className="relative w-full h-64 flex items-center justify-center my-2">
          <Globe3D planetType={planet.id} autoRotate restorationPercentage={planet.restorationPercentage} />

          {/* Status Badge Tag */}
          <div className="absolute top-2 right-2 z-20">
            {planet.status === 'active' && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                <CheckCircle2 className="w-3 h-3" /> ACTIVE • 70% RESTORED
              </span>
            )}
            {planet.status === 'locked' && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-mono font-bold">
                <Lock className="w-3 h-3" /> LOCKED • LEVEL 10 REQ
              </span>
            )}
            {planet.status === 'coming_soon' && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-300 text-[10px] font-mono font-bold">
                <Sparkles className="w-3 h-3" /> PHASE 3 ROADMAP
              </span>
            )}
          </div>
        </div>

        {/* Bottom Details Card */}
        <div className="glass-card p-4 rounded-3xl space-y-3 border border-white/10">
          <div className="flex items-center justify-between text-xs font-mono text-slate-300">
            <span>Restoration Scope</span>
            <span className="text-cyan-300 font-bold">{planet.levelsCount} Puzzle Levels</span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {planet.description}
          </p>

          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5 text-[10px] font-mono text-cyan-300/80 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
            <span>Requirement: {planet.unlockRequirement}</span>
          </div>

          {/* Action Button */}
          {planet.status === 'active' ? (
            <SciFiButton
              onClick={() => {
                sound.playPowerUp();
                onNavigate('level-select');
              }}
              variant="cyan"
              size="lg"
              fullWidth
            >
              ENTER EARTH SECTOR (LEVELS 1-10)
            </SciFiButton>
          ) : (
            <SciFiButton
              onClick={() => {
                sound.playTap();
                onNavigate('roadmap');
              }}
              variant="glass"
              size="lg"
              fullWidth
            >
              VIEW EXPANSION ROADMAP
            </SciFiButton>
          )}
        </div>
      </div>

      <BottomNav activeScreen="planet-select" onNavigate={onNavigate} />
    </div>
  );
};
