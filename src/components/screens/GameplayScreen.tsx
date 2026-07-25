import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pause, RotateCw, Lightbulb, Undo2, Magnet, Clock, Sparkles, Check, Globe } from 'lucide-react';
import { LevelData, ModalType, PuzzlePiece } from '../../types';
import { Globe3D } from '../Globe3D';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface GameplayScreenProps {
  level: LevelData;
  onOpenModal: (modal: ModalType) => void;
  onVictory: (score: number, timeSpent: number) => void;
}

export const GameplayScreen: React.FC<GameplayScreenProps> = ({
  level,
  onOpenModal,
  onVictory,
}) => {
  const [pieces, setPieces] = useState<PuzzlePiece[]>(level.puzzlePieces);
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(level.timeLimitSeconds);
  const [score, setScore] = useState(2450);
  const [autoRotate, setAutoRotate] = useState(true);
  const [highlightSlot, setHighlightSlot] = useState<number | null>(null);
  const [hintActive, setHintActive] = useState(false);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onOpenModal('game-over');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onOpenModal]);

  const placedCount = pieces.filter((p) => p.placed).length;
  const restorationProgress = Math.round((placedCount / pieces.length) * 100);

  // Check victory condition
  useEffect(() => {
    if (placedCount === pieces.length && pieces.length > 0) {
      sound.playVictory();
      const finalScore = score + timeLeft * 10 + 500;
      setTimeout(() => {
        onVictory(finalScore, level.timeLimitSeconds - timeLeft);
      }, 600);
    }
  }, [placedCount, pieces.length, score, timeLeft, level.timeLimitSeconds, onVictory]);

  // Handle snapping piece into target slot
  const handleSnapPiece = (pieceId: string) => {
    sound.playSnap();
    setPieces((prev) =>
      prev.map((p) => (p.id === pieceId ? { ...p, placed: true } : p))
    );
    setSelectedPieceId(null);
    setHighlightSlot(null);
    setScore((prev) => prev + 450);
  };

  // Power-Up: Hint
  const handleUseHint = () => {
    sound.playPowerUp();
    const unplaced = pieces.find((p) => !p.placed);
    if (unplaced) {
      setSelectedPieceId(unplaced.id);
      setHighlightSlot(unplaced.slotIndex);
      setHintActive(true);
    }
  };

  // Power-Up: Magnet (Auto Snap)
  const handleUseMagnet = () => {
    const unplaced = pieces.find((p) => !p.placed);
    if (unplaced) {
      handleSnapPiece(unplaced.id);
    }
  };

  // Power-Up: Extender
  const handleUseTimeExtender = () => {
    sound.playPowerUp();
    setTimeLeft((prev) => prev + 30);
  };

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between overflow-hidden bg-slate-950 text-white">
      {/* Top HUD Controls Bar */}
      <div className="px-4 py-2 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between z-30">
        {/* Timer */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold shadow-md">
          <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>{formatTime(timeLeft)}</span>
        </div>

        {/* Level Title Badge */}
        <div className="text-center">
          <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-semibold">
            LEVEL {level.levelNumber.toString().padStart(2, '0')} • {level.stage}
          </div>
          <div className="text-xs font-bold font-display text-white truncate max-w-[140px]">
            {level.title}
          </div>
        </div>

        {/* Pause & Rotate */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              sound.playTap();
              setAutoRotate(!autoRotate);
            }}
            className={`p-1.5 rounded-full border transition-all ${
              autoRotate
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
            title="360 Rotation Toggle"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              sound.playTap();
              onOpenModal('pause');
            }}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-colors"
          >
            <Pause className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress & Score Bar */}
      <div className="px-4 pt-2 flex items-center justify-between text-xs font-mono z-20">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Restored:</span>
          <span className="text-emerald-400 font-bold">
            {placedCount} / {pieces.length} Tiles ({restorationProgress}%)
          </span>
        </div>
        <div className="flex items-center gap-1 text-yellow-400 font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{score.toLocaleString()} PTS</span>
        </div>
      </div>

      {/* Center 3D Earth Globe View */}
      <div className="relative flex-1 w-full flex items-center justify-center my-1 z-10">
        <Globe3D
          puzzlePieces={pieces}
          selectedPieceId={selectedPieceId}
          autoRotate={autoRotate}
          restorationPercentage={restorationProgress}
          highlightSlotIndex={highlightSlot}
        />
      </div>

      {/* Power-Ups Bar */}
      <div className="px-4 py-1.5 flex items-center justify-center gap-3 z-20">
        <button
          onClick={handleUseHint}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold transition-all active:scale-95 shadow-lg shadow-amber-500/10"
        >
          <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
          <span>HINT</span>
        </button>

        <button
          onClick={handleUseMagnet}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold transition-all active:scale-95 shadow-lg shadow-cyan-500/10"
        >
          <Magnet className="w-3.5 h-3.5 text-cyan-400" />
          <span>AUTO-SNAP</span>
        </button>

        <button
          onClick={handleUseTimeExtender}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold transition-all active:scale-95 shadow-lg shadow-emerald-500/10"
        >
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          <span>+30S</span>
        </button>
      </div>

      {/* Bottom Puzzle Tray */}
      <div className="w-full p-4 bg-slate-900/90 backdrop-blur-2xl border-t border-white/10 z-30">
        <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider mb-2 flex justify-between items-center">
          <span>TECTONIC PUZZLE FRAGMENTS</span>
          <span className="text-slate-400">TAP PIECE TO SNAP ONTO GLOBE</span>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {pieces.map((piece) => {
            const isSelected = selectedPieceId === piece.id;

            return (
              <motion.button
                key={piece.id}
                whileTap={{ scale: 0.95 }}
                disabled={piece.placed}
                onClick={() => {
                  if (!piece.placed) {
                    handleSnapPiece(piece.id);
                  }
                }}
                className={`relative flex-shrink-0 w-24 p-2.5 rounded-2xl border flex flex-col items-center justify-between gap-1.5 transition-all text-center ${
                  piece.placed
                    ? 'bg-emerald-950/40 border-emerald-500/40 opacity-50 cursor-default'
                    : isSelected
                    ? 'bg-cyan-500/30 border-cyan-400 shadow-lg shadow-cyan-500/30 animate-pulse'
                    : 'bg-slate-800/80 hover:bg-slate-700/80 border-white/15 cursor-pointer'
                }`}
              >
                {/* Status indicator */}
                {piece.placed ? (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 text-[10px] font-bold">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                ) : (
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                )}

                <div className="w-8 h-8 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-cyan-300">
                  <Globe className="w-4 h-4" />
                </div>

                <div className="text-[10px] font-bold text-white leading-tight truncate w-full font-sans">
                  {piece.name}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
