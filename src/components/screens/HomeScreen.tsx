import React from 'react';
import { motion } from 'motion/react';
import { Play, Globe, Gift, Map, Sparkles, ChevronRight, Award, Flame, Layers } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface HomeScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
  onOpenModal: (modalName: any) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  player,
  onNavigate,
  onOpenModal,
}) => {
  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      {/* Top HUD */}
      <TopHUD player={player} onNavigate={onNavigate} />

      {/* Main Dashboard Scrollable Area */}
      <div className="flex-1 w-full overflow-y-auto p-4 space-y-4 pb-20">
        {/* Daily Streak & Welcome Banner */}
        <div className="glass-card p-3 rounded-2xl flex items-center justify-between border border-amber-500/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/30">
              <Flame className="w-6 h-6 fill-slate-950" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>Daily Streak Active!</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                  Day 5 🔥
                </span>
              </div>
              <p className="text-[10px] text-slate-300">
                Claim 500 Coins + 25 Gems today!
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playTap();
              onNavigate('daily-rewards');
            }}
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold font-mono transition-colors"
          >
            CLAIM
          </button>
        </div>

        {/* Hero Card: Primary Continue Mission (Level 7) */}
        <div className="relative glass-card-glow p-5 rounded-3xl overflow-hidden border border-cyan-400/40 shadow-2xl">
          {/* Decorative Glowing Background */}
          <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-cyan-500/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-wider font-semibold">
                  ACTIVE MISSION • LEVEL 07
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                70% Restored
              </span>
            </div>

            <div>
              <h2 className="text-xl font-extrabold font-display text-white">
                Atlantic Ridge Fissure
              </h2>
              <p className="text-xs text-slate-300 pt-0.5">
                Stage 1: Continents • Reconnect 5 tectonic fragments
              </p>
            </div>

            {/* Earth Restoration Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Earth Globe Integrity</span>
                <span className="text-cyan-300 font-bold">70 / 100%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 border border-white/10 p-0.5">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full shadow-[0_0_10px_#00f2fe]" style={{ width: '70%' }} />
              </div>
            </div>

            {/* Big Launch Button */}
            <SciFiButton
              onClick={() => {
                sound.playPowerUp();
                onNavigate('gameplay');
              }}
              variant="cyan"
              size="lg"
              fullWidth
              icon={<Play className="w-5 h-5 fill-white" />}
            >
              CONTINUE PUZZLE (LEVEL 07)
            </SciFiButton>
          </div>
        </div>

        {/* Game Mode Cards Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Level Map Grid */}
          <button
            onClick={() => {
              sound.playTap();
              onNavigate('level-select');
            }}
            className="glass-card p-3.5 rounded-2xl text-left border border-white/10 hover:border-cyan-500/40 transition-all group"
          >
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 mb-2 group-hover:scale-110 transition-transform">
              <Map className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white font-display">Level Map</h3>
            <p className="text-[10px] text-slate-400">Levels 1 - 10 Phase 1</p>
          </button>

          {/* Planet Expansions */}
          <button
            onClick={() => {
              sound.playTap();
              onNavigate('planet-select');
            }}
            className="glass-card p-3.5 rounded-2xl text-left border border-white/10 hover:border-cyan-500/40 transition-all group"
          >
            <div className="w-8 h-8 rounded-xl bg-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 mb-2 group-hover:scale-110 transition-transform">
              <Globe className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white font-display">Planets</h3>
            <p className="text-[10px] text-slate-400">Earth, Mars, Moon</p>
          </button>

          {/* Achievements */}
          <button
            onClick={() => {
              sound.playTap();
              onNavigate('achievements');
            }}
            className="glass-card p-3.5 rounded-2xl text-left border border-white/10 hover:border-amber-500/40 transition-all group"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 mb-2 group-hover:scale-110 transition-transform">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white font-display">Achievements</h3>
            <p className="text-[10px] text-slate-400">Claim 5 Badges</p>
          </button>

          {/* Roadmap */}
          <button
            onClick={() => {
              sound.playTap();
              onNavigate('roadmap');
            }}
            className="glass-card p-3.5 rounded-2xl text-left border border-white/10 hover:border-emerald-500/40 transition-all group"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white font-display">Roadmap</h3>
            <p className="text-[10px] text-slate-400">Phase 1 & 2 MVP Scope</p>
          </button>
        </div>
      </div>

      {/* Bottom Nav Bar */}
      <BottomNav activeScreen="home" onNavigate={onNavigate} />
    </div>
  );
};
