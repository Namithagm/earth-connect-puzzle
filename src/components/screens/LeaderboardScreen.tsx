import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Crown, Star, Flame, Sparkles } from 'lucide-react';
import { LeaderboardUser, PlayerProfile, ScreenType } from '../../types';
import { LEADERBOARD_USERS } from '../../utils/data';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';

interface LeaderboardScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({
  player,
  onNavigate,
}) => {
  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="GLOBAL ARCHITECT RANKS" />

      <div className="flex-1 w-full overflow-y-auto p-4 space-y-3 pb-20">
        <div className="glass-card-glow p-4 rounded-2xl flex items-center justify-between border border-cyan-400/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 font-bold font-mono">
              #42
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>{player.name} (Your Rank)</span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                  {player.rankTitle}
                </span>
              </div>
              <p className="text-[10px] text-slate-300">
                18,750 Total Restoration Score
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold text-yellow-400 font-mono">
              ★ {player.totalStars} Stars
            </div>
          </div>
        </div>

        <div className="text-xs font-mono text-cyan-400 pt-2">
          TOP PLANETARY ARCHITECTS
        </div>

        {LEADERBOARD_USERS.map((user) => (
          <div
            key={user.rank}
            className={`glass-card p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
              user.isUser
                ? 'border-cyan-400 bg-cyan-950/40 shadow-lg'
                : 'border-white/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs font-mono ${
                  user.rank === 1
                    ? 'bg-yellow-400 text-slate-950'
                    : user.rank === 2
                    ? 'bg-slate-300 text-slate-950'
                    : user.rank === 3
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {user.rank === 1 ? <Crown className="w-4 h-4 fill-slate-950" /> : `#${user.rank}`}
              </div>

              <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20">
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              </div>

              <div>
                <h4 className="text-xs font-bold text-white font-display">
                  {user.name}
                </h4>
                <span className="text-[9px] font-mono text-cyan-300">
                  {user.title}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs font-bold font-mono text-yellow-400">
                {user.score.toLocaleString()} PTS
              </div>
              <div className="text-[9px] font-mono text-slate-400">
                ★ {user.stars} Stars
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav activeScreen="leaderboard" onNavigate={onNavigate} />
    </div>
  );
};
