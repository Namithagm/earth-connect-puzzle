import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Cpu, Radio } from 'lucide-react';

interface LoadingScreenProps {
  onLoaded: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onLoaded(), 300);
          return 100;
        }
        return prev + 5;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onLoaded]);

  return (
    <div className="relative flex-1 w-full h-full flex flex-col items-center justify-between p-6 text-center overflow-hidden">
      {/* Top Scanner Status */}
      <div className="pt-6 flex items-center gap-2 text-cyan-400 font-mono text-xs z-10">
        <Radio className="w-4 h-4 animate-pulse" />
        <span>SCANNING SOL SYSTEM...</span>
      </div>

      {/* Center Hologram Ring */}
      <div className="my-auto flex flex-col items-center gap-6 z-10">
        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
          <div className="absolute inset-2 rounded-full border border-blue-500/20 border-b-blue-400 animate-spin-slow" />

          <div className="flex flex-col items-center justify-center">
            <Globe className="w-16 h-16 text-cyan-400 animate-pulse" />
            <span className="text-xl font-bold font-mono text-white pt-2">
              {progress}%
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-bold text-white font-display">
            Calibrating Quantum Tectonic Matrix
          </p>
          <p className="text-xs text-slate-400 font-mono">
            {progress < 40 && 'Syncing Earth orbital telemetrics...'}
            {progress >= 40 && progress < 80 && 'Loading Phase 1 continental puzzle nodes...'}
            {progress >= 80 && 'Earth grid locked. Launching Dashboard...'}
          </p>
        </div>
      </div>

      {/* Bottom Progress Bar & Game Tip */}
      <div className="w-full pb-6 space-y-3 z-10">
        <div className="w-full h-2 rounded-full bg-slate-900 border border-white/10 p-0.5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 rounded-full shadow-[0_0_12px_#00f2fe]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-mono bg-slate-900/60 p-2 rounded-xl border border-white/5">
          <Cpu className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
          <span>PRO TIP: Rotate the globe 360° to inspect hidden continent slots!</span>
        </div>
      </div>
    </div>
  );
};
