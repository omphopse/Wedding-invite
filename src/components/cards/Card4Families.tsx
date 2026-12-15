import React from 'react';
import { WEDDING_DETAILS } from '../../data/wedding';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';
import { LotusIllustration, SamaiIllustration } from '../artwork/SacredMotifs';

export const Card4Families: React.FC = () => {
  return (
    <InvitationCardShell
      id="card-families"
      showPaithaniBorder
      ariaLabel="The Families Invitation"
      innerClassName="py-9 sm:py-12"
    >
      <div className="text-center">
        <p className="text-xs font-semibold tracking-[0.26em] text-[#8A641E] uppercase">
          Together with their families
        </p>

        {/* Symmetrical Family Crest Layout */}
        <div className="my-7 flex items-center justify-between gap-2 sm:px-4">
          <SamaiIllustration className="hidden h-24 w-12 shrink-0 sm:block" />

          <div className="flex-1 space-y-2.5">
            <h2 className="font-display text-2xl font-semibold tracking-[0.14em] text-[#53111E] sm:text-3xl">
              {WEDDING_DETAILS.families.groomFamily}
            </h2>
            <p className="font-display text-xl text-[#B68A35] italic sm:text-2xl">
              &amp;
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-[0.14em] text-[#53111E] sm:text-3xl">
              {WEDDING_DETAILS.families.brideFamily}
            </h2>
          </div>

          <SamaiIllustration className="hidden h-24 w-12 shrink-0 sm:block" />
        </div>

        <SectionDivider className="my-5" />

        <p className="mx-auto max-w-md text-base leading-relaxed text-[#3B0913]/90 sm:text-lg">
          Request the pleasure of your gracious presence at the wedding
          celebration of{' '}
          <span className="font-semibold text-[#53111E]">Gaurav</span> and{' '}
          <span className="font-semibold text-[#53111E]">Sadhan</span>.
        </p>

        <div className="mt-6 flex justify-center">
          <LotusIllustration className="h-12 w-20 opacity-90" />
        </div>
      </div>
    </InvitationCardShell>
  );
};
