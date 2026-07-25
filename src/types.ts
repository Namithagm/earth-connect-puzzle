export type ScreenType =
  | 'splash'
  | 'story'
  | 'loading'
  | 'home'
  | 'planet-select'
  | 'level-select'
  | 'gameplay'
  | 'achievements'
  | 'leaderboard'
  | 'daily-rewards'
  | 'profile'
  | 'roadmap'
  | 'coming-soon'
  | 'settings'
  | 'about'
  | 'notifications';

export type ModalType =
  | 'pause'
  | 'victory'
  | 'game-over'
  | 'help'
  | 'exit'
  | 'rewards-claim'
  | 'chest-opening'
  | null;

export type GameJourneyStage =
  | 'Continents'
  | 'Nature'
  | 'Cities & Infrastructure'
  | 'Future Earth';

export interface PuzzlePiece {
  id: string;
  name: string;
  category: string;
  shapeType: 'continent' | 'hex' | 'poly' | 'core';
  slotIndex: number; // Correct slot on the globe
  icon: string; // lucide icon identifier
  placed: boolean;
  color: string;
}

export interface LevelData {
  id: number;
  levelNumber: number;
  title: string;
  region: string;
  stage: GameJourneyStage;
  piecesRequired: number;
  timeLimitSeconds: number;
  unlocked: boolean;
  starsEarned: number; // 0..3
  highScore: number;
  description: string;
  targetAudience: string;
  puzzlePieces: PuzzlePiece[];
}

export interface PlanetData {
  id: string;
  name: string;
  subtitle: string;
  status: 'active' | 'locked' | 'coming_soon';
  restorationPercentage: number;
  levelsCount: number;
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
  description: string;
  unlockRequirement: string;
}

export interface PlayerProfile {
  name: string;
  title: string;
  avatarUrl: string;
  level: number;
  currentExp: number;
  nextLevelExp: number;
  energy: number;
  maxEnergy: number;
  coins: number;
  gems: number;
  totalStars: number;
  rankTitle: string;
  globalRank: number;
  restorationProgress: number; // e.g. 70%
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  progress: number;
  maxProgress: number;
  rewardCoins: number;
  rewardGems: number;
  completed: boolean;
  claimed: boolean;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  title: string;
  avatar: string;
  score: number;
  stars: number;
  badge: string;
  isUser?: boolean;
}

export interface QuestItem {
  id: string;
  title: string;
  rewardCoins: number;
  rewardGems: number;
  current: number;
  target: number;
  claimed: boolean;
}
