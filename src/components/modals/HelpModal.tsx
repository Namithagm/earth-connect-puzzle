import React from 'react';
import { motion } from 'motion/react';
import { X, RotateCw, Hand, Lightbulb, CheckCircle2 } from 'lucide-react';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface HelpModalProps {
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="w-full max-w-sm glass-card p-5 rounded-3xl border border-cyan-500/30 space-y-4 shadow-2xl relative"
      >
        <button
          onClick={() => {
            sound.playTap();
            onClose();
          }}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <h2 className="text-lg font-bold font-display text-white">HOW TO PLAY</h2>
          <p className="text-[11px] font-mono text-cyan-400 uppercase">
            3D Globe Restoration Controls
          </p>
        </div>

        <div className="space-y-3 text-xs text-slate-300">
          <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <RotateCw className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">360° Globe Rotation</span>
              Drag anywhere on the Earth globe to spin and locate highlighted tectonic sockets.
            </div>
          </div>

          <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <Hand className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">Drag or Tap to Place</span>
              Tap a tectonic fragment from the bottom tray to snap it onto its matching socket slot.
            </div>
          </div>

          <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <Lightbulb className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">Use Power-Ups</span>
              Need help? Use Hint, Time Extender (+30s), or Auto-Snap to clear difficult levels.
            </div>
          </div>
        </div>

        <SciFiButton
          onClick={() => {
            sound.playTap();
            onClose();
          }}
          variant="cyan"
          size="md"
          fullWidth
        >
          GOT IT, ARCHITECT!
        </SciFiButton>
      </motion.div>
    </div>
  );
};
