import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Sparkles, Coins, Gem, CheckCircle2 } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface DailyRewardsScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const DailyRewardsScreen: React.FC<DailyRewardsScreenProps> = ({
  player,
  onNavigate,
}) => {
  const [days, setDays] = useState([
    { day: 1, reward: '100 COINS', claimed: true },
    { day: 2, reward: '200 COINS', claimed: true },
    { day: 3, reward: '5 GEMS', claimed: true },
    { day: 4, reward: '300 COINS', claimed: true },
    { day: 5, reward: '500 COINS + 25 GEMS', claimed: false, current: true },
    { day: 6, reward: '800 COINS', claimed: false },
    { day: 7, reward: 'EPIC CHEST', claimed: false },
  ]);

  const handleClaim = (dayNum: number) => {
    sound.playPowerUp();
    setDays((prev) =>
      prev.map((d) => (d.day === dayNum ? { ...d, claimed: true, current: false } : d))
    );
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="DAILY REWARDS CHEST" />

      <div className="flex-1 w-full overflow-y-auto p-4 space-y-4 pb-20">
        <div className="text-center space-y-1">
          <h2 className="text-xl font-bold font-display text-white">7-DAY STREAK</h2>
          <p className="text-xs text-slate-300">
            Log in daily to unlock quantum restoration supply crates.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {days.map((d) => (
            <div
              key={d.day}
              className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-between gap-2 ${
                d.claimed
                  ? 'glass-card border-emerald-500/40 opacity-70'
                  : d.current
                  ? 'glass-card-glow border-amber-400/60 shadow-lg shadow-amber-500/20 animate-pulse'
                  : 'glass-card border-white/10'
              }`}
            >
              <div className="text-[10px] font-mono text-cyan-300">DAY {d.day}</div>

              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                <Gift className="w-5 h-5" />
              </div>

              <div className="text-[10px] font-bold text-white font-mono leading-tight">
                {d.reward}
              </div>

              {d.claimed ? (
                <span className="text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> CLAIMED
                </span>
              ) : d.current ? (
                <SciFiButton
                  onClick={() => handleClaim(d.day)}
                  variant="gold"
                  size="sm"
                >
                  CLAIM NOW
                </SciFiButton>
              ) : (
                <span className="text-[9px] font-mono text-slate-500">LOCKED</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <BottomNav activeScreen="daily-rewards" onNavigate={onNavigate} />
    </div>
  );
};
