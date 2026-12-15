import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { CELEBRATION_EVENTS, WEDDING_DETAILS } from '../../data/wedding';
import { InvitationCardShell, SectionDivider } from '../artwork/OrnamentalBorders';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

const VIVAH_EVENT =
  CELEBRATION_EVENTS.find((event) => event.id === 'vivah') ??
  CELEBRATION_EVENTS[1];
const TARGET_TIMESTAMP_MS = Date.parse(VIVAH_EVENT.calendarStartISO);

function getTimeRemaining(nowMs: number): TimeRemaining {
  const diffMs = Math.max(0, TARGET_TIMESTAMP_MS - nowMs);

  if (diffMs === 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

function formatUnit(value: number): string {
  return String(value).padStart(2, '0');
}

export const CardCountdown: React.FC = () => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    getTimeRemaining(Date.now())
  );

  useEffect(() => {
    const update = () => {
      setRemaining(getTimeRemaining(Date.now()));
    };
    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const units = [
    { label: 'Days', value: formatUnit(remaining.days) },
    { label: 'Hours', value: formatUnit(remaining.hours) },
    { label: 'Minutes', value: formatUnit(remaining.minutes) },
    { label: 'Seconds', value: formatUnit(remaining.seconds) },
  ];

  return (
    <InvitationCardShell
      id="card-countdown"
      ariaLabel="Countdown to the Wedding Ceremony"
      innerClassName="py-9 sm:py-11"
    >
      <div className="text-center">
        <p className="font-devanagari text-sm font-medium tracking-wider text-[#8A641E]">
          ॥ शुभ मुहूर्त प्रतीक्षा ॥
        </p>

        <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-[#53111E] sm:text-3xl">
          Counting Down to Shubh Vivah
        </h2>

        <div className="mt-2.5 inline-flex items-center justify-center gap-1.5 text-sm font-medium tracking-[0.12em] text-[#8A641E] uppercase">
          <Clock className="h-3.5 w-3.5 text-[#B68A35]" aria-hidden="true" />
          <span>
            {WEDDING_DETAILS.weddingDateDisplay} &middot;{' '}
            {WEDDING_DETAILS.weddingTimeDisplay}
          </span>
        </div>

        <SectionDivider className="my-5" />

        {remaining.isComplete ? (
          <div className="mx-auto max-w-sm rounded-2xl border border-[#B68A35]/55 bg-[#F8EEDB]/70 px-6 py-6">
            <p className="font-devanagari text-lg font-semibold text-[#53111E]">
              ॥ शुभ मंगल सावधान ॥
            </p>
            <p className="font-display mt-1.5 text-xl font-medium text-[#3B0913]">
              The auspicious moment has arrived!
            </p>
          </div>
        ) : (
          <div
            className="mx-auto grid max-w-md grid-cols-4 gap-2 sm:gap-3.5"
            aria-label={`${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds until Shubh Vivah`}
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative flex flex-col items-center justify-center rounded-xl border border-[#B68A35]/60 bg-gradient-to-b from-[#FFFDF7] to-[#F6EBD2]/85 px-2 py-3.5 shadow-xs sm:rounded-2xl sm:py-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-[#53111E]/12 sm:rounded-[13px]"
                />
                <span className="font-display relative z-10 text-2xl font-semibold tracking-wide text-[#53111E] tabular-nums sm:text-4xl">
                  {unit.value}
                </span>
                <span className="relative z-10 mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#8A641E] uppercase sm:text-[11px]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="mt-5 text-sm text-[#53111E]/75 italic sm:text-base">
          Until {WEDDING_DETAILS.coupleShort} begin their forever together
        </p>
      </div>
    </InvitationCardShell>
  );
};
