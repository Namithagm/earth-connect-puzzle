import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenType, ModalType, LevelData, PlayerProfile } from './types';
import { INITIAL_PLAYER_PROFILE, PHASE_1_LEVELS } from './utils/data';
import { PhoneFrame } from './components/PhoneFrame';
import { CosmicBackground } from './components/CosmicBackground';

// Screens
import { SplashScreen } from './components/screens/SplashScreen';
import { StoryScreen } from './components/screens/StoryScreen';
import { LoadingScreen } from './components/screens/LoadingScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { PlanetSelectionScreen } from './components/screens/PlanetSelectionScreen';
import { LevelSelectionScreen } from './components/screens/LevelSelectionScreen';
import { GameplayScreen } from './components/screens/GameplayScreen';
import { AchievementsScreen } from './components/screens/AchievementsScreen';
import { LeaderboardScreen } from './components/screens/LeaderboardScreen';
import { DailyRewardsScreen } from './components/screens/DailyRewardsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { RoadmapScreen } from './components/screens/RoadmapScreen';
import { ComingSoonScreen } from './components/screens/ComingSoonScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { AboutScreen } from './components/screens/AboutScreen';

// Modals
import { PauseModal } from './components/modals/PauseModal';
import { VictoryModal } from './components/modals/VictoryModal';
import { GameOverModal } from './components/modals/GameOverModal';
import { HelpModal } from './components/modals/HelpModal';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('splash');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [player, setPlayer] = useState<PlayerProfile>(INITIAL_PLAYER_PROFILE);
  const [selectedLevelId, setSelectedLevelId] = useState<number>(7); // Level 7 Atlantic Ridge Fissure
  const [lastVictoryScore, setLastVictoryScore] = useState<number>(2800);
  const [lastTimeSpent, setLastTimeSpent] = useState<number>(45);

  const currentLevelData =
    PHASE_1_LEVELS.find((l) => l.id === selectedLevelId) || PHASE_1_LEVELS[6];

  const handleNavigate = (screen: ScreenType) => {
    setActiveModal(null);
    setActiveScreen(screen);
  };

  const handleVictory = (score: number, timeSpent: number) => {
    setLastVictoryScore(score);
    setLastTimeSpent(timeSpent);
    setPlayer((prev) => ({
      ...prev,
      coins: prev.coins + 250,
      gems: prev.gems + 10,
      totalStars: prev.totalStars + 3,
    }));
    setActiveModal('victory');
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#03050e]">
      {/* Background Cosmic Particle Nebula */}
      <CosmicBackground />

      {/* Main iPhone 16 Pro Container Frame */}
      <PhoneFrame activeScreen={activeScreen} onNavigate={handleNavigate}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full flex flex-col"
          >
            {activeScreen === 'splash' && (
              <SplashScreen onStart={() => handleNavigate('story')} />
            )}

            {activeScreen === 'story' && (
              <StoryScreen onComplete={() => handleNavigate('loading')} />
            )}

            {activeScreen === 'loading' && (
              <LoadingScreen onLoaded={() => handleNavigate('home')} />
            )}

            {activeScreen === 'home' && (
              <HomeScreen
                player={player}
                onNavigate={handleNavigate}
                onOpenModal={setActiveModal}
              />
            )}

            {activeScreen === 'planet-select' && (
              <PlanetSelectionScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'level-select' && (
              <LevelSelectionScreen
                player={player}
                onNavigate={handleNavigate}
                onSelectLevel={(id) => setSelectedLevelId(id)}
              />
            )}

            {activeScreen === 'gameplay' && (
              <GameplayScreen
                level={currentLevelData}
                onOpenModal={setActiveModal}
                onVictory={handleVictory}
              />
            )}

            {activeScreen === 'achievements' && (
              <AchievementsScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'leaderboard' && (
              <LeaderboardScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'daily-rewards' && (
              <DailyRewardsScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'profile' && (
              <ProfileScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'roadmap' && (
              <RoadmapScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'coming-soon' && (
              <ComingSoonScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'settings' && (
              <SettingsScreen player={player} onNavigate={handleNavigate} />
            )}

            {activeScreen === 'about' && (
              <AboutScreen player={player} onNavigate={handleNavigate} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Active Modals */}
        <AnimatePresence>
          {activeModal === 'pause' && (
            <PauseModal
              onResume={() => setActiveModal(null)}
              onRestart={() => {
                setActiveModal(null);
                handleNavigate('gameplay');
              }}
              onHelp={() => setActiveModal('help')}
              onHome={() => {
                setActiveModal(null);
                handleNavigate('home');
              }}
            />
          )}

          {activeModal === 'victory' && (
            <VictoryModal
              score={lastVictoryScore}
              timeSpent={lastTimeSpent}
              onNextLevel={() => {
                setActiveModal(null);
                setSelectedLevelId((prev) => Math.min(10, prev + 1));
                handleNavigate('gameplay');
              }}
              onReplay={() => {
                setActiveModal(null);
                handleNavigate('gameplay');
              }}
              onHome={() => {
                setActiveModal(null);
                handleNavigate('home');
              }}
            />
          )}

          {activeModal === 'game-over' && (
            <GameOverModal
              onRetry={() => {
                setActiveModal(null);
                handleNavigate('gameplay');
              }}
              onHome={() => {
                setActiveModal(null);
                handleNavigate('home');
              }}
            />
          )}

          {activeModal === 'help' && (
            <HelpModal onClose={() => setActiveModal(null)} />
          )}
        </AnimatePresence>
      </PhoneFrame>
    </div>
  );
}
