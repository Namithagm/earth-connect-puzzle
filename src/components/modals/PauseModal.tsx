import React from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, HelpCircle, Volume2, VolumeX, Home } from 'lucide-react';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onHelp: () => void;
  onHome: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  onResume,
  onRestart,
  onHelp,
  onHome,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="w-full max-w-sm glass-card p-6 rounded-3xl border border-cyan-500/30 text-center space-y-4 shadow-2xl"
      >
        <h2 className="text-xl font-bold font-display text-white tracking-wide">
          GAME PAUSED
        </h2>

        <div className="space-y-2.5 pt-2">
          <SciFiButton
            onClick={() => {
              sound.playTap();
              onResume();
            }}
            variant="cyan"
            size="lg"
            fullWidth
            icon={<Play className="w-4 h-4 fill-white" />}
          >
            RESUME PUZZLE
          </SciFiButton>

          <SciFiButton
            onClick={() => {
              sound.playTap();
              onRestart();
            }}
            variant="glass"
            size="md"
            fullWidth
            icon={<RotateCcw className="w-4 h-4" />}
          >
            RESTART LEVEL
          </SciFiButton>

          <SciFiButton
            onClick={() => {
              sound.playTap();
              onHelp();
            }}
            variant="glass"
            size="md"
            fullWidth
            icon={<HelpCircle className="w-4 h-4" />}
          >
            HOW TO PLAY GUIDE
          </SciFiButton>

          <SciFiButton
            onClick={() => {
              sound.playTap();
              onHome();
            }}
            variant="glass"
            size="md"
            fullWidth
            icon={<Home className="w-4 h-4" />}
          >
            ABANDON MISSION
          </SciFiButton>
        </div>
      </motion.div>
    </div>
  );
};
