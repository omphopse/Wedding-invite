import React, { useEffect, useRef } from 'react';

export const FlowerIcon: React.FC<{ className?: string }> = ({
  className = 'h-9 w-9',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <g transform="translate(24,24)">
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-12"
          rx="5.2"
          ry="8.5"
          transform={`rotate(${i * 36})`}
          fill={i % 2 === 0 ? '#FF7A00' : '#FF9E1B'}
        />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-7.5"
          rx="3.8"
          ry="6"
          transform={`rotate(${i * 45 + 18})`}
          fill="#FACC15"
        />
      ))}
      <circle cx="0" cy="0" r="5.5" fill="#EA580C" />
      <circle cx="0" cy="0" r="2.8" fill="#FEF08A" />
    </g>
  </svg>
);

export const AkshataIcon: React.FC<{ className?: string }> = ({
  className = 'h-9 w-9',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="20" fill="url(#akshataGlow)" />
    <g transform="translate(24,24)">
      <ellipse cx="-6" cy="-5" rx="5.5" ry="2.4" transform="rotate(24 -6 -5)" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1" />
      <ellipse cx="6" cy="-6" rx="5.5" ry="2.4" transform="rotate(-28 6 -6)" fill="#FDE047" stroke="#A16207" strokeWidth="1" />
      <ellipse cx="0" cy="0" rx="6" ry="2.6" transform="rotate(10)" fill="#FEF08A" stroke="#B45309" strokeWidth="1" />
      <ellipse cx="-7" cy="6" rx="5.2" ry="2.3" transform="rotate(-20 -7 6)" fill="#FB7185" stroke="#9F1239" strokeWidth="1" />
      <ellipse cx="7" cy="5" rx="5.4" ry="2.3" transform="rotate(36 7 5)" fill="#FDE047" stroke="#A16207" strokeWidth="1" />
      <ellipse cx="0" cy="8" rx="5" ry="2.2" transform="rotate(-8 0 8)" fill="#FFFBEB" stroke="#D97706" strokeWidth="1" />
      <path d="M-15 -11 L-14 -8 L-11 -7 L-14 -6 L-15 -3 L-16 -6 L-19 -7 L-16 -8 Z" fill="#FDE047" />
      <path d="M15 -10 L16 -7.5 L18.5 -6.5 L16 -5.5 L15 -3 L14 -5.5 L11.5 -6.5 L14 -7.5 Z" fill="#FEF08A" />
    </g>
    <defs>
      <radialGradient id="akshataGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FDE047" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

export const DryLeafIcon: React.FC<{ className?: string }> = ({
  className = 'h-9 w-9',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <g transform="translate(24,24) rotate(-18)">
      <path
        d="M0 -16 C11 -10 12 6 0 13 C-12 6 -11 -10 0 -16 Z"
        fill="url(#dryLeafGrad)"
        stroke="#451A03"
        strokeWidth="1.4"
      />
      <path d="M0 -13 L0 18" stroke="#451A03" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M0 -5 L6 -9 M0 1 L6 -3 M0 6 L5 2 M0 -5 L-6 -9 M0 1 L-6 -3 M0 6 L-5 2" stroke="#451A03" strokeWidth="1" strokeLinecap="round" />
    </g>
    <defs>
      <linearGradient id="dryLeafGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#A16207" />
        <stop offset="55%" stopColor="#78350F" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
    </defs>
  </svg>
);

export const BasketIcon: React.FC<{ className?: string }> = ({
  className = 'h-12 w-20',
}) => (
  <svg viewBox="0 0 96 52" fill="none" className={className} aria-hidden="true">
    <ellipse cx="48" cy="14" rx="40" ry="6" fill="#4A180D" />
    <path
      d="M8 14 H88 Q82 44 68 44 H28 Q14 44 8 14 Z"
      fill="url(#basketGrad)"
      stroke="#6E420E"
      strokeWidth="2"
    />
    <path
      d="M11 17 H85 L81 27 Q48 32 15 27 Z"
      fill="#6D132B"
      stroke="#FACC15"
      strokeWidth="1.4"
    />
    <rect x="6" y="10" width="84" height="7" rx="3.5" fill="url(#rimGrad)" stroke="#6E420E" strokeWidth="1.4" />
    <circle cx="14" cy="13" r="4.5" fill="#FF7A00" />
    <circle cx="14" cy="13" r="2" fill="#FEF08A" />
    <circle cx="82" cy="13" r="4.5" fill="#FF7A00" />
    <circle cx="82" cy="13" r="2" fill="#FEF08A" />
    <defs>
      <linearGradient id="basketGrad" x1="8" y1="24" x2="88" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#B47B2B" />
        <stop offset="50%" stopColor="#E3B45C" />
        <stop offset="100%" stopColor="#9B651D" />
      </linearGradient>
      <linearGradient id="rimGrad" x1="0" y1="10" x2="0" y2="17" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="55%" stopColor="#D49A2A" />
        <stop offset="100%" stopColor="#855812" />
      </linearGradient>
    </defs>
  </svg>
);

export const FestiveToranBanner: React.FC<{ className?: string }> = ({
  className = 'w-full h-9',
}) => (
  <svg
    viewBox="0 0 400 40"
    preserveAspectRatio="none"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {[0, 80, 160, 240, 320].map((x0) => {
      const mid = x0 + 40;
      const x1 = x0 + 80;
      return (
        <g key={x0}>
          <path
            d={`M ${x0} 4 Q ${mid} 32 ${x1} 4`}
            stroke="#C2410C"
            strokeWidth="1.5"
            fill="none"
          />
          {[0.12, 0.28, 0.5, 0.72, 0.88].map((t, idx) => {
            const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mid + t * t * x1;
            const by = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * 32 + t * t * 4;
            return (
              <circle
                key={idx}
                cx={bx}
                cy={by}
                r={idx === 2 ? 5.2 : 4.2}
                fill={idx % 2 === 0 ? '#FF8A00' : '#FACC15'}
                stroke="#C2410C"
                strokeWidth="0.7"
              />
            );
          })}
          {x0 > 0 && (
            <ellipse cx={x0} cy="11" rx="3.4" ry="8" fill="#2F6F3E" />
          )}
        </g>
      );
    })}
  </svg>
);

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vRot: number;
}

export const ConfettiOverlay: React.FC<{ isChampion: boolean }> = ({
  isChampion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    const { w, h } = resize();
    const palette = [
      '#FF7A00',
      '#FACC15',
      '#EC4899',
      '#DB2777',
      '#9333EA',
      '#E11D48',
      '#FDE047',
    ];
    const count = isChampion ? 85 : 52;
    const pieces: ConfettiPiece[] = Array.from({ length: count }).map((_, i) => ({
      x: (i / count) * w + (Math.random() - 0.5) * 40,
      y: -20 - Math.random() * h * 0.65,
      vx: (Math.random() - 0.5) * 75,
      vy: 90 + Math.random() * 140,
      w: 6 + Math.random() * 5,
      h: 4 + Math.random() * 4,
      color: palette[i % palette.length],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 7,
    }));

    let rafId = 0;
    let lastTs = performance.now();
    const startTs = lastTs;
    const maxRunMs = isChampion ? 6500 : 4200;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const elapsed = now - startTs;

      const curW = canvas.clientWidth;
      const curH = canvas.clientHeight;
      ctx.clearRect(0, 0, curW, curH);

      const fade =
        elapsed > maxRunMs - 1000
          ? Math.max(0, (maxRunMs - elapsed) / 1000)
          : 1;

      for (const p of pieces) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx += Math.sin(elapsed * 0.004 + p.y * 0.03) * 18 * dt;
        p.rotation += p.vRot * dt;

        if (p.y > curH + 20 && elapsed < maxRunMs - 1400) {
          p.y = -15;
          p.x = Math.random() * curW;
        }

        ctx.save();
        ctx.globalAlpha = fade * 0.9;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (elapsed < maxRunMs) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, curW, curH);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isChampion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
};
