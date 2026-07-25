import React from 'react';
import { motion } from 'motion/react';
import { Rocket, Sparkles, ArrowLeft } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface ComingSoonScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const ComingSoonScreen: React.FC<ComingSoonScreenProps> = ({
  player,
  onNavigate,
}) => {
  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden text-center">
      <TopHUD player={player} onNavigate={onNavigate} title="SECTOR EXPANSION" />

      <div className="my-auto p-6 space-y-4 z-10">
        <div className="w-16 h-16 mx-auto rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300">
          <Rocket className="w-8 h-8 animate-bounce" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold font-display text-white">COMING SOON IN PHASE 2</h2>
          <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed">
            This sector is currently being terraformed by Sketchverse Innovations. Complete Phase 1 MVP Earth Levels 1-10 to prepare for launch!
          </p>
        </div>

        <SciFiButton
          onClick={() => {
            sound.playTap();
            onNavigate('level-select');
          }}
          variant="cyan"
          size="md"
          icon={<ArrowLeft className="w-4 h-4" />}
        >
          RETURN TO PHASE 1 LEVELS
        </SciFiButton>
      </div>

      <BottomNav activeScreen="home" onNavigate={onNavigate} />
    </div>
  );
};
