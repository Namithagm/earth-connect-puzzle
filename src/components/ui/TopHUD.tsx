import React from 'react';
import { Zap, Coins, Gem, User, Settings } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { sound } from '../../utils/audio';

interface TopHUDProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
  title?: string;
  showResources?: boolean;
}

export const TopHUD: React.FC<TopHUDProps> = ({
  player,
  onNavigate,
  title,
  showResources = true,
}) => {
  return (
    <div className="w-full px-4 py-2 bg-slate-900/60 backdrop-blur-xl border-b border-white/10 flex items-center justify-between gap-2 z-30">
      {/* Left: Player Profile Thumbnail or Title */}
      {title ? (
        <h2 className="text-sm font-bold font-display text-white tracking-wide truncate">
          {title}
        </h2>
      ) : (
        <button
          onClick={() => {
            sound.playTap();
            onNavigate('profile');
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-cyan-400/50 shadow-md shadow-cyan-500/30">
            <img
              src={player.avatarUrl}
              alt={player.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
            />
          </div>
          <div className="text-left leading-tight hidden sm:block">
            <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
              {player.name}
            </div>
            <div className="text-[9px] font-mono text-cyan-400">
              Lv.{player.level} Architect
            </div>
          </div>
        </button>
      )}

      {/* Right: Currency Resources */}
      {showResources && (
        <div className="flex items-center gap-2">
          {/* Energy */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-950/60 border border-amber-500/30 text-amber-300 text-[11px] font-mono font-semibold">
            <Zap className="w-3 h-3 text-amber-400 fill-amber-400 animate-pulse" />
            <span>
              {player.energy}/{player.maxEnergy}
            </span>
          </div>

          {/* Coins */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-950/60 border border-yellow-500/30 text-yellow-300 text-[11px] font-mono font-semibold">
            <Coins className="w-3 h-3 text-yellow-400" />
            <span>{player.coins.toLocaleString()}</span>
          </div>

          {/* Gems */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-950/60 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono font-semibold">
            <Gem className="w-3 h-3 text-cyan-400" />
            <span>{player.gems}</span>
          </div>

          {/* Settings Trigger */}
          <button
            onClick={() => {
              sound.playTap();
              onNavigate('settings');
            }}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
