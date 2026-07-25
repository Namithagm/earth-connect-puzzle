import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Award, Play, RotateCcw, Share2, Home, Sparkles, Coins, Gem } from 'lucide-react';
import { StarRating } from '../ui/StarRating';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface VictoryModalProps {
  score: number;
  timeSpent: number;
  onNextLevel: () => void;
  onReplay: () => void;
  onHome: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  score,
  timeSpent,
  onNextLevel,
  onReplay,
  onHome,
}) => {
  useEffect(() => {
    // Fire celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f2fe', '#00f5a0', '#ffd200', '#a855f7'],
    });
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="w-full max-w-sm glass-card-glow p-6 rounded-3xl border border-cyan-400/50 text-center space-y-5 shadow-2xl relative overflow-hidden"
      >
        {/* Glowing Aura */}
        <div className="absolute -top-12 -left-12 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold uppercase">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span>CONTINENT RESTORED 100%</span>
          </div>
          <h2 className="text-2xl font-extrabold font-display text-white tracking-tight pt-1">
            SECTOR AWESOME!
          </h2>
          <p className="text-xs text-slate-300">
            Atlantic Ridge Fissure reconnected successfully.
          </p>
        </div>

        {/* 3-Star Rating */}
        <div className="flex justify-center py-2">
          <StarRating stars={3} size="lg" animated />
        </div>

        {/* Score & Rewards Card */}
        <div className="glass-card p-4 rounded-2xl space-y-2 border border-white/10 text-xs font-mono">
          <div className="flex justify-between items-center text-slate-300">
            <span>Base Completion Score</span>
            <span className="text-white font-bold">{score.toLocaleString()} PTS</span>
          </div>
          <div className="flex justify-between items-center text-slate-300">
            <span>Time Speed Bonus</span>
            <span className="text-cyan-300 font-bold">+350 PTS</span>
          </div>
          <div className="border-t border-white/10 pt-2 flex justify-between items-center text-sm font-bold text-yellow-400">
            <span>TOTAL SCORE</span>
            <span>{(score + 350).toLocaleString()} PTS</span>
          </div>

          <div className="pt-2 flex items-center justify-center gap-4 border-t border-white/10">
            <div className="flex items-center gap-1 text-yellow-300 font-bold">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span>+250 COINS</span>
            </div>
            <div className="flex items-center gap-1 text-cyan-300 font-bold">
              <Gem className="w-4 h-4 text-cyan-400" />
              <span>+10 GEMS</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-1">
          <SciFiButton
            onClick={() => {
              sound.playPowerUp();
              onNextLevel();
            }}
            variant="cyan"
            size="lg"
            fullWidth
            icon={<Play className="w-4 h-4 fill-white" />}
          >
            NEXT SECTOR (LEVEL 08)
          </SciFiButton>

          <div className="grid grid-cols-2 gap-2">
            <SciFiButton
              onClick={() => {
                sound.playTap();
                onReplay();
              }}
              variant="glass"
              size="md"
              icon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              REPLAY
            </SciFiButton>

            <SciFiButton
              onClick={() => {
                sound.playTap();
                onHome();
              }}
              variant="glass"
              size="md"
              icon={<Home className="w-3.5 h-3.5" />}
            >
              MENU
            </SciFiButton>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
