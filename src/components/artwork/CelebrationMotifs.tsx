import React from 'react';

export const MonogramCrest: React.FC<{ className?: string }> = ({
  className = 'w-24 h-24',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    role="img"
    aria-label="G & S Wedding Monogram"
    className={className}
  >
    {/* Outer scalloped / beaded heritage seal */}
    <circle
      cx="60"
      cy="60"
      r="52"
      fill="#FDF9F0"
      stroke="#B68A35"
      strokeWidth="1.6"
    />
    <circle
      cx="60"
      cy="60"
      r="46"
      stroke="#53111E"
      strokeWidth="0.9"
      strokeDasharray="2.5 3"
      strokeOpacity="0.65"
    />
    {/* Top miniature lotus crest */}
    <path
      d="M60 11C63 16 63 20 60 23C57 20 57 16 60 11Z"
      fill="#C96518"
      fillOpacity="0.35"
      stroke="#8A641E"
      strokeWidth="0.9"
    />
    <path
      d="M60 23C55 20 52 16 53 13C56 15 58 19 60 23Z"
      fill="#B68A35"
      fillOpacity="0.35"
      stroke="#8A641E"
      strokeWidth="0.8"
    />
    <path
      d="M60 23C65 20 68 16 67 13C64 15 62 19 60 23Z"
      fill="#B68A35"
      fillOpacity="0.35"
      stroke="#8A641E"
      strokeWidth="0.8"
    />
    {/* Subtle Mundavalya pearl arc at bottom */}
    <path
      d="M32 90C46 99 74 99 88 90"
      stroke="#B68A35"
      strokeWidth="1"
      strokeDasharray="1.5 4"
      strokeLinecap="round"
    />
    {/* Custom G & S serif monogram */}
    <text
      x="60"
      y="67"
      textAnchor="middle"
      fill="#53111E"
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: '27px',
        fontWeight: 600,
        letterSpacing: '0.06em',
      }}
    >
      G &amp; S
    </text>
  </svg>
);

export const HaldiIllustration: React.FC<{ className?: string }> = ({
  className = 'w-32 h-24',
}) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    role="img"
    aria-label="Turmeric bowl, fresh halad roots, and marigold blossoms"
    className={className}
  >
    {/* Mango leaves behind bowl */}
    <path
      d="M50 76C32 62 24 44 26 30C42 36 56 54 62 72"
      fill="#2F5233"
      fillOpacity="0.22"
      stroke="#2F5233"
      strokeWidth="1.2"
    />
    <path
      d="M130 76C148 62 156 44 154 30C138 36 124 54 118 72"
      fill="#2F5233"
      fillOpacity="0.22"
      stroke="#2F5233"
      strokeWidth="1.2"
    />

    {/* Marigold blossoms */}
    {[
      { cx: 40, cy: 84, r: 11, fill: '#D69B1E' },
      { cx: 142, cy: 84, r: 11, fill: '#C96518' },
      { cx: 126, cy: 96, r: 8.5, fill: '#D69B1E' },
    ].map((flower, idx) => (
      <g key={idx}>
        <circle
          cx={flower.cx}
          cy={flower.cy}
          r={flower.r}
          fill={flower.fill}
          fillOpacity="0.34"
          stroke="#C96518"
          strokeWidth="1.2"
        />
        <circle
          cx={flower.cx}
          cy={flower.cy}
          r={flower.r * 0.62}
          stroke="#8A641E"
          strokeWidth="0.9"
          strokeDasharray="2 2"
        />
        <circle cx={flower.cx} cy={flower.cy} r="2.2" fill="#53111E" />
      </g>
    ))}

    {/* Turmeric paste mound inside brass vati */}
    <path
      d="M64 62C72 48 108 48 116 62H64Z"
      fill="#D69B1E"
      fillOpacity="0.65"
      stroke="#C96518"
      strokeWidth="1.2"
    />
    {/* Brass bowl (Vati) */}
    <path
      d="M54 62H126C124 84 110 95 90 95C70 95 56 84 54 62Z"
      fill="#D4B26A"
      fillOpacity="0.45"
      stroke="#8A641E"
      strokeWidth="1.5"
    />
    <ellipse
      cx="90"
      cy="62"
      rx="36"
      ry="6"
      fill="#FAF2DF"
      fillOpacity="0.45"
      stroke="#8A641E"
      strokeWidth="1.2"
    />
    <path d="M74 95H106L110 101H70L74 95Z" fill="#B68A35" fillOpacity="0.55" stroke="#8A641E" strokeWidth="1.1" />

    {/* Fresh turmeric roots (Halad) */}
    <path
      d="M46 95C54 90 66 93 70 99C62 103 50 102 46 95Z"
      fill="#D69B1E"
      fillOpacity="0.5"
      stroke="#8A641E"
      strokeWidth="1.1"
    />
  </svg>
);

export const ShubhVivahIllustration: React.FC<{ className?: string }> = ({
  className = 'w-32 h-24',
}) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    role="img"
    aria-label="Sacred Kalash with coconut, mango leaves, and Mundavalya pearls"
    className={className}
  >
    {/* Delicate Mundavalya pearl arch behind */}
    <path
      d="M26 26C52 42 128 42 154 26"
      stroke="#B68A35"
      strokeWidth="1.2"
      strokeDasharray="2 3.5"
    />
    <path
      d="M36 31V62M144 31V62"
      stroke="#B68A35"
      strokeWidth="1"
      strokeDasharray="1.5 3.5"
    />

    {/* Mango leaves emerging from Kalash */}
    <path
      d="M84 44C72 34 62 30 56 32C62 42 70 48 82 50"
      fill="#2F5233"
      fillOpacity="0.28"
      stroke="#2F5233"
      strokeWidth="1.1"
    />
    <path
      d="M96 44C108 34 118 30 124 32C118 42 110 48 98 50"
      fill="#2F5233"
      fillOpacity="0.28"
      stroke="#2F5233"
      strokeWidth="1.1"
    />
    <path
      d="M90 36C85 24 85 16 90 10C95 16 95 24 90 36Z"
      fill="#2F5233"
      fillOpacity="0.25"
      stroke="#2F5233"
      strokeWidth="1.1"
    />

    {/* Sacred Coconut */}
    <ellipse
      cx="90"
      cy="44"
      rx="13"
      ry="15"
      fill="#8A641E"
      fillOpacity="0.28"
      stroke="#53111E"
      strokeWidth="1.3"
    />
    {/* Kumkum dot on coconut */}
    <circle cx="90" cy="43" r="2.3" fill="#C96518" />

    {/* Brass Kalash pot */}
    <path
      d="M72 54H108L104 61C114 67 116 84 106 94C100 99 80 99 74 94C64 84 66 67 76 61L72 54Z"
      fill="#D4B26A"
      fillOpacity="0.45"
      stroke="#8A641E"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Swastik / Sacred geometric emblem on Kalash */}
    <path
      d="M90 70V84M83 77H97"
      stroke="#53111E"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="90" cy="77" r="10" stroke="#53111E" strokeWidth="0.8" strokeOpacity="0.4" />
    {/* Kalash pedestal */}
    <path
      d="M76 97H104L108 103H72L76 97Z"
      fill="#B68A35"
      fillOpacity="0.45"
      stroke="#8A641E"
      strokeWidth="1.1"
    />
  </svg>
);

export const MandapVenueIllustration: React.FC<{ className?: string }> = ({
  className = 'w-64 h-40 sm:w-72 sm:h-44',
}) => (
  <svg
    viewBox="0 0 320 180"
    fill="none"
    role="img"
    aria-label="Illustration of traditional Maharashtrian wedding mandap entrance"
    className={className}
  >
    {/* Ground & steps */}
    <line x1="20" y1="164" x2="300" y2="164" stroke="#8A641E" strokeWidth="1.4" />
    <rect
      x="68"
      y="156"
      width="184"
      height="8"
      rx="1"
      fill="#B68A35"
      fillOpacity="0.2"
      stroke="#8A641E"
      strokeWidth="1"
    />
    <rect
      x="88"
      y="148"
      width="144"
      height="8"
      rx="1"
      fill="#B68A35"
      fillOpacity="0.28"
      stroke="#8A641E"
      strokeWidth="1"
    />

    {/* Ornate Mandap Shikhara / Roof */}
    <path
      d="M44 54L160 22L276 54H44Z"
      fill="#53111E"
      fillOpacity="0.09"
      stroke="#53111E"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M64 54L160 29L256 54"
      stroke="#B68A35"
      strokeWidth="1.1"
    />
    {/* Kalash finial on top */}
    <line x1="160" y1="8" x2="160" y2="22" stroke="#8A641E" strokeWidth="1.4" />
    <circle cx="160" cy="14" r="4" fill="#D4B26A" stroke="#8A641E" strokeWidth="1.1" />

    {/* Pillars */}
    {[62, 92, 228, 258].map((x) => (
      <g key={x}>
        <rect
          x={x - 5}
          y="54"
          width="10"
          height="102"
          fill="#FAF2E3"
          stroke="#8A641E"
          strokeWidth="1.2"
        />
        <rect
          x={x - 8}
          y="54"
          width="16"
          height="6"
          fill="#D4B26A"
          fillOpacity="0.45"
          stroke="#8A641E"
          strokeWidth="1"
        />
        <rect
          x={x - 8}
          y="150"
          width="16"
          height="6"
          fill="#D4B26A"
          fillOpacity="0.45"
          stroke="#8A641E"
          strokeWidth="1"
        />
      </g>
    ))}

    {/* Grand scalloped Maharashtrian central arch */}
    <path
      d="M97 148V94C97 72 126 60 160 60C194 60 223 72 223 94V148"
      stroke="#53111E"
      strokeWidth="1.6"
      fill="#FDF9F0"
      fillOpacity="0.55"
    />
    <path
      d="M105 148V97C105 78 130 68 160 68C190 68 215 78 215 97V148"
      stroke="#B68A35"
      strokeWidth="1"
      strokeDasharray="3 3"
    />

    {/* Floral Toran draped inside arch */}
    <path
      d="M105 84Q160 102 215 84"
      stroke="#2F5233"
      strokeWidth="1.4"
    />
    {[122, 141, 160, 179, 198].map((cx, i) => (
      <circle
        key={cx}
        cx={cx}
        cy={89 + (i === 2 ? 4 : i === 1 || i === 3 ? 2 : 0)}
        r="3.2"
        fill={i === 2 ? '#C96518' : '#D69B1E'}
      />
    ))}

    {/* Brass Samai lamps flanking entrance */}
    {[42, 278].map((x) => (
      <g key={x}>
        <line x1={x} y1="126" x2={x} y2="160" stroke="#8A641E" strokeWidth="1.4" />
        <path d={`M${x - 7} 126H${x + 7}L${x + 4} 131H${x - 4}Z`} fill="#D4B26A" stroke="#8A641E" strokeWidth="1" />
        <path d={`M${x - 6} 160H${x + 6}L${x + 8} 164H${x - 8}Z`} fill="#B68A35" stroke="#8A641E" strokeWidth="1" />
        <path d={`M${x} 118C${x + 2.5} 122 ${x + 2.5} 124 ${x} 126C${x - 2.5} 124 ${x - 2.5} 122 ${x} 118Z`} fill="#C96518" />
      </g>
    ))}

    {/* Subtle Banana leaf accents on outer pillars */}
    <path
      d="M54 110C40 102 32 90 36 78C46 84 52 96 56 108"
      fill="#2F5233"
      fillOpacity="0.25"
      stroke="#2F5233"
      strokeWidth="1"
    />
    <path
      d="M266 110C280 102 288 90 284 78C274 84 268 96 264 108"
      fill="#2F5233"
      fillOpacity="0.25"
      stroke="#2F5233"
      strokeWidth="1"
    />
  </svg>
);

export const WarliAccentStrip: React.FC<{ className?: string }> = ({
  className = 'w-48 h-6',
}) => (
  <svg
    viewBox="0 0 240 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <line x1="0" y1="24" x2="240" y2="24" stroke="#B68A35" strokeWidth="0.9" strokeOpacity="0.6" />
    {[24, 60, 96, 144, 180, 216].map((x) => (
      <g key={x} stroke="#53111E" strokeOpacity="0.55" strokeWidth="1">
        <polygon points={`${x},14 ${x - 6},22 ${x + 6},22`} fill="#B68A35" fillOpacity="0.16" />
        <polygon points={`${x},14 ${x - 5},6 ${x + 5},6`} fill="#53111E" fillOpacity="0.12" />
        <circle cx={x} cy="3.5" r="1.5" fill="#C96518" stroke="none" />
      </g>
    ))}
    <circle cx="120" cy="14" r="3" fill="#B68A35" fillOpacity="0.45" stroke="#8A641E" strokeWidth="1" />
  </svg>
);
