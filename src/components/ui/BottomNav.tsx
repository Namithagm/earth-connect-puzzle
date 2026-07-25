import React from 'react';
import { Home, Globe, Map, Trophy, User } from 'lucide-react';
import { ScreenType } from '../../types';
import { sound } from '../../utils/audio';

interface BottomNavProps {
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const tabs = [
    { id: 'home' as ScreenType, label: 'Home', icon: Home },
    { id: 'planet-select' as ScreenType, label: 'Planets', icon: Globe },
    { id: 'level-select' as ScreenType, label: 'Levels', icon: Map },
    { id: 'leaderboard' as ScreenType, label: 'Ranks', icon: Trophy },
    { id: 'profile' as ScreenType, label: 'Profile', icon: User },
  ];

  return (
    <nav className="w-full px-3 py-2 bg-slate-950/80 backdrop-blur-2xl border-t border-white/10 flex items-center justify-around z-30">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeScreen === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => {
              sound.playTap();
              onNavigate(tab.id);
            }}
            className={`relative flex flex-col items-center gap-1 px-3 py-1 rounded-2xl transition-all ${
              isActive
                ? 'text-cyan-300 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isActive && (
              <span className="absolute -top-1 w-6 h-1 rounded-full bg-cyan-400 shadow-[0_0_10px_#00f2fe]" />
            )}
            <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 text-cyan-400' : ''}`} />
            <span className="text-[10px] tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
