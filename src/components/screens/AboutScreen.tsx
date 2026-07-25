import React from 'react';
import { motion } from 'motion/react';
import { Globe, Sparkles, Code, ArrowLeft } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface AboutScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ player, onNavigate }) => {
  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="ABOUT & PROPOSAL CREDITS" />

      <div className="flex-1 w-full overflow-y-auto p-4 space-y-4 pb-20">
        <div className="glass-card-glow p-5 rounded-3xl border border-cyan-400/40 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-xl shadow-cyan-500/30">
            <Globe className="w-10 h-10 animate-spin-slow" />
          </div>

          <div>
            <h2 className="text-xl font-extrabold font-display text-white">
              Earth Connect Puzzle
            </h2>
            <p className="text-xs font-mono text-cyan-300">Phase 1 MVP Interactive Prototype</p>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl space-y-2 border border-white/10 text-xs text-slate-300">
          <div className="flex justify-between font-mono py-1 border-b border-white/5">
            <span className="text-slate-400">Prepared For:</span>
            <span className="text-white font-bold">Earth Puzzle Stakeholders</span>
          </div>
          <div className="flex justify-between font-mono py-1 border-b border-white/5">
            <span className="text-slate-400">Prepared By:</span>
            <span className="text-white font-bold">Vimal Kumar</span>
          </div>
          <div className="flex justify-between font-mono py-1 border-b border-white/5">
            <span className="text-slate-400">Company:</span>
            <span className="text-cyan-300 font-bold">Sketchverse Innovations</span>
          </div>
          <div className="flex justify-between font-mono py-1 border-b border-white/5">
            <span className="text-slate-400">Website:</span>
            <span className="text-cyan-300 font-bold">www.sketchverse.in</span>
          </div>
          <div className="flex justify-between font-mono py-1">
            <span className="text-slate-400">Proposal Date:</span>
            <span className="text-white font-bold">July 1, 2026</span>
          </div>
        </div>

        <SciFiButton
          onClick={() => {
            sound.playTap();
            onNavigate('home');
          }}
          variant="cyan"
          size="md"
          fullWidth
          icon={<ArrowLeft className="w-4 h-4" />}
        >
          BACK TO DASHBOARD
        </SciFiButton>
      </div>

      <BottomNav activeScreen="home" onNavigate={onNavigate} />
    </div>
  );
};
