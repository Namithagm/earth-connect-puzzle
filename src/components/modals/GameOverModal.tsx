import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, RotateCcw, Home, Clock } from 'lucide-react';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface GameOverModalProps {
  onRetry: () => void;
  onHome: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ onRetry, onHome }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="w-full max-w-sm glass-card p-6 rounded-3xl border border-rose-500/40 text-center space-y-4 shadow-2xl"
      >
        <div className="w-14 h-14 mx-auto rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
          <Clock className="w-8 h-8 animate-pulse" />
        </div>

        <div>
          <h2 className="text-2xl font-bold font-display text-white">TIME EXPIRED</h2>
          <p className="text-xs text-slate-300 pt-1">
            Orbital thermal lock triggered before tectonic plates were sealed.
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <SciFiButton
            onClick={() => {
              sound.playPowerUp();
              onRetry();
            }}
            variant="cyan"
            size="lg"
            fullWidth
            icon={<RotateCcw className="w-4 h-4" />}
          >
            RETRY PUZZLE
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
            RETURN TO DASHBOARD
          </SciFiButton>
        </div>
      </motion.div>
    </div>
  );
};
