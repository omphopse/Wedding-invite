import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { FallingPetals } from './components/FallingPetals';
import { Card1ShriGanesh } from './components/cards/Card1ShriGanesh';
import { Card2InteractiveScroll } from './components/cards/Card2InteractiveScroll';
import { Card3Blessings } from './components/cards/Card3Blessings';
import { Card4Families } from './components/cards/Card4Families';
import { Card5Celebrations } from './components/cards/Card5Celebrations';
import { CardCountdown } from './components/cards/CardCountdown';
import { Card8Venue } from './components/cards/Card8Venue';
import { CardFunZoneTeaser } from './components/cards/CardFunZoneTeaser';
import { WeddingFunZone } from './components/game/WeddingFunZone';

const FUN_ZONE_PATH = '/fun-zone';

function isFunZoneUrl(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === FUN_ZONE_PATH ||
    window.location.hash === '#fun-zone'
  );
}

const CardConnector: React.FC = () => (
  <div
    aria-hidden="true"
    className="flex flex-col items-center justify-center py-2 sm:py-3"
  >
    <span className="h-5 w-px bg-gradient-to-b from-transparent via-[#B68A35]/60 to-[#B68A35]/80" />
    <span className="my-1 h-2 w-2 rotate-45 border border-[#8A641E]/70 bg-[#D4B26A]/45" />
    <span className="h-5 w-px bg-gradient-to-t from-transparent via-[#B68A35]/60 to-[#B68A35]/80" />
  </div>
);

export function App() {
  const [petalsActive, setPetalsActive] = useState(false);
  const [showFunZone, setShowFunZone] = useState<boolean>(() => isFunZoneUrl());

  useEffect(() => {
    const handlePopState = () => {
      setShowFunZone(isFunZoneUrl());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!petalsActive) return;
    const timer = window.setTimeout(() => {
      setPetalsActive(false);
    }, 6800);
    return () => window.clearTimeout(timer);
  }, [petalsActive]);

  const handleOpenScroll = () => {
    setPetalsActive(true);
  };

  const navigateToFunZone = () => {
    if (window.location.pathname !== FUN_ZONE_PATH) {
      window.history.pushState({ view: 'fun-zone' }, '', FUN_ZONE_PATH);
    }
    setShowFunZone(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToInvitation = () => {
    if (window.location.pathname === FUN_ZONE_PATH || window.location.hash === '#fun-zone') {
      window.history.pushState({ view: 'invitation' }, '', '/');
    }
    setShowFunZone(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (showFunZone) {
    return (
      <MotionConfig reducedMotion="user">
        <WeddingFunZone onBackToInvitation={navigateToInvitation} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip px-3.5 pt-10 pb-16 sm:px-6 sm:pt-12 sm:pb-24">
        <ScrollProgressBar />
        <FallingPetals active={petalsActive} />

        {/* Quick Wedding Fun Zone Navigation Pill */}
        <div className="fixed top-4 right-4 z-50">
          <button
            type="button"
            onClick={navigateToFunZone}
            aria-label="Open Wedding Fun Zone game"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B68A35]/80 bg-[#53111E]/95 px-3.5 py-2 text-xs font-semibold tracking-[0.12em] text-[#FDF9F0] uppercase shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-[#3B0913] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68A35]"
          >
            <Gamepad2 className="h-3.5 w-3.5 text-[#FDE047]" />
            <span>Fun Zone</span>
          </button>
        </div>

        <main className="mx-auto flex w-full max-w-[540px] flex-col">
          <Card1ShriGanesh />
          <CardConnector />
          <Card2InteractiveScroll onOpenScroll={handleOpenScroll} />
          <CardConnector />
          <Card3Blessings />
          <CardConnector />
          <Card4Families />
          <CardConnector />
          <Card5Celebrations />
          <CardConnector />
          <CardCountdown />
          <CardConnector />
          <Card8Venue />
          <CardConnector />
          <CardFunZoneTeaser onOpenFunZone={navigateToFunZone} />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
