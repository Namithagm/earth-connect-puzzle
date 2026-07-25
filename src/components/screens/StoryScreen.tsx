import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, SkipForward, Globe, Shield, Sparkles } from 'lucide-react';
import { GAME_STORY_CHAPTERS } from '../../utils/data';
import { SciFiButton } from '../ui/SciFiButton';
import { sound } from '../../utils/audio';

interface StoryScreenProps {
  onComplete: () => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const currentChapter = GAME_STORY_CHAPTERS[index];

  const handleNext = () => {
    sound.playTap();
    if (index < GAME_STORY_CHAPTERS.length - 1) {
      setIndex(index + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-between p-6 overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between z-10 pt-2">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-bold text-cyan-300">
            {currentChapter.chapter}
          </span>
        </div>
        <button
          onClick={() => {
            sound.playTap();
            onComplete();
          }}
          className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
        >
          <span>Skip Prologue</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Chapter Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
          className="my-auto space-y-4 z-10"
        >
          {/* Image Banner */}
          <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl">
            <img
              src={currentChapter.image}
              alt={currentChapter.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080B1A] via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-cyan-300 font-mono">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>{currentChapter.subtitle}</span>
            </div>
          </div>

          {/* Title & Body */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-display text-white">
              {currentChapter.title}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {currentChapter.content}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer Navigation */}
      <div className="w-full pb-4 space-y-3 z-10">
        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2 mb-2">
          {GAME_STORY_CHAPTERS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-700'
              }`}
            />
          ))}
        </div>

        <SciFiButton
          onClick={handleNext}
          variant="cyan"
          size="lg"
          fullWidth
          icon={<ArrowRight className="w-4 h-4" />}
        >
          {index < GAME_STORY_CHAPTERS.length - 1 ? 'CONTINUE LOG' : 'INITIALIZE SCAN'}
        </SciFiButton>
      </div>
    </div>
  );
};
