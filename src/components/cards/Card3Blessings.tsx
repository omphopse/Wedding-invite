import React from 'react';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';
import { HangingBell, LotusIllustration } from '../artwork/SacredMotifs';

export const Card3Blessings: React.FC = () => {
  return (
    <InvitationCardShell
      id="card-blessings"
      ariaLabel="With the Blessings of Our Families"
      innerClassName="py-10 sm:py-12"
    >
      {/* Delicate Hanging Bells */}
      <div className="flex items-start justify-center gap-16 sm:gap-24">
        <HangingBell delay={0.1} chainHeight={24} />
        <HangingBell delay={0.25} chainHeight={32} />
        <HangingBell delay={0.15} chainHeight={24} />
      </div>

      <div className="mt-5 text-center">
        <p className="font-devanagari text-sm tracking-wider text-[#8A641E]">
          ॥ आशीर्वाद ॥
        </p>

        <h2 className="font-display mx-auto mt-3 max-w-xs text-2xl leading-snug font-medium text-[#53111E] sm:max-w-sm sm:text-3xl">
          With the blessings of our families
        </h2>

        <SectionDivider className="my-5" />

        <p className="mx-auto max-w-sm text-base leading-relaxed text-[#53111E]/80 italic sm:text-lg">
          Guided by cherished traditions, timeless values, and the warmth of
          every loved one gathered around us.
        </p>
      </div>

      {/* Lotus Illustration */}
      <div className="mt-6 flex justify-center">
        <LotusIllustration className="h-14 w-24 sm:h-16 sm:w-28" />
      </div>
    </InvitationCardShell>
  );
};
