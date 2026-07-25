import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

interface StarRatingProps {
  stars: number; // 0..3
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  stars,
  maxStars = 3,
  size = 'md',
  animated = false,
}) => {
  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-8 h-8',
  };

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: maxStars }).map((_, index) => {
        const isFilled = index < stars;

        return (
          <motion.div
            key={index}
            initial={animated ? { scale: 0, rotate: -45 } : false}
            animate={animated ? { scale: 1, rotate: 0 } : false}
            transition={{ delay: index * 0.2 + 0.1, type: 'spring', stiffness: 300 }}
            className="relative"
          >
            <Star
              className={`${iconSizes[size]} transition-all ${
                isFilled
                  ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(255,210,0,0.8)]'
                  : 'text-slate-700 fill-slate-900 border-slate-700'
              }`}
            />
          </motion.div>
        );
      })}
    </div>
  );
};
