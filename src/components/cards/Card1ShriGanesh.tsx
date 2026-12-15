import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DETAILS } from '../../data/wedding';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';
import {
  GaneshaIllustration,
  HangingBell,
  MangoToran,
} from '../artwork/SacredMotifs';

export const Card1ShriGanesh: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <InvitationCardShell
      id="card-ganesh"
      showPaithaniBorder
      ariaLabel="Shri Ganesh Opening Card"
      innerClassName="pt-6 pb-8 sm:pt-8 sm:pb-10"
    >
      {/* Decorative Mango Toran & Gently Animated Hanging Bells */}
      <div className="relative -mt-3 flex flex-col items-center">
        <div className="flex w-full items-start justify-between px-2 sm:px-6">
          <HangingBell delay={0.15} chainHeight={28} />
          <MangoToran className="mx-1 mt-1 w-full max-w-[230px] sm:max-w-[270px]" />
          <HangingBell delay={0.28} chainHeight={28} />
        </div>
      </div>

      {/* Lord Ganesha Illustration */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-2 flex justify-center"
      >
        <GaneshaIllustration className="h-44 w-44 sm:h-52 sm:w-52" />
      </motion.div>

      {/* Marathi Heading */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.35, ease: 'easeOut' }}
        className="mt-3 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.26em] text-[#8A641E] uppercase">
          Shubh Vivah Nimantran
        </p>
        <h1 className="font-devanagari mt-2 text-2xl font-semibold tracking-wide text-[#53111E] sm:text-[28px]">
          {WEDDING_DETAILS.shloka.heading}
        </h1>
      </motion.div>

      <SectionDivider className="my-4" />

      {/* Traditional Shloka with Gradual Fade-In */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, delay: 0.65, ease: 'easeOut' }}
        className="mx-auto max-w-sm text-center"
      >
        <p className="font-devanagari text-base leading-relaxed font-medium text-[#53111E]/95 sm:text-lg">
          {WEDDING_DETAILS.shloka.lines[0]}
          <br />
          {WEDDING_DETAILS.shloka.lines[1]}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#53111E]/75 italic sm:text-[15px]">
          &ldquo;{WEDDING_DETAILS.shloka.meaning}&rdquo;
        </p>
      </motion.div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#card-scroll"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.05 }}
        className="mt-7 inline-flex w-full flex-col items-center gap-1.5 text-center text-[11px] tracking-[0.22em] text-[#8A641E] uppercase transition-colors hover:text-[#53111E] focus:outline-none"
      >
        <span>Scroll to Open Invitation</span>
        <motion.span
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-sm text-[#B68A35]"
        >
          ↓
        </motion.span>
      </motion.a>
    </InvitationCardShell>
  );
};
