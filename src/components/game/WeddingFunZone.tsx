import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Crown,
  Heart,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react';
import { WEDDING_DETAILS } from '../../data/wedding';
import {
  loadAudioSettings,
  WeddingGameAudioEngine,
  type SfxName,
} from '../../game/audioEngine';
import {
  GAME_CONFIG,
  type AudioSettings,
  type GameResult,
  type GameScreen,
} from '../../game/types';
import { AudioControlBar } from './AudioControlBar';
import { GameCanvasStage, type ActiveGameOutcome } from './GameCanvasStage';
import {
  AkshataIcon,
  BasketIcon,
  ConfettiOverlay,
  DryLeafIcon,
  FestiveToranBanner,
  FlowerIcon,
} from './GameMotifs';

interface WeddingFunZoneProps {
  onBackToInvitation: () => void;
}

function readStoredHighScore(): { score: number; holder: string } {
  try {
    const rawScore = Number(
      localStorage.getItem(GAME_CONFIG.STORAGE_HIGH_SCORE_KEY) || '0'
    );
    const holder =
      localStorage.getItem(GAME_CONFIG.STORAGE_CHAMPION_KEY) || '';
    return {
      score: Number.isFinite(rawScore) && rawScore > 0 ? rawScore : 0,
      holder,
    };
  } catch {
    return { score: 0, holder: '' };
  }
}

function readStoredPlayerName(): string {
  try {
    return localStorage.getItem(GAME_CONFIG.STORAGE_PLAYER_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export const WeddingFunZone: React.FC<WeddingFunZoneProps> = ({
  onBackToInvitation,
}) => {
  const audioRef = useRef<WeddingGameAudioEngine | null>(null);

  const [screen, setScreen] = useState<GameScreen>('welcome');
  const [gameRunKey, setGameRunKey] = useState(1);
  const [playerName, setPlayerName] = useState<string>(() => readStoredPlayerName());
  const [nameError, setNameError] = useState('');
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() =>
    loadAudioSettings()
  );
  const [bestRecord, setBestRecord] = useState(() => readStoredHighScore());
  const [result, setResult] = useState<GameResult | null>(null);
  const [displayFinalScore, setDisplayFinalScore] = useState(0);

  // Create and dispose audio engine cleanly across StrictMode remounts
  useEffect(() => {
    const engine = new WeddingGameAudioEngine(loadAudioSettings());
    audioRef.current = engine;
    return () => {
      engine.dispose();
      if (audioRef.current === engine) {
        audioRef.current = null;
      }
    };
  }, []);

  // Smooth count-up animation for Final Score on Result Screen
  useEffect(() => {
    if (screen !== 'result' || !result) {
      setDisplayFinalScore(0);
      return;
    }
    let rafId = 0;
    const target = result.score;
    const startTs = performance.now();
    const duration = Math.min(950, 350 + target * 2);

    const step = (now: number) => {
      const t = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayFinalScore(Math.round(target * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [screen, result]);

  const playSfx = useCallback((name: SfxName) => {
    void audioRef.current?.playSfx(name);
  }, []);

  const handleToggleMute = useCallback(() => {
    const engine = audioRef.current;
    if (!engine) return;
    const current = engine.getSettings();
    const next = engine.updateSettings({ muted: !current.muted });
    setAudioSettings(next);
    if (!next.muted && next.musicEnabled && screen === 'playing') {
      void engine.startMusic();
    }
  }, [screen]);

  const handleToggleMusic = useCallback(() => {
    const engine = audioRef.current;
    if (!engine) return;
    const current = engine.getSettings();
    const next = engine.updateSettings({ musicEnabled: !current.musicEnabled });
    setAudioSettings(next);
    if (next.musicEnabled && !next.muted && screen === 'playing') {
      void engine.startMusic();
    }
  }, [screen]);

  const handleMusicVolume = useCallback((val: number) => {
    const next = audioRef.current?.updateSettings({ musicVolume: val });
    if (next) setAudioSettings(next);
  }, []);

  const handleSfxVolume = useCallback((val: number) => {
    const next = audioRef.current?.updateSettings({ sfxVolume: val });
    if (next) setAudioSettings(next);
  }, []);

  const launchGameplay = useCallback(
    async (cleanName: string) => {
      const engine = audioRef.current;
      try {
        localStorage.setItem(GAME_CONFIG.STORAGE_PLAYER_NAME_KEY, cleanName);
      } catch {
        // Ignore
      }

      setGameRunKey((k) => k + 1);
      setResult(null);
      setScreen('playing');

      if (engine) {
        await engine.unlockAndPreload();
        void engine.playSfx('start');
        if (engine.getSettings().musicEnabled && !engine.getSettings().muted) {
          void engine.startMusic();
        }
      }
    },
    []
  );

  const handleStartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = playerName.trim();
    if (!trimmed) {
      setNameError('Please enter your name to begin the blessing shower!');
      playSfx('ui');
      return;
    }
    setNameError('');
    setPlayerName(trimmed);
    void launchGameplay(trimmed);
  };

  const handleGameOver = useCallback(
    (outcome: ActiveGameOutcome) => {
      const engine = audioRef.current;
      engine?.stopMusic();

      const prevBest = readStoredHighScore();
      const isNewHighScore = outcome.score > 0 && outcome.score > prevBest.score;
      const finalHigh = isNewHighScore ? outcome.score : prevBest.score;
      const finalHolder = isNewHighScore
        ? playerName.trim() || 'Guest'
        : prevBest.holder;

      if (isNewHighScore) {
        try {
          localStorage.setItem(
            GAME_CONFIG.STORAGE_HIGH_SCORE_KEY,
            String(finalHigh)
          );
          localStorage.setItem(GAME_CONFIG.STORAGE_CHAMPION_KEY, finalHolder);
        } catch {
          // Ignore
        }
        setBestRecord({ score: finalHigh, holder: finalHolder });
        void engine?.playSfx('highscore');
      } else {
        void engine?.playSfx('gameover');
      }

      setResult({
        playerName: playerName.trim() || 'Guest',
        score: outcome.score,
        flowersCollected: outcome.flowersCollected,
        akshataCollected: outcome.akshataCollected,
        leavesHit: outcome.leavesHit,
        endReason: outcome.endReason,
        isNewHighScore,
        highScore: finalHigh,
        highScoreHolder: finalHolder,
      });
      setScreen('result');
    },
    [playerName]
  );

  const handlePlayAgain = () => {
    const clean = playerName.trim() || 'Guest';
    void launchGameplay(clean);
  };

  const handleBackNavigation = () => {
    playSfx('ui');
    audioRef.current?.stopMusic();
    onBackToInvitation();
  };

  return (
    <div className="font-arcade relative min-h-screen w-full overflow-x-clip bg-gradient-to-b from-[#FFF1D6] via-[#FFE4ED] to-[#F9E7FE] px-3 pt-4 pb-12 sm:px-5 sm:pt-6">
      {/* Subtle Decorative Rangoli Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden opacity-45"
      >
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FACC15]/25 blur-3xl" />
        <div className="absolute top-1/3 -left-20 h-72 w-72 rounded-full bg-[#EC4899]/18 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#9333EA]/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[560px]">
        {/* Persistent Top Bar */}
        <header className="mb-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleBackNavigation}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#B68A35]/70 bg-[#FFFDF8]/95 px-3.5 text-xs font-bold text-[#53111E] shadow-xs transition-all hover:bg-[#FFF3DB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C96518]" />
            <span>Back to Invitation</span>
          </button>

          <AudioControlBar
            settings={audioSettings}
            onToggleMute={handleToggleMute}
            onToggleMusic={handleToggleMusic}
            onChangeMusicVolume={handleMusicVolume}
            onChangeSfxVolume={handleSfxVolume}
            onButtonClickSfx={() => playSfx('ui')}
          />
        </header>

        {/* Main Festive Card Shell */}
        <AnimatePresence mode="wait">
          {screen === 'welcome' && (
            <motion.section
              key="welcome"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-[26px] border-2 border-[#D49A2A] bg-gradient-to-b from-[#FFFDF7] via-[#FFF6E4] to-[#FDEBF2] shadow-2xl"
            >
              {/* Festive Top Marigold Toran */}
              <div className="bg-gradient-to-r from-[#53111E] via-[#7A1832] to-[#53111E] pt-2 pb-1">
                <div className="text-center text-[11px] font-bold tracking-[0.2em] text-[#FDE047] uppercase">
                  Wedding Fun Zone &middot; {WEDDING_DETAILS.coupleShort}
                </div>
                <FestiveToranBanner className="mt-1 h-8 w-full" />
              </div>

              <div className="px-5 pt-4 pb-6 text-center sm:px-8 sm:pb-8">
                <p className="font-devanagari text-sm font-semibold text-[#C96518]">
                  ॥ शुभ आशीर्वाद खेळ ॥
                </p>

                <h1 className="mt-1 bg-gradient-to-r from-[#6D132B] via-[#C96518] to-[#9333EA] bg-clip-text text-3xl leading-tight font-extrabold text-transparent sm:text-4xl">
                  Phool &amp; Akshata
                </h1>
                <p className="text-base font-bold tracking-wide text-[#8A1C4A] sm:text-lg">
                  Blessings from Above
                </p>

                {/* Basket Preview */}
                <div className="my-4 flex items-center justify-center gap-3">
                  <FlowerIcon className="h-9 w-9 animate-bounce" />
                  <BasketIcon className="h-14 w-24 drop-shadow-md" />
                  <AkshataIcon className="h-9 w-9 animate-pulse" />
                </div>

                {/* Instructions Legend */}
                <div className="rounded-2xl border border-[#D49A2A]/50 bg-[#FFFDF8]/90 p-3.5 text-left shadow-inner sm:p-4">
                  <div className="mb-2.5 text-center text-xs font-extrabold tracking-wider text-[#6D132B] uppercase">
                    How to Play
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="flex flex-col items-center rounded-xl border border-orange-200 bg-orange-50/75 p-2">
                      <FlowerIcon className="h-9 w-9" />
                      <span className="mt-1 text-xs font-bold text-[#6D132B]">
                        Flowers
                      </span>
                      <span className="text-xs font-extrabold text-emerald-700">
                        +10 pts
                      </span>
                    </div>

                    <div className="flex flex-col items-center rounded-xl border border-amber-300 bg-amber-50/85 p-2">
                      <AkshataIcon className="h-9 w-9" />
                      <span className="mt-1 text-xs font-bold text-[#6D132B]">
                        Akshata
                      </span>
                      <span className="text-xs font-extrabold text-amber-700">
                        +25 pts
                      </span>
                    </div>

                    <div className="flex flex-col items-center rounded-xl border border-rose-200 bg-rose-50/75 p-2">
                      <DryLeafIcon className="h-9 w-9" />
                      <span className="mt-1 text-xs font-bold text-[#6D132B]">
                        Dry Leaf
                      </span>
                      <span className="text-xs font-extrabold text-rose-700">
                        -10 &middot; -1 Life
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1 text-xs font-semibold text-[#53111E]/85 sm:text-[13px]">
                    <li className="flex items-center justify-center gap-1.5">
                      <span>Catch blessings for</span>
                      <strong className="text-[#C96518]">60 seconds</strong>
                      <span>with</span>
                      <strong className="inline-flex items-center gap-0.5 text-rose-600">
                        3 <Heart className="inline h-3.5 w-3.5 fill-rose-500" />
                      </strong>
                      <span>lives!</span>
                    </li>
                    <li className="text-center text-[11px] text-[#7A1C33]/75">
                      Desktop: <strong>← / →</strong> or <strong>A / D</strong>{' '}
                      &middot; Mobile: <strong>Touch &amp; Drag</strong>
                    </li>
                  </ul>
                </div>

                {/* High Score Badge */}
                {bestRecord.score > 0 && (
                  <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#FACC15] bg-gradient-to-r from-[#FEF9C3] to-[#FDE68A] px-4 py-1 text-xs font-bold text-[#6D132B] shadow-xs">
                    <Trophy className="h-3.5 w-3.5 text-[#D97706]" />
                    <span>
                      Wedding Champion: {bestRecord.holder || 'Guest'} ({bestRecord.score} pts)
                    </span>
                  </div>
                )}

                {/* Player Name Form */}
                <form onSubmit={handleStartSubmit} className="mt-4 space-y-3">
                  <div className="text-left">
                    <label
                      htmlFor="funzone-player-name"
                      className="mb-1 block text-xs font-bold tracking-wide text-[#6D132B] uppercase"
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C96518]" />
                      <input
                        id="funzone-player-name"
                        type="text"
                        maxLength={28}
                        value={playerName}
                        onChange={(e) => {
                          setPlayerName(e.target.value);
                          if (nameError) setNameError('');
                        }}
                        placeholder="Enter your name (e.g. Aarav)"
                        className="w-full rounded-xl border-2 border-[#D49A2A]/70 bg-white py-2.5 pr-4 pl-10 text-base font-semibold text-[#53111E] placeholder-[#53111E]/40 shadow-inner transition-colors focus:border-[#C96518] focus:outline-none"
                      />
                    </div>
                    {nameError && (
                      <p className="mt-1 text-xs font-semibold text-rose-600">
                        {nameError}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-[#FDE047] bg-gradient-to-r from-[#C96518] via-[#DB2777] to-[#7E22CE] px-6 py-3.5 text-base font-extrabold tracking-wide text-white shadow-lg transition-transform hover:scale-[1.015] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <Play className="h-5 w-5 fill-white" />
                    <span>Start Game</span>
                  </button>
                </form>
              </div>
            </motion.section>
          )}

          {screen === 'playing' && (
            <motion.section
              key="playing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <GameCanvasStage
                key={gameRunKey}
                playerName={playerName.trim() || 'Guest'}
                onPlaySfx={playSfx}
                onGameOver={handleGameOver}
                onRestartRequested={handlePlayAgain}
              />
            </motion.section>
          )}

          {screen === 'result' && result && (
            <motion.section
              key="result"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-[26px] border-2 border-[#D49A2A] bg-gradient-to-b from-[#FFFDF7] via-[#FFF4DF] to-[#FCE7F3] shadow-2xl"
            >
              <ConfettiOverlay isChampion={result.isNewHighScore} />

              <div className="bg-gradient-to-r from-[#53111E] via-[#831843] to-[#53111E] pt-2 pb-1">
                <div className="text-center text-[11px] font-bold tracking-[0.2em] text-[#FDE047] uppercase">
                  {result.endReason === 'time'
                    ? 'Time Up · Blessings Collected!'
                    : 'Shower Complete!'}
                </div>
                <FestiveToranBanner className="mt-1 h-7 w-full" />
              </div>

              <div className="relative z-30 px-5 pt-5 pb-7 text-center sm:px-8">
                {/* Special New High Score Banner */}
                {result.isNewHighScore && (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[#FACC15] bg-gradient-to-r from-[#F59E0B] via-[#EC4899] to-[#9333EA] px-5 py-1.5 text-sm font-extrabold text-white shadow-md"
                  >
                    <Crown className="h-4 w-4 fill-[#FEF08A] text-[#FEF08A]" />
                    <span>Wedding Champion! New High Score!</span>
                    <Sparkles className="h-4 w-4 text-[#FEF08A]" />
                  </motion.div>
                )}

                <p className="font-devanagari text-sm font-semibold text-[#C96518]">
                  ॥ मंगलमय अभिनंदन ॥
                </p>

                <h2 className="mt-0.5 text-2xl font-extrabold text-[#53111E] sm:text-3xl">
                  Well Played, {result.playerName}!
                </h2>

                {/* Prominent Final Score Card */}
                <div className="mx-auto mt-4 max-w-xs rounded-2xl border-2 border-[#FACC15] bg-gradient-to-br from-[#53111E] via-[#7A1C33] to-[#6D132B] px-6 py-4 text-white shadow-lg">
                  <div className="text-xs font-bold tracking-[0.2em] text-[#FDE047] uppercase">
                    Final Score
                  </div>
                  <div className="mt-0.5 text-5xl font-extrabold text-[#FEF08A] tabular-nums">
                    {displayFinalScore}
                  </div>
                  {result.highScore > 0 && (
                    <div className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#FDE68A]/90">
                      <Award className="h-3.5 w-3.5 text-[#FACC15]" />
                      <span>
                        Best: {result.highScore} pts ({result.highScoreHolder || result.playerName})
                      </span>
                    </div>
                  )}
                </div>

                {/* Collected Flowers & Akshata Breakdown */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex flex-col items-center rounded-2xl border border-orange-200 bg-white/90 p-3.5 shadow-xs">
                    <FlowerIcon className="h-10 w-10" />
                    <div className="mt-1.5 text-2xl font-extrabold text-[#C96518] tabular-nums">
                      {result.flowersCollected}
                    </div>
                    <div className="text-xs font-bold text-[#53111E]">
                      Flowers Collected
                    </div>
                    <div className="text-[11px] font-semibold text-emerald-700">
                      +{result.flowersCollected * GAME_CONFIG.FLOWER_POINTS} pts
                    </div>
                  </div>

                  <div className="flex flex-col items-center rounded-2xl border border-amber-300 bg-white/90 p-3.5 shadow-xs">
                    <AkshataIcon className="h-10 w-10" />
                    <div className="mt-1.5 text-2xl font-extrabold text-[#B45309] tabular-nums">
                      {result.akshataCollected}
                    </div>
                    <div className="text-xs font-bold text-[#53111E]">
                      Akshata Collected
                    </div>
                    <div className="text-[11px] font-semibold text-amber-700">
                      +{result.akshataCollected * GAME_CONFIG.AKSHATA_POINTS} pts
                    </div>
                  </div>
                </div>

                {/* Festive Action Buttons */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={handlePlayAgain}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#FDE047] bg-gradient-to-r from-[#C96518] via-[#DB2777] to-[#7E22CE] px-5 py-3 text-sm font-extrabold tracking-wide text-white shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Play Again</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSfx('ui');
                      setScreen('welcome');
                    }}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#D49A2A] bg-white px-5 py-3 text-sm font-bold text-[#53111E] transition-colors hover:bg-[#FFF3DB]"
                  >
                    <span>Change Player</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleBackNavigation}
                  className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold tracking-wider text-[#6D132B] uppercase underline decoration-[#D49A2A] underline-offset-4 hover:text-[#C96518]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Return to Wedding Invitation</span>
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
