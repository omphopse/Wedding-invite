import React from 'react';
import { Gamepad2, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../../data/wedding';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';
import { AkshataIcon, BasketIcon, FlowerIcon } from '../game/GameMotifs';

interface CardFunZoneTeaserProps {
  onOpenFunZone: () => void;
}

export const CardFunZoneTeaser: React.FC<CardFunZoneTeaserProps> = ({
  onOpenFunZone,
}) => {
  return (
    <InvitationCardShell
      id="card-fun-zone"
      ariaLabel="Wedding Fun Zone Game"
      innerClassName="py-9 sm:py-11"
    >
      <div className="text-center">
        <p className="font-devanagari text-sm font-medium tracking-wider text-[#8A641E]">
          ॥ आनंद सोहळा · खेळ ॥
        </p>

        <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-[#53111E] sm:text-3xl">
          Wedding Fun Zone
        </h2>

        <p className="mt-2 text-sm text-[#53111E]/80 sm:text-base">
          Play <strong className="text-[#53111E]">Phool &amp; Akshata – Blessings from Above</strong> and shower {WEDDING_DETAILS.coupleShort} with blessings!
        </p>

        <SectionDivider className="my-5" />

        <div className="mx-auto flex max-w-xs items-center justify-center gap-4 rounded-2xl border border-[#B68A35]/45 bg-gradient-to-b from-[#FFFDF7] to-[#F8EEDB]/80 px-5 py-4 shadow-xs">
          <FlowerIcon className="h-9 w-9" />
          <BasketIcon className="h-12 w-20" />
          <AkshataIcon className="h-9 w-9" />
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onOpenFunZone}
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#B68A35] bg-gradient-to-r from-[#53111E] via-[#7A1C33] to-[#53111E] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#FDF9F0] uppercase shadow-md transition-all hover:scale-[1.02] hover:bg-[#3B0913] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68A35]"
          >
            <Gamepad2 className="h-4 w-4 text-[#FDE047]" />
            <span>Play Wedding Game</span>
            <Sparkles className="h-3.5 w-3.5 text-[#FDE047]" />
          </button>
        </div>
      </div>
    </InvitationCardShell>
  );
};
