import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, Gift, Sparkles, Star } from 'lucide-react';
import { AchievementItem, PlayerProfile, ScreenType } from '../../types';
import { ACHIEVEMENTS_LIST } from '../../utils/data';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface AchievementsScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({
  player,
  onNavigate,
}) => {
  const [achievements, setAchievements] = useState<AchievementItem[]>(ACHIEVEMENTS_LIST);

  const handleClaim = (id: string) => {
    sound.playPowerUp();
    setAchievements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, claimed: true } : a))
    );
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="ACHIEVEMENTS & BADGES" />

      <div className="flex-1 w-full overflow-y-auto p-4 space-y-3 pb-20">
        <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
          <span>RESTORATION MILESTONES</span>
          <span>{achievements.filter((a) => a.claimed).length} / {achievements.length} CLAIMED</span>
        </div>

        {achievements.map((item) => (
          <div
            key={item.id}
            className={`glass-card p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
              item.completed
                ? 'border-amber-500/40 bg-amber-950/20 shadow-lg'
                : 'border-white/10 opacity-80'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-xs font-bold text-white font-display truncate">
                {item.title}
              </h3>
              <p className="text-[10px] text-slate-300 leading-tight">
                {item.description}
              </p>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-slate-900 border border-white/5 mt-2">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"
                  style={{ width: `${(item.progress / item.maxProgress) * 100}%` }}
                />
              </div>
            </div>

            {/* Action */}
            {item.claimed ? (
              <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> CLAIMED
              </span>
            ) : item.completed ? (
              <SciFiButton
                onClick={() => handleClaim(item.id)}
                variant="gold"
                size="sm"
              >
                CLAIM +{item.rewardCoins}
              </SciFiButton>
            ) : (
              <span className="text-[10px] font-mono text-slate-500 font-bold">
                {item.progress}/{item.maxProgress}
              </span>
            )}
          </div>
        ))}
      </div>

      <BottomNav activeScreen="achievements" onNavigate={onNavigate} />
    </div>
  );
};
