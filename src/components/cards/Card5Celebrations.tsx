import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import {
  CELEBRATION_EVENTS,
  WEDDING_DETAILS,
  type WeddingEvent,
} from '../../data/wedding';
import { getGoogleCalendarUrl } from '../../utils/calendar';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';
import {
  HaldiIllustration,
  ShubhVivahIllustration,
} from '../artwork/CelebrationMotifs';

export const Card5Celebrations: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedEvent, setExpandedEvent] = useState<WeddingEvent | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedEvent(null);
      }
    };
    if (expandedEvent) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [expandedEvent]);

  const handleScrollSync = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = el.scrollLeft / maxScroll;
    setActiveIndex(progress >= 0.5 ? 1 : 0);
  };

  const scrollToEvent = (index: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(CELEBRATION_EVENTS.length - 1, index));
    const targetLeft =
      clamped === 0 ? 0 : el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(clamped);
  };

  return (
    <>
      <InvitationCardShell
        id="card-celebrations"
        ariaLabel="The Celebrations"
        innerClassName="px-3 py-8 sm:px-6 sm:py-10"
      >
        <div className="px-2 text-center">
          <p className="font-devanagari text-sm font-medium tracking-wider text-[#8A641E]">
            ॥ मंगल सोहळा ॥
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-[#53111E] sm:text-3xl">
            The Celebrations
          </h2>
          <p className="mt-2 text-sm text-[#53111E]/75 sm:text-base">
            Swipe between ceremonies &middot; Tap a card for full details
          </p>
        </div>

        {/* Horizontal Swipeable Row */}
        <div className="relative mt-6">
          <div
            ref={scrollContainerRef}
            onScroll={handleScrollSync}
            role="region"
            aria-label="Wedding Celebration Events"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-2 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CELEBRATION_EVENTS.map((event) => {
              const isHaldi = event.theme === 'haldi';
              return (
                <motion.article
                  key={event.id}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                  className="w-[88%] shrink-0 snap-center sm:w-[84%]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedEvent(event)}
                    aria-label={`View full details for ${event.title} ceremony`}
                    className={`group relative flex h-full w-full cursor-pointer flex-col items-center rounded-2xl border p-5 text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68A35] sm:p-6 ${
                      isHaldi
                        ? 'haldi-paper border-[#D69B1E]/60 shadow-md hover:border-[#C96518]'
                        : 'paper-grain border-[#B68A35]/65 shadow-md hover:border-[#53111E]/60'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-2 rounded-xl border ${
                        isHaldi
                          ? 'border-[#C96518]/25'
                          : 'border-[#53111E]/20'
                      }`}
                    />

                    {/* Illustration */}
                    <div className="relative z-10 mt-1 flex justify-center">
                      {isHaldi ? (
                        <HaldiIllustration className="h-24 w-36" />
                      ) : (
                        <ShubhVivahIllustration className="h-24 w-36" />
                      )}
                    </div>

                    <p
                      className={`font-devanagari relative z-10 mt-2 text-xs font-medium tracking-wider ${
                        isHaldi ? 'text-[#9E4F0E]' : 'text-[#8A641E]'
                      }`}
                    >
                      {event.marathiTitle}
                    </p>

                    <h3 className="font-display relative z-10 mt-1 text-2xl font-semibold tracking-[0.14em] text-[#53111E]">
                      {event.title}
                    </h3>

                    <SectionDivider className="relative z-10 my-3" />

                    <div className="relative z-10 space-y-1">
                      <p className="font-display text-lg font-medium text-[#3B0913]">
                        {event.dateDisplay}
                      </p>
                      <p
                        className={`text-sm font-semibold tracking-[0.14em] uppercase ${
                          isHaldi ? 'text-[#B5550D]' : 'text-[#8A641E]'
                        }`}
                      >
                        {event.timeDisplay}
                      </p>
                    </div>

                    <span
                      className={`relative z-10 mt-5 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                        isHaldi
                          ? 'border-[#C96518]/45 bg-[#FFFDF7] text-[#9E4F0E] group-hover:bg-[#C96518] group-hover:text-white'
                          : 'border-[#B68A35]/60 bg-[#FDF9F0] text-[#53111E] group-hover:bg-[#53111E] group-hover:text-[#FDF9F0]'
                      }`}
                    >
                      Tap for Venue &amp; Details
                    </span>
                  </button>
                </motion.article>
              );
            })}
          </div>

          {/* Subtle Previous / Next Controls & Navigation Dots */}
          <div className="mt-3 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToEvent(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous event"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#B68A35]/50 bg-[#FDF9F0] text-[#53111E] transition-all hover:bg-[#F3EAD8] disabled:cursor-default disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Select ceremony">
              {CELEBRATION_EVENTS.map((ev, idx) => (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  aria-label={`Show ${ev.title}`}
                  onClick={() => scrollToEvent(idx)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? 'w-7 bg-[#53111E]'
                      : 'w-2.5 bg-[#B68A35]/45 hover:bg-[#B68A35]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToEvent(activeIndex + 1)}
              disabled={activeIndex === CELEBRATION_EVENTS.length - 1}
              aria-label="Next event"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#B68A35]/50 bg-[#FDF9F0] text-[#53111E] transition-all hover:bg-[#F3EAD8] disabled:cursor-default disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </InvitationCardShell>

      {/* Expanded Event Details Modal */}
      <AnimatePresence>
        {expandedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setExpandedEvent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#23060C]/65 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expanded-event-title"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.94, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 10 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-md overflow-hidden rounded-2xl border p-3 shadow-2xl ${
                expandedEvent.theme === 'haldi'
                  ? 'haldi-paper border-[#D69B1E]'
                  : 'paper-grain border-[#B68A35]'
              }`}
            >
              <div className="relative rounded-xl border border-[#53111E]/20 px-6 py-7 text-center">
                <button
                  type="button"
                  onClick={() => setExpandedEvent(null)}
                  aria-label="Close event details"
                  className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#B68A35]/40 bg-[#FDF9F0]/90 text-[#53111E] transition-colors hover:bg-[#53111E] hover:text-[#FDF9F0]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="flex justify-center">
                  {expandedEvent.theme === 'haldi' ? (
                    <HaldiIllustration className="h-24 w-36" />
                  ) : (
                    <ShubhVivahIllustration className="h-24 w-36" />
                  )}
                </div>

                <p className="font-devanagari mt-2 text-xs font-medium tracking-wider text-[#8A641E]">
                  {expandedEvent.marathiTitle}
                </p>

                <h3
                  id="expanded-event-title"
                  className="font-display mt-1 text-3xl font-semibold tracking-[0.12em] text-[#53111E]"
                >
                  {expandedEvent.title}
                </h3>

                <p className="mt-2 text-sm text-[#53111E]/80 italic">
                  {expandedEvent.subtitle}
                </p>

                <SectionDivider className="my-4" />

                <div className="space-y-3 text-sm text-[#3B0913] sm:text-base">
                  <div className="flex items-center justify-center gap-2 font-medium">
                    <Calendar className="h-4 w-4 text-[#8A641E]" />
                    <span>
                      {expandedEvent.dayDisplay}, {expandedEvent.dateDisplay}
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-2 font-medium">
                    <Clock className="h-4 w-4 text-[#8A641E]" />
                    <span>{expandedEvent.timeDisplay}</span>
                  </div>

                  <div className="pt-1">
                    <div className="flex items-center justify-center gap-1.5 font-semibold tracking-[0.12em] text-[#53111E] uppercase">
                      <MapPin className="h-4 w-4 text-[#C96518]" />
                      <span>{expandedEvent.venueName}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#53111E]/80">
                      {expandedEvent.venueAddress.join(' ')}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#53111E]/80">
                  {expandedEvent.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={getGoogleCalendarUrl(expandedEvent)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8A641E]/60 bg-[#FDF9F0] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#53111E] uppercase transition-colors hover:bg-[#F3EAD8]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Add to Calendar</span>
                  </a>
                  <a
                    href={WEDDING_DETAILS.venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#53111E] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#FDF9F0] uppercase transition-colors hover:bg-[#3B0913]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D4B26A]" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
