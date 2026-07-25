import React, { useState } from 'react';
import { Volume2, VolumeX, Smartphone, Info, Shield, HelpCircle, ArrowLeft } from 'lucide-react';
import { PlayerProfile, ScreenType } from '../../types';
import { TopHUD } from '../ui/TopHUD';
import { BottomNav } from '../ui/BottomNav';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface SettingsScreenProps {
  player: PlayerProfile;
  onNavigate: (screen: ScreenType) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ player, onNavigate }) => {
  const [sfx, setSfx] = useState(sound.enabled);
  const [haptics, setHaptics] = useState(true);
  const [graphics, setGraphics] = useState<'Ultra' | 'Balanced'>('Ultra');

  const toggleSfx = () => {
    const next = !sfx;
    setSfx(next);
    sound.enabled = next;
    sound.playTap();
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden">
      <TopHUD player={player} onNavigate={onNavigate} title="SYSTEM SETTINGS" />

      <div className="flex-1 w-full overflow-y-auto p-4 space-y-4 pb-20">
        <div className="glass-card p-4 rounded-2xl space-y-3 border border-white/10">
          <h3 className="text-xs font-mono text-cyan-400 font-bold uppercase">
            AUDIO & HAPTICS
          </h3>

          <div className="flex items-center justify-between py-1">
            <span className="text-xs text-white">Sound Effects (SFX)</span>
            <button
              onClick={toggleSfx}
              className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                sfx
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {sfx ? 'ENABLED' : 'MUTED'}
            </button>
          </div>

          <div className="flex items-center justify-between py-1 border-t border-white/5">
            <span className="text-xs text-white">Haptic Vibration</span>
            <button
              onClick={() => {
                sound.playTap();
                setHaptics(!haptics);
              }}
              className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                haptics
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {haptics ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl space-y-3 border border-white/10">
          <h3 className="text-xs font-mono text-cyan-400 font-bold uppercase">
            GRAPHICS & PERFORMANCE
          </h3>

          <div className="flex items-center justify-between py-1">
            <span className="text-xs text-white">3D Globe Renderer</span>
            <button
              onClick={() => {
                sound.playTap();
                setGraphics(graphics === 'Ultra' ? 'Balanced' : 'Ultra');
              }}
              className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400 text-xs font-mono font-bold"
            >
              {graphics} (60 FPS)
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <SciFiButton
            onClick={() => {
              sound.playTap();
              onNavigate('about');
            }}
            variant="glass"
            size="md"
            fullWidth
            icon={<Info className="w-4 h-4" />}
          >
            ABOUT & DEVELOPMENT CREDITS
          </SciFiButton>
        </div>
      </div>

      <BottomNav activeScreen="home" onNavigate={onNavigate} />
    </div>
  );
};
