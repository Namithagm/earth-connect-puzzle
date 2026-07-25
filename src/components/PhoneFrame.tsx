import React, { useState } from 'react';
import { Smartphone, Maximize2, Minimize2, Volume2, VolumeX, Sparkles, Navigation } from 'lucide-react';
import { sound } from '../utils/audio';
import { ScreenType } from '../types';

interface PhoneFrameProps {
  children: React.ReactNode;
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  activeScreen,
  onNavigate,
}) => {
  const [useDeviceFrame, setUseDeviceFrame] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [quickNavOpen, setQuickNavOpen] = useState(false);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
    sound.playTap();
  };

  const screensList: { id: ScreenType; label: string }[] = [
    { id: 'splash', label: '1. Splash Screen' },
    { id: 'story', label: '2. Story Prologue' },
    { id: 'loading', label: '3. Scanning Loading' },
    { id: 'home', label: '4. Home Dashboard' },
    { id: 'planet-select', label: '5. Planet Selection' },
    { id: 'level-select', label: '6. Level Selection' },
    { id: 'gameplay', label: '7. Gameplay (Level 7)' },
    { id: 'achievements', label: '8. Achievements' },
    { id: 'leaderboard', label: '9. Leaderboard' },
    { id: 'daily-rewards', label: '10. Daily Rewards' },
    { id: 'profile', label: '11. Player Profile' },
    { id: 'roadmap', label: '12. Phase 2 Roadmap' },
    { id: 'coming-soon', label: '13. Coming Soon' },
    { id: 'settings', label: '14. Settings' },
    { id: 'about', label: '15. About & Credits' },
  ];

  return (
    <div className="min-h-screen bg-[#03050e] text-white flex flex-col items-center justify-center p-2 sm:p-4 font-sans select-none overflow-x-hidden">
      {/* Top Prototype Controls Banner */}
      <header className="w-full max-w-5xl mb-3 flex flex-wrap items-center justify-between gap-3 px-4 py-2 bg-slate-900/80 backdrop-blur-xl border border-cyan-500/20 rounded-2xl shadow-xl z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-sm font-bold font-display tracking-wide text-white flex items-center gap-2">
              Earth Connect Puzzle
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                Phase 1 MVP Prototype
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">
              Target Device: iPhone 16 Pro (390 × 844) • Interactive Space UI
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick Jump Navigation Menu */}
          <div className="relative">
            <button
              onClick={() => setQuickNavOpen(!quickNavOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-all"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Screens ({screensList.findIndex((s) => s.id === activeScreen) + 1}/15)</span>
            </button>

            {quickNavOpen && (
              <div className="absolute right-0 top-10 w-56 max-h-80 overflow-y-auto glass-card-glow rounded-2xl p-2 z-50 shadow-2xl border border-cyan-500/30">
                <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider px-2 py-1 mb-1 border-b border-white/10">
                  Jump to Screen
                </div>
                {screensList.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      sound.playTap();
                      onNavigate(s.id);
                      setQuickNavOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-all flex items-center justify-between ${
                      activeScreen === s.id
                        ? 'bg-cyan-500/30 text-cyan-200 font-semibold border border-cyan-400/40'
                        : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{s.label}</span>
                    {activeScreen === s.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-xl border transition-all ${
              soundEnabled
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
            title="Toggle Audio Feedback"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Device Frame / Fullscreen Toggle */}
          <button
            onClick={() => {
              sound.playTap();
              setUseDeviceFrame(!useDeviceFrame);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition-all"
            title="Toggle Device Frame"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{useDeviceFrame ? 'iPhone 16 Frame' : 'Expanded View'}</span>
            {useDeviceFrame ? (
              <Minimize2 className="w-3 h-3 text-slate-400 ml-1" />
            ) : (
              <Maximize2 className="w-3 h-3 text-slate-400 ml-1" />
            )}
          </button>
        </div>
      </header>

      {/* Main Container Area */}
      <div className="relative w-full flex items-center justify-center py-2">
        {useDeviceFrame ? (
          // iPhone 16 Pro Container (390 x 844 aspect ratio container)
          <div className="relative w-[390px] h-[844px] bg-[#050714] rounded-[52px] p-3 shadow-[0_0_80px_rgba(0,242,254,0.15)] border-[8px] border-slate-800 ring-1 ring-slate-700/50 flex flex-col overflow-hidden transition-all duration-300">
            {/* Dynamic Island Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-50 flex items-center justify-between px-2.5 shadow-md border border-white/5 pointer-events-none">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-white/10" />
              <div className="w-2 h-2 rounded-full bg-blue-900/80 ring-1 ring-blue-400/40 animate-pulse" />
            </div>

            {/* iOS Top Status Bar */}
            <div className="w-full pt-1.5 pb-1 px-6 flex items-center justify-between text-[11px] font-semibold text-slate-300 z-40 pointer-events-none">
              <span>9:41</span>
              <div className="flex items-center gap-1.5 text-slate-400">
                <span className="font-mono text-[10px]">5G</span>
                <div className="w-4 h-2.5 border border-slate-400 rounded-sm p-0.5 flex items-center">
                  <div className="w-full h-full bg-slate-200 rounded-xs" />
                </div>
              </div>
            </div>

            {/* Screen Content Container */}
            <div className="relative flex-1 w-full h-full rounded-[40px] overflow-hidden flex flex-col bg-gradient-to-b from-[#080B1A] via-[#0b1026] to-[#050714] text-white">
              {children}
            </div>

            {/* iOS Bottom Home Bar Indicator */}
            <div className="w-full h-4 flex items-center justify-center pt-1 z-50 pointer-events-none">
              <div className="w-32 h-1 bg-white/40 rounded-full" />
            </div>
          </div>
        ) : (
          // Responsive Expanded View
          <div className="relative w-full max-w-md h-[844px] rounded-3xl overflow-hidden glass-card border border-cyan-500/30 flex flex-col shadow-2xl">
            <div className="relative flex-1 w-full h-full overflow-hidden flex flex-col bg-gradient-to-b from-[#080B1A] via-[#0b1026] to-[#050714] text-white">
              {children}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
