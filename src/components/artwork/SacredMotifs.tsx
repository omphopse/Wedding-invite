import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const GaneshaIllustration: React.FC<{ className?: string }> = ({
  className = 'w-44 h-44 sm:w-52 sm:h-52',
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    role="img"
    aria-label="Traditional illustration of Lord Ganesha seated on a lotus"
    className={className}
  >
    {/* Subtle sacred mandala halo */}
    <circle
      cx="120"
      cy="108"
      r="76"
      stroke="#B68A35"
      strokeWidth="0.9"
      strokeDasharray="3 4"
      strokeOpacity="0.65"
    />
    <circle
      cx="120"
      cy="108"
      r="64"
      fill="#B68A35"
      fillOpacity="0.06"
      stroke="#B68A35"
      strokeWidth="1.2"
      strokeOpacity="0.55"
    />
    {/* Mandala rays */}
    {Array.from({ length: 16 }).map((_, idx) => {
      const angle = (idx * 22.5 * Math.PI) / 180;
      const x1 = 120 + Math.cos(angle) * 64;
      const y1 = 108 + Math.sin(angle) * 64;
      const x2 = 120 + Math.cos(angle) * 72;
      const y2 = 108 + Math.sin(angle) * 72;
      return (
        <line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#B68A35"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />
      );
    })}

    {/* Ornate Mukut (Crown) */}
    <path
      d="M100 54L120 26L140 54H100Z"
      fill="#D4B26A"
      fillOpacity="0.35"
      stroke="#8A641E"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M107 54L120 34L133 54"
      stroke="#53111E"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M95 58C104 52 136 52 145 58L142 64C133 60 107 60 98 64L95 58Z"
      fill="#B68A35"
      fillOpacity="0.45"
      stroke="#8A641E"
      strokeWidth="1.3"
    />
    <circle cx="120" cy="24" r="2.6" fill="#53111E" />
    <circle cx="120" cy="46" r="2.2" fill="#C96518" />

    {/* Large graceful ears */}
    <path
      d="M94 69C77 65 67 77 70 92C73 106 86 109 94 102"
      fill="#FAF2E3"
      stroke="#53111E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M90 76C80 75 76 83 78 92C80 98 86 100 91 96"
      stroke="#B68A35"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <path
      d="M146 69C163 65 173 77 170 92C167 106 154 109 146 102"
      fill="#FAF2E3"
      stroke="#53111E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M150 76C160 75 164 83 162 92C160 98 154 100 149 96"
      stroke="#B68A35"
      strokeWidth="1"
      strokeLinecap="round"
    />

    {/* Head */}
    <path
      d="M94 74C94 60 146 60 146 74C146 92 138 106 120 108C102 106 94 92 94 74Z"
      fill="#FDF9F0"
      stroke="#53111E"
      strokeWidth="1.7"
    />

    {/* Sacred Tilak */}
    <path
      d="M115 67C117 70 123 70 125 67"
      stroke="#C96518"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M117 71C118.5 73 121.5 73 123 71"
      stroke="#53111E"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="120" cy="75.5" r="1.6" fill="#C96518" />

    {/* Serene Eyes */}
    <path
      d="M104 82C107 79.5 111 79.5 114 82"
      stroke="#53111E"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M126 82C129 79.5 133 79.5 136 82"
      stroke="#53111E"
      strokeWidth="1.4"
      strokeLinecap="round"
    />

    {/* Tusks (right unbroken, left gently shortened) */}
    <path
      d="M107 95C103 102 104 107 108 109"
      stroke="#8A641E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M133 95C136 99 135 103 133 104"
      stroke="#8A641E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Graceful left-curved trunk (Vakratunda) */}
    <path
      d="M115 89C115 104 114 116 105 121C99 124 94 120 96 115C97.5 111 102 112 103 115"
      stroke="#53111E"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M125 89C125 106 122 121 110 127C101 131 90 127 91 117"
      stroke="#53111E"
      strokeWidth="1.7"
      strokeLinecap="round"
      fill="none"
    />

    {/* Upper arms holding lotus & ankush motif */}
    <path
      d="M96 114C78 108 66 116 62 128"
      stroke="#53111E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M144 114C162 108 174 116 178 128"
      stroke="#53111E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Tiny lotus bud in left upper hand & modak accent in right */}
    <circle cx="61" cy="126" r="4.5" fill="#C96518" fillOpacity="0.25" stroke="#8A641E" strokeWidth="1.1" />
    <circle cx="179" cy="126" r="4.5" fill="#B68A35" fillOpacity="0.3" stroke="#8A641E" strokeWidth="1.1" />

    {/* Torso & Pitambar sash */}
    <path
      d="M95 116C84 128 84 152 96 164C108 174 132 174 144 164C156 152 156 128 145 116"
      fill="#FDF9F0"
      stroke="#53111E"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    {/* Garland / Mala */}
    <path
      d="M99 117C107 134 133 134 141 117"
      stroke="#C96518"
      strokeWidth="1.5"
      strokeDasharray="2 2.5"
    />
    {/* Sacred thread (Janve) */}
    <path
      d="M102 119C112 135 126 146 142 157"
      stroke="#B68A35"
      strokeWidth="1.2"
    />

    {/* Lower blessing hand & modak */}
    <path
      d="M92 136C79 144 76 156 84 162"
      stroke="#53111E"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M148 136C161 144 164 156 156 162"
      stroke="#53111E"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Golden Modak bowl */}
    <path
      d="M149 162H164L161 168H152L149 162Z"
      fill="#B68A35"
      fillOpacity="0.45"
      stroke="#8A641E"
      strokeWidth="1"
    />
    <path
      d="M153 162C153 157 156.5 154 156.5 154C156.5 154 160 157 160 162"
      fill="#D4B26A"
      stroke="#8A641E"
      strokeWidth="1"
    />

    {/* Seated legs in Sukhasana */}
    <path
      d="M84 165C92 158 112 162 120 172C128 162 148 158 156 165C154 176 138 180 120 179C102 180 86 176 84 165Z"
      fill="#F5E6C8"
      stroke="#53111E"
      strokeWidth="1.5"
    />

    {/* Blooming Lotus Pedestal */}
    <path
      d="M60 186C74 178 96 178 120 182C144 178 166 178 180 186C168 197 145 202 120 202C95 202 72 197 60 186Z"
      fill="#53111E"
      fillOpacity="0.1"
      stroke="#53111E"
      strokeWidth="1.3"
    />
    <path
      d="M120 179C126 186 126 196 120 202C114 196 114 186 120 179Z"
      fill="#C96518"
      fillOpacity="0.22"
      stroke="#8A641E"
      strokeWidth="1.1"
    />
    <path
      d="M96 181C103 187 104 195 100 200C92 196 90 187 96 181Z"
      fill="#B68A35"
      fillOpacity="0.22"
      stroke="#8A641E"
      strokeWidth="1"
    />
    <path
      d="M144 181C137 187 136 195 140 200C148 196 150 187 144 181Z"
      fill="#B68A35"
      fillOpacity="0.22"
      stroke="#8A641E"
      strokeWidth="1"
    />
    <line
      x1="54"
      y1="208"
      x2="186"
      y2="208"
      stroke="#B68A35"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export const HangingBell: React.FC<{
  delay?: number;
  chainHeight?: number;
  className?: string;
}> = ({ delay = 0, chainHeight = 36, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const totalH = chainHeight + 48;

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`origin-top ${className}`}
    >
      <motion.svg
        viewBox={`0 0 40 ${totalH}`}
        fill="none"
        aria-hidden="true"
        className="h-auto w-8 sm:w-9"
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [0, 1.8, -1.5, 0.7, 0] }
        }
        transition={{
          duration: 5.2,
          delay: delay + 0.5,
          repeat: Infinity,
          repeatDelay: 3.5,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '20px 0px' }}
      >
        {/* Chain */}
        <line
          x1="20"
          y1="0"
          x2="20"
          y2={chainHeight}
          stroke="#8A641E"
          strokeWidth="1.2"
          strokeDasharray="3 2.5"
        />
        <circle cx="20" cy={chainHeight + 2} r="2.5" fill="#B68A35" />
        {/* Brass bell dome */}
        <path
          d={`M20 ${chainHeight + 4}C13 ${chainHeight + 4} 10 ${chainHeight + 13} 9 ${chainHeight + 23}L6 ${chainHeight + 29}H34L31 ${chainHeight + 23}C30 ${chainHeight + 13} 27 ${chainHeight + 4} 20 ${chainHeight + 4}Z`}
          fill="#D4B26A"
          fillOpacity="0.45"
          stroke="#8A641E"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <line
          x1="9"
          y1={chainHeight + 24}
          x2="31"
          y2={chainHeight + 24}
          stroke="#53111E"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        {/* Clapper */}
        <line
          x1="20"
          y1={chainHeight + 29}
          x2="20"
          y2={chainHeight + 35}
          stroke="#53111E"
          strokeWidth="1.2"
        />
        <circle cx="20" cy={chainHeight + 37} r="2.2" fill="#C96518" />
      </motion.svg>
    </motion.div>
  );
};

export const MangoToran: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[360px]',
}) => (
  <svg
    viewBox="0 0 360 54"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Top silk cord */}
    <path
      d="M8 10Q180 24 352 10"
      stroke="#53111E"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Mango leaves & marigold blossoms along the curve */}
    {[34, 72, 110, 148, 180, 212, 250, 288, 326].map((x, index) => {
      const distFromCenter = Math.abs(x - 180) / 172;
      const yBase = 17 - distFromCenter * distFromCenter * 6;
      const isCenter = x === 180;
      return (
        <g key={x}>
          {/* Leaf */}
          <path
            d={`M${x} ${yBase}C${x - 7} ${yBase + 10} ${x - 6} ${yBase + 22} ${x} ${yBase + 28}C${x + 6} ${yBase + 22} ${x + 7} ${yBase + 10} ${x} ${yBase}Z`}
            fill="#2F5233"
            fillOpacity={index % 2 === 0 ? 0.78 : 0.62}
            stroke="#1F3B22"
            strokeWidth="0.8"
          />
          <line
            x1={x}
            y1={yBase + 3}
            x2={x}
            y2={yBase + 24}
            stroke="#B68A35"
            strokeWidth="0.6"
            strokeOpacity="0.6"
          />
          {/* Marigold flower dot */}
          <circle
            cx={x}
            cy={yBase}
            r={isCenter ? 6.5 : 4.5}
            fill={isCenter ? '#C96518' : '#D69B1E'}
            stroke="#8A641E"
            strokeWidth="0.9"
          />
          <circle
            cx={x}
            cy={yBase}
            r={isCenter ? 2.5 : 1.7}
            fill="#53111E"
          />
        </g>
      );
    })}
  </svg>
);

export const LotusIllustration: React.FC<{ className?: string }> = ({
  className = 'w-20 h-14',
}) => (
  <svg
    viewBox="0 0 120 72"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Center petal */}
    <path
      d="M60 10C68 24 68 42 60 54C52 42 52 24 60 10Z"
      fill="#53111E"
      fillOpacity="0.14"
      stroke="#53111E"
      strokeWidth="1.2"
    />
    {/* Inner side petals */}
    <path
      d="M60 54C46 44 40 28 43 16C51 24 56 38 60 54Z"
      fill="#C96518"
      fillOpacity="0.14"
      stroke="#53111E"
      strokeWidth="1.15"
    />
    <path
      d="M60 54C74 44 80 28 77 16C69 24 64 38 60 54Z"
      fill="#C96518"
      fillOpacity="0.14"
      stroke="#53111E"
      strokeWidth="1.15"
    />
    {/* Outer petals */}
    <path
      d="M60 55C38 52 25 40 22 26C35 28 48 39 60 55Z"
      fill="#B68A35"
      fillOpacity="0.16"
      stroke="#8A641E"
      strokeWidth="1.1"
    />
    <path
      d="M60 55C82 52 95 40 98 26C85 28 72 39 60 55Z"
      fill="#B68A35"
      fillOpacity="0.16"
      stroke="#8A641E"
      strokeWidth="1.1"
    />
    {/* Base leaves */}
    <path
      d="M18 58C35 53 48 56 60 60C72 56 85 53 102 58"
      stroke="#2F5233"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="60" cy="36" r="1.8" fill="#B68A35" />
  </svg>
);

export const SamaiIllustration: React.FC<{ className?: string }> = ({
  className = 'w-12 h-24',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 64 128"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle flame */}
      <motion.path
        d="M32 8C36 15 37 21 32 25C27 21 28 15 32 8Z"
        fill="#D69B1E"
        stroke="#C96518"
        strokeWidth="0.9"
        animate={
          prefersReducedMotion
            ? undefined
            : { scaleY: [1, 1.09, 0.96, 1], opacity: [0.85, 1, 0.9, 0.85] }
        }
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '32px 24px' }}
      />
      {/* Oil bowl */}
      <path
        d="M16 30H48L42 38H22L16 30Z"
        fill="#D4B26A"
        fillOpacity="0.55"
        stroke="#8A641E"
        strokeWidth="1.2"
      />
      {/* Finial stem */}
      <path
        d="M30 38V92M34 38V92"
        stroke="#8A641E"
        strokeWidth="1.3"
      />
      <circle cx="32" cy="54" r="4" fill="#B68A35" fillOpacity="0.5" stroke="#8A641E" strokeWidth="1" />
      <circle cx="32" cy="72" r="4.5" fill="#B68A35" fillOpacity="0.5" stroke="#8A641E" strokeWidth="1" />
      {/* Pedestal base */}
      <path
        d="M22 92H42L48 106H16L22 92Z"
        fill="#D4B26A"
        fillOpacity="0.45"
        stroke="#8A641E"
        strokeWidth="1.2"
      />
      <rect
        x="14"
        y="106"
        width="36"
        height="5"
        rx="2"
        fill="#B68A35"
        fillOpacity="0.55"
        stroke="#8A641E"
        strokeWidth="1"
      />
    </svg>
  );
};
