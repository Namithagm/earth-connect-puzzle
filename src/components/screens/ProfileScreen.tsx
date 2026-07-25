import React from 'react';
import { motion } from 'motion/react';
import { User, Shield, Star, Award, Zap, Globe, Sparkles } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface ProfileScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ player, onNavigate }) => {
  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="ARCHITECT PROFILE" />

      <div className="flex-1 w-full overflow-y-auto p-4 space-y-4 pb-20">
        {/* Avatar Card */}
        <div className="glass-card-glow p-5 rounded-3xl border border-cyan-400/40 text-center space-y-3">
          <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden ring-4 ring-cyan-400/60 shadow-xl">
            <img src={player.avatarUrl} alt={player.name} className="w-full h-full object-cover" />
          </div>

          <div>
            <h2 className="text-xl font-bold font-display text-white">{player.name}</h2>
            <p className="text-xs font-mono text-cyan-300 pt-0.5">{player.title}</p>
          </div>

          <div className="flex justify-center gap-2 pt-1">
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold">
              Level {player.level}
            </span>
            <span className="px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 text-[10px] font-mono font-bold">
              Global Rank #{player.globalRank}
            </span>
          </div>
        </div>

        {/* Level EXP Progress */}
        <div className="glass-card p-4 rounded-2xl space-y-2 border border-white/10">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">Architect EXP Progress</span>
            <span className="text-cyan-300 font-bold">
              {player.currentExp} / {player.nextLevelExp} EXP
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-900 border border-white/10 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full"
              style={{ width: `${(player.currentExp / player.nextLevelExp) * 100}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card p-3.5 rounded-2xl border border-white/10">
            <Globe className="w-5 h-5 text-cyan-400 mb-1" />
            <div className="text-base font-bold font-mono text-white">70% Restored</div>
            <div className="text-[10px] text-slate-400">Earth Globe Matrix</div>
          </div>

          <div className="glass-card p-3.5 rounded-2xl border border-white/10">
            <Star className="w-5 h-5 text-yellow-400 mb-1" />
            <div className="text-base font-bold font-mono text-white">18 / 30 Stars</div>
            <div className="text-[10px] text-slate-400">Phase 1 Total Stars</div>
          </div>
        </div>

        <SciFiButton
          onClick={() => {
            sound.playTap();
            onNavigate('settings');
          }}
          variant="glass"
          size="md"
          fullWidth
        >
          OPEN SETTINGS & AUDIO CONTROLS
        </SciFiButton>
      </div>

      <BottomNav activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
};
