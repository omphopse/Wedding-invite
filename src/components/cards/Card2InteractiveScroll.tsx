import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Calendar, ChevronDown, Download, ExternalLink } from 'lucide-react';
import { CELEBRATION_EVENTS, WEDDING_DETAILS } from '../../data/wedding';
import { downloadIcsFile, getGoogleCalendarUrl } from '../../utils/calendar';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';
import { MonogramCrest } from '../artwork/CelebrationMotifs';

interface Card2InteractiveScrollProps {
  onOpenScroll: () => void;
}

const ScrollRod: React.FC = () => (
  <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center">
    {/* Left Brass Finial */}
    <div className="h-5 w-4 rounded-l-full border border-[#8A641E] bg-gradient-to-b from-[#E5C67E] via-[#B68A35] to-[#7D5817] shadow-sm" />
    <div className="h-3.5 w-2 bg-[#53111E]" />
    {/* Wooden & Gold Embossed Rod */}
    <div className="h-4 flex-1 border-y border-[#7D5817] bg-gradient-to-b from-[#D4B26A] via-[#A97F30] to-[#714D12] shadow-md" />
    {/* Right Brass Finial */}
    <div className="h-3.5 w-2 bg-[#53111E]" />
    <div className="h-5 w-4 rounded-r-full border border-[#8A641E] bg-gradient-to-b from-[#E5C67E] via-[#B68A35] to-[#7D5817] shadow-sm" />
  </div>
);

export const Card2InteractiveScroll: React.FC<Card2InteractiveScrollProps> = ({
  onOpenScroll,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const calendarMenuRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        calendarMenuRef.current &&
        !calendarMenuRef.current.contains(e.target as Node)
      ) {
        setCalendarMenuOpen(false);
      }
    };
    if (calendarMenuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [calendarMenuOpen]);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpenScroll();
  };

  const vivahEvent = CELEBRATION_EVENTS[1];

  return (
    <InvitationCardShell
      id="card-scroll"
      ariaLabel="Interactive Wedding Scroll Invitation"
      innerClassName="px-4 py-8 sm:px-7 sm:py-10"
    >
      <div className="text-center">
        <p className="font-devanagari text-sm font-medium tracking-wider text-[#8A641E]">
          ॥ शुभ विवाह निमंत्रण ॥
        </p>
      </div>

      <div className="mt-5 flex flex-col items-center">
        {/* Top Scroll Rod */}
        <ScrollRod />

        {/* Closed State vs Unrolled Scroll Body */}
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-scroll"
              type="button"
              onClick={handleOpen}
              aria-expanded={false}
              aria-label="Tap to open your wedding invitation scroll"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              exit={{
                opacity: 0,
                scaleY: 0.75,
                transition: { duration: 0.28, ease: 'easeIn' },
              }}
              className="group relative flex w-full max-w-[396px] cursor-pointer flex-col items-center justify-center border-x border-[#B68A35]/60 bg-gradient-to-b from-[#F5E9CE] via-[#FBF5E6] to-[#EFE0BE] px-6 py-9 text-center shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68A35]"
            >
              {/* Silk Ribbon Band */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 border-y border-[#B68A35]/70 bg-gradient-to-r from-[#53111E] via-[#6D1B2B] to-[#53111E] opacity-90 shadow-sm"
              />

              {/* Custom G & S Monogram Crest */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { scale: [1, 1.03, 1] }
                }
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 rounded-full shadow-md transition-transform duration-300 group-hover:scale-105"
              >
                <MonogramCrest className="h-24 w-24 sm:h-28 sm:w-28" />
              </motion.div>

              <span className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full border border-[#B68A35]/70 bg-[#FDF9F0]/95 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-[#53111E] uppercase shadow-sm transition-colors group-hover:bg-[#53111E] group-hover:text-[#FDF9F0]">
                Tap to open your invitation
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="open-scroll"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, height: 110 }
              }
              animate={{ opacity: 1, height: 'auto' }}
              transition={{
                duration: 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full max-w-[396px] overflow-hidden border-x border-[#B68A35]/55 bg-gradient-to-b from-[#F8EED8] via-[#FEFAF1] to-[#F6EBD2] px-5 py-8 text-center shadow-inner sm:px-8 sm:py-10"
            >
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.35 }}
              >
                <div className="mx-auto mb-4 flex justify-center">
                  <MonogramCrest className="h-16 w-16" />
                </div>

                <p className="text-[11px] font-semibold tracking-[0.28em] text-[#8A641E] uppercase">
                  WEDDING INVITATION
                </p>

                <p className="mt-4 text-base leading-relaxed text-[#53111E]/85 sm:text-lg">
                  With immense joy, we invite you to celebrate the wedding of
                </p>

                {/* Couple Names */}
                <div className="my-6 space-y-1.5">
                  <h2 className="font-display text-3xl font-semibold tracking-wide text-[#53111E] sm:text-4xl">
                    {WEDDING_DETAILS.groom}
                  </h2>
                  <p className="text-sm font-medium tracking-[0.25em] text-[#8A641E] italic">
                    with
                  </p>
                  <h2 className="font-display text-3xl font-semibold tracking-wide text-[#53111E] sm:text-4xl">
                    {WEDDING_DETAILS.bride}
                  </h2>
                </div>

                <SectionDivider className="my-5" />

                {/* Date, Time & Venue */}
                <div className="space-y-1.5 text-[#3B0913]">
                  <p className="font-display text-xl font-semibold tracking-wide text-[#53111E] sm:text-2xl">
                    {WEDDING_DETAILS.weddingDateDisplay}
                  </p>
                  <p className="text-base font-medium tracking-[0.14em] text-[#8A641E]">
                    {WEDDING_DETAILS.weddingTimeDisplay}
                  </p>
                </div>

                <div className="mt-4 space-y-0.5">
                  <p className="text-sm font-semibold tracking-[0.22em] text-[#53111E] uppercase">
                    {WEDDING_DETAILS.venue.name}
                  </p>
                  <p className="text-sm tracking-[0.12em] text-[#53111E]/80">
                    {WEDDING_DETAILS.venue.shortLocation}
                  </p>
                </div>

                {/* Interactive Add to Calendar Button */}
                <div className="mt-6 flex flex-col items-center" ref={calendarMenuRef}>
                  <button
                    type="button"
                    onClick={() => setCalendarMenuOpen((prev) => !prev)}
                    aria-expanded={calendarMenuOpen}
                    aria-controls="wedding-calendar-options"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#8A641E]/75 bg-[#53111E] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FDF9F0] uppercase shadow-sm transition-all hover:bg-[#3B0913] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68A35]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#D4B26A]" />
                    <span>Save the Date · 19 Dec</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        calendarMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {calendarMenuOpen && (
                      <motion.div
                        id="wedding-calendar-options"
                        role="region"
                        aria-label="Add wedding to calendar options"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="w-full max-w-[260px] overflow-hidden"
                      >
                        <div className="mt-2.5 overflow-hidden rounded-xl border border-[#B68A35]/55 bg-[#FDF9F0] text-left shadow-sm">
                          <a
                            href={getGoogleCalendarUrl(vivahEvent)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setCalendarMenuOpen(false)}
                            className="flex items-center justify-between border-b border-[#B68A35]/25 px-4 py-2.5 text-sm text-[#3B0913] transition-colors hover:bg-[#F3EAD8]"
                          >
                            <span>Google Calendar</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#8A641E]" />
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              downloadIcsFile(vivahEvent);
                              setCalendarMenuOpen(false);
                            }}
                            className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-sm text-[#3B0913] transition-colors hover:bg-[#F3EAD8]"
                          >
                            <span>Download .ICS (Apple / Outlook)</span>
                            <Download className="h-3.5 w-3.5 text-[#8A641E]" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Scroll Rod */}
        <ScrollRod />
      </div>
    </InvitationCardShell>
  );
};
