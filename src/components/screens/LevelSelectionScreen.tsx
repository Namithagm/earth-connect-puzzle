import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Lock, Star, Sparkles, MapPin } from 'lucide-react';
import { LevelData, PlayerProfile, ScreenType } from '../../types';
import { PHASE_1_LEVELS } from '../../utils/data';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { StarRating } from '../ui/StarRating';
import { sound } from '../../utils/audio';

interface LevelSelectionScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
  onSelectLevel: (levelId: number) => void;
}

export const LevelSelectionScreen: React.FC<LevelSelectionScreenProps> = ({
  player,
  onNavigate,
  onSelectLevel,
}) => {
  const [activeStage, setActiveStage] = useState<'Continents' | 'Nature' | 'Cities' | 'Future'>('Continents');

  const stages = [
    { id: 'Continents', label: '1-10 Continents', active: true },
    { id: 'Nature', label: '11-30 Nature', active: false },
    { id: 'Cities', label: '31-50 Cities', active: false },
    { id: 'Future', label: '51-100 Future', active: false },
  ];

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="PHASE 1 LEVEL SELECTION" />

      {/* Stage Selector Tabs */}
      <div className="px-4 pt-3 flex gap-1.5 overflow-x-auto no-scrollbar z-10">
        {stages.map((stage) => (
          <button
            key={stage.id}
            onClick={() => {
              sound.playTap();
              if (stage.id !== 'Continents') {
                onNavigate('coming-soon');
              } else {
                setActiveStage('Continents');
              }
            }}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold whitespace-nowrap transition-all ${
              activeStage === stage.id
                ? 'bg-cyan-500/25 border border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-500/20'
                : 'bg-slate-900/60 border border-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            {stage.label}
          </button>
        ))}
      </div>

      {/* Scrollable Levels List */}
      <div className="flex-1 w-full overflow-y-auto p-4 space-y-3 pb-20">
        <div className="flex items-center justify-between text-xs font-mono text-cyan-400 pb-1">
          <span>EARTH RECOVERY SECTOR 1.0</span>
          <span>10 MVP LEVELS</span>
        </div>

        {PHASE_1_LEVELS.map((level) => {
          const isCurrentActive = level.levelNumber === 7;

          return (
            <motion.div
              key={level.id}
              whileHover={{ scale: level.unlocked ? 1.01 : 1 }}
              onClick={() => {
                if (level.unlocked) {
                  sound.playPowerUp();
                  onSelectLevel(level.id);
                  onNavigate('gameplay');
                } else {
                  sound.playTap();
                }
              }}
              className={`relative glass-card p-4 rounded-2xl border transition-all cursor-pointer ${
                isCurrentActive
                  ? 'border-cyan-400 bg-cyan-950/40 shadow-xl shadow-cyan-500/20'
                  : level.unlocked
                  ? 'border-white/15 hover:border-cyan-400/40'
                  : 'border-white/5 opacity-60 grayscale'
              }`}
            >
              {/* Highlight Tag for Level 7 */}
              {isCurrentActive && (
                <div className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[9px] font-mono font-extrabold uppercase tracking-wider shadow-md">
                  Active Mission
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                {/* Level Badge Number */}
                <div
                  className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center font-display font-extrabold shadow-md ${
                    isCurrentActive
                      ? 'bg-gradient-to-tr from-cyan-400 to-blue-500 text-slate-950 ring-2 ring-cyan-300'
                      : level.unlocked
                      ? 'bg-slate-800 text-white border border-white/20'
                      : 'bg-slate-950 text-slate-600 border border-slate-800'
                  }`}
                >
                  <span className="text-[9px] font-mono uppercase text-slate-900/80">
                    LV
                  </span>
                  <span className="text-base leading-none">
                    {level.levelNumber.toString().padStart(2, '0')}
                  </span>
                </div>

                {/* Level Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white font-display truncate">
                      {level.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 pt-0.5">
                    <MapPin className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                    <span className="truncate">{level.region}</span>
                  </div>

                  {/* Target Audience Tag */}
                  <div className="pt-1.5 flex items-center gap-2">
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10">
                      {level.targetAudience}
                    </span>
                    {level.unlocked && level.highScore > 0 && (
                      <span className="text-[9px] font-mono text-yellow-400 font-bold">
                        Score: {level.highScore.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Action / Stars */}
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  {level.unlocked ? (
                    <>
                      <StarRating stars={level.starsEarned} size="sm" />
                      <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                        <Play className="w-4 h-4 fill-cyan-300 ml-0.5" />
                      </div>
                    </>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600">
                      <Lock className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <BottomNav activeScreen="level-select" onNavigate={onNavigate} />
    </div>
  );
};
