import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Globe2, Play } from 'lucide-react';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  return (
    <div className="relative flex-1 w-full h-full flex flex-col items-center justify-between p-6 text-center overflow-hidden">
      {/* Background Animated Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-80 h-80 rounded-full border border-cyan-500/20 animate-ping opacity-25" />
        <div className="w-96 h-96 rounded-full border border-blue-500/10 animate-radar" />
      </div>

      {/* Top Studio Brand */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-6 flex flex-col items-center gap-1 z-10"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400/80">
          SKETCHVERSE INNOVATIONS
        </span>
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono text-cyan-300">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span>AAA Space Prototype v1.0</span>
        </div>
      </motion.div>

      {/* Center Animated Logo & Globe Hero */}
      <div className="flex flex-col items-center justify-center gap-6 my-auto z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: 'spring' }}
          className="relative w-44 h-44 flex items-center justify-center"
        >
          {/* Glowing Aura */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-emerald-400 blur-2xl opacity-40 animate-pulse" />

          {/* Earth Hologram Frame */}
          <div className="relative w-36 h-36 rounded-full bg-slate-900/80 border-2 border-cyan-400/60 p-2 shadow-2xl flex items-center justify-center">
            <Globe2 className="w-24 h-24 text-cyan-400 animate-spin-slow" />
            <div className="absolute inset-0 rounded-full border border-cyan-300/30 animate-radar" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-2"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white drop-shadow-[0_0_20px_rgba(0,242,254,0.5)]">
            EARTH<span className="text-cyan-400"> CONNECT</span>
          </h1>
          <p className="text-xs uppercase font-mono tracking-widest text-emerald-400/90 font-semibold">
            RESTORE. REBUILD. SUSTAIN.
          </p>
          <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed pt-1">
            Reconnect fragmented continental plates and restore the planetary magnetic core.
          </p>
        </motion.div>
      </div>

      {/* Bottom Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full pb-6 space-y-3 z-10"
      >
        <SciFiButton
          onClick={() => {
            sound.playPowerUp();
            onStart();
          }}
          variant="cyan"
          size="lg"
          fullWidth
          icon={<Play className="w-4 h-4 fill-white" />}
        >
          TAP TO CONNECT
        </SciFiButton>

        <p className="text-[10px] font-mono text-slate-500">
          3D Earth Globe Puzzle • Phase 1 MVP Scope
        </p>
      </motion.div>
    </div>
  );
};
