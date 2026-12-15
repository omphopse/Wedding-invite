import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const CardCornerOrnament: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const rotateMap = {
    tl: 'rotate-0',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-10 w-10 sm:h-12 sm:w-12 ${rotateMap[position]} ${className}`}
    >
      <path
        d="M4 58V18C4 10.268 10.268 4 18 4H58"
        stroke="#B68A35"
        strokeWidth="1.25"
        strokeOpacity="0.8"
      />
      <path
        d="M10 48V20C10 14.477 14.477 10 20 10H48"
        stroke="#53111E"
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />
      <path
        d="M10 10C16 10 19 13 19 19C13 19 10 16 10 10Z"
        fill="#B68A35"
        fillOpacity="0.3"
        stroke="#8A641E"
        strokeWidth="0.9"
      />
      <circle cx="24" cy="10" r="1.5" fill="#B68A35" />
      <circle cx="10" cy="24" r="1.5" fill="#B68A35" />
      <circle cx="6" cy="6" r="2" fill="#53111E" fillOpacity="0.7" />
    </svg>
  );
};

export const PaithaniBorder: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const id = React.useId();
  const patternId = `paithani-${id}`;

  return (
    <svg
      viewBox="0 0 480 24"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-full sm:h-5 ${className}`}
    >
      <defs>
        <pattern
          id={patternId}
          width="48"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          {/* Traditional zari gold base threads */}
          <line x1="0" y1="2" x2="48" y2="2" stroke="#B68A35" strokeWidth="1.2" />
          <line x1="0" y1="22" x2="48" y2="22" stroke="#B68A35" strokeWidth="1.2" />
          <line
            x1="0"
            y1="4.5"
            x2="48"
            y2="4.5"
            stroke="#53111E"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
          <line
            x1="0"
            y1="19.5"
            x2="48"
            y2="19.5"
            stroke="#53111E"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
          {/* Paithani diamond & lotus-bud motif */}
          <path
            d="M24 6.5L31 12L24 17.5L17 12L24 6.5Z"
            fill="#B68A35"
            fillOpacity="0.22"
            stroke="#8A641E"
            strokeWidth="0.9"
          />
          <circle cx="24" cy="12" r="2.1" fill="#53111E" fillOpacity="0.75" />
          {/* Subtle leaf accent */}
          <path
            d="M7 12C9.5 9.5 12 9.5 13.5 12C12 14.5 9.5 14.5 7 12Z"
            fill="#2F5233"
            fillOpacity="0.48"
          />
          <path
            d="M34.5 12C36 9.5 38.5 9.5 41 12C38.5 14.5 36 14.5 34.5 12Z"
            fill="#2F5233"
            fillOpacity="0.48"
          />
          <circle cx="2" cy="12" r="1.2" fill="#C96518" fillOpacity="0.7" />
          <circle cx="46" cy="12" r="1.2" fill="#C96518" fillOpacity="0.7" />
        </pattern>
      </defs>
      <rect width="480" height="24" fill={`url(#${patternId})`} />
    </svg>
  );
};

export const SectionDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`flex items-center justify-center gap-3 py-1 ${className}`}
    aria-hidden="true"
  >
    <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#B68A35]/70 sm:w-20" />
    <svg viewBox="0 0 36 20" className="h-4 w-8" fill="none">
      <path
        d="M18 3C19.8 6.8 22.8 9.2 26 10C22.8 10.8 19.8 13.2 18 17C16.2 13.2 13.2 10.8 10 10C13.2 9.2 16.2 6.8 18 3Z"
        fill="#B68A35"
        fillOpacity="0.28"
        stroke="#8A641E"
        strokeWidth="1"
      />
      <circle cx="18" cy="10" r="1.8" fill="#53111E" />
      <circle cx="5" cy="10" r="1.1" fill="#B68A35" />
      <circle cx="31" cy="10" r="1.1" fill="#B68A35" />
    </svg>
    <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#B68A35]/70 sm:w-20" />
  </div>
);

interface InvitationCardShellProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  showPaithaniBorder?: boolean;
  variant?: 'ivory' | 'haldi';
  ariaLabel?: string;
}

export const InvitationCardShell: React.FC<InvitationCardShellProps> = ({
  id,
  children,
  className = '',
  innerClassName = '',
  showPaithaniBorder = false,
  variant = 'ivory',
  ariaLabel,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto w-full max-w-[540px] scroll-mt-10 ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-[20px] sm:rounded-[24px] ${
          variant === 'haldi' ? 'haldi-paper' : 'paper-grain'
        } invitation-card-shadow p-3 sm:p-4`}
      >
        {showPaithaniBorder && (
          <div className="mb-2 overflow-hidden rounded-t-xl opacity-90">
            <PaithaniBorder />
          </div>
        )}

        {/* Double-ruled inner invitation frame */}
        <div
          className={`relative rounded-[14px] border border-[#B68A35]/45 bg-transparent px-5 py-8 sm:px-9 sm:py-11 ${innerClassName}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] rounded-[10px] border border-[#53111E]/15"
          />

          <CardCornerOrnament
            position="tl"
            className="absolute top-1.5 left-1.5"
          />
          <CardCornerOrnament
            position="tr"
            className="absolute top-1.5 right-1.5"
          />
          <CardCornerOrnament
            position="bl"
            className="absolute bottom-1.5 left-1.5"
          />
          <CardCornerOrnament
            position="br"
            className="absolute right-1.5 bottom-1.5"
          />

          <div className="relative z-10">{children}</div>
        </div>

        {showPaithaniBorder && (
          <div className="mt-2 overflow-hidden rounded-b-xl opacity-90">
            <PaithaniBorder />
          </div>
        )}
      </div>
    </motion.section>
  );
};
