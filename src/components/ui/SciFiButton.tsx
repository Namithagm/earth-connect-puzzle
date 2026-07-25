import React from 'react';
import { motion } from 'motion/react';
import { sound } from '../../utils/audio';

interface SciFiButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'cyan' | 'gold' | 'emerald' | 'magenta' | 'glass' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export const SciFiButton: React.FC<SciFiButtonProps> = ({
  children,
  onClick,
  variant = 'cyan',
  size = 'md',
  fullWidth = false,
  disabled = false,
  icon,
  className = '',
}) => {
  const handleClick = () => {
    if (disabled) return;
    sound.playTap();
    onClick?.();
  };

  const variantStyles = {
    cyan: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/40 hover:brightness-110 active:scale-95',
    gold: 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold shadow-lg shadow-amber-500/25 border border-amber-300/50 hover:brightness-110 active:scale-95',
    emerald: 'bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/25 border border-emerald-300/50 hover:brightness-110 active:scale-95',
    magenta: 'bg-gradient-to-r from-fuchsia-500 to-rose-600 text-white shadow-lg shadow-fuchsia-500/25 border border-fuchsia-400/40 hover:brightness-110 active:scale-95',
    glass: 'bg-slate-900/60 backdrop-blur-md text-white border border-white/15 hover:bg-white/10 active:scale-95',
    outline: 'bg-transparent text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/10 active:scale-95',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs rounded-xl gap-1.5',
    md: 'px-4 py-2.5 text-xs font-semibold tracking-wide rounded-2xl gap-2',
    lg: 'px-6 py-3.5 text-sm font-bold tracking-wide rounded-2xl gap-2.5',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      onClick={handleClick}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center font-display transition-all duration-200 ${
        variantStyles[variant]
      } ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''} ${
        disabled ? 'opacity-40 cursor-not-allowed grayscale' : 'cursor-pointer'
      } ${className}`}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
};
