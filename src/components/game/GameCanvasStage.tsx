import React, { useEffect, useRef, useState } from 'react';
import { Heart, Clock, Sparkles, RotateCcw } from 'lucide-react';
import {
  drawFallingObject,
  drawFloatingTexts,
  drawParticles,
  drawWeddingBackdrop,
  drawWeddingBasket,
} from '../../game/canvasRenderer';
import {
  GAME_CONFIG,
  type FallingKind,
  type FallingObject,
  type FloatingText,
  type FlowerVariant,
  type Particle,
} from '../../game/types';
import type { SfxName } from '../../game/audioEngine';

export interface ActiveGameOutcome {
  score: number;
  flowersCollected: number;
  akshataCollected: number;
  leavesHit: number;
  endReason: 'time' | 'lives';
}

interface GameCanvasStageProps {
  playerName: string;
  onPlaySfx: (name: SfxName) => void;
  onGameOver: (outcome: ActiveGameOutcome) => void;
  onRestartRequested: () => void;
}

const FLOWER_VARIANTS: FlowerVariant[] = ['marigold', 'rose', 'hibiscus'];

export const GameCanvasStage: React.FC<GameCanvasStageProps> = ({
  playerName,
  onPlaySfx,
  onGameOver,
  onRestartRequested,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [hudScore, setHudScore] = useState(0);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [hudLives, setHudLives] = useState<number>(GAME_CONFIG.MAX_LIVES);
  const [hudTime, setHudTime] = useState<number>(GAME_CONFIG.DURATION_SECONDS);
  const [hudFlowers, setHudFlowers] = useState(0);
  const [hudAkshata, setHudAkshata] = useState(0);
  const [showControlsHint, setShowControlsHint] = useState(true);
  const [hitFlashOverlay, setHitFlashOverlay] = useState(false);

  const onPlaySfxRef = useRef(onPlaySfx);
  const onGameOverRef = useRef(onGameOver);
  onPlaySfxRef.current = onPlaySfx;
  onGameOverRef.current = onGameOver;

  // Smoothly animate displayed HUD score toward actual score
  useEffect(() => {
    if (animatedScore === hudScore) return;
    let rafId = 0;
    const step = () => {
      setAnimatedScore((prev) => {
        const diff = hudScore - prev;
        if (Math.abs(diff) <= 1) return hudScore;
        return prev + Math.sign(diff) * Math.max(1, Math.ceil(Math.abs(diff) * 0.28));
      });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hudScore, animatedScore]);

  // Hide initial controls hint after 3 seconds
  useEffect(() => {
    const timer = window.setTimeout(() => setShowControlsHint(false), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const getStageSize = () => {
      const w = Math.max(280, container.clientWidth);
      const maxH = Math.max(360, Math.min(520, window.innerHeight - 235));
      return { w, h: maxH };
    };

    let stageW = 480;
    let stageH = 460;

    const applyResize = () => {
      const { w, h } = getStageSize();
      stageW = w;
      stageH = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    applyResize();

    let resizeRafId = 0;
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => applyResize());
    });
    resizeObserver.observe(container);

    // Mutable game state inside RAF loop
    let basketX = stageW * 0.5;
    let basketVx = 0;
    let pointerTargetX: number | null = null;
    let activePointerId: number | null = null;

    const keys = { left: false, right: false };

    let score = 0;
    let lives: number = GAME_CONFIG.MAX_LIVES;
    let flowersCollected = 0;
    let akshataCollected = 0;
    let leavesHit = 0;
    let timeLeft: number = GAME_CONFIG.DURATION_SECONDS;
    let lastReportedSecond: number = GAME_CONFIG.DURATION_SECONDS;

    let nextObjectId = 1;
    let spawnTimer = 0.25;
    let elapsedTotal = 0;
    let shakeTime = 0;
    let hitFlash = 0;
    let blessGlow = 0;
    let ended = false;

    const objects: FallingObject[] = [];
    const particles: Particle[] = [];
    const floatingTexts: FloatingText[] = [];

    const clampBasketX = (x: number, basketW: number) => {
      const pillarW = Math.max(12, Math.min(20, stageW * 0.04));
      const minX = pillarW + basketW * 0.5 + 4;
      const maxX = stageW - pillarW - basketW * 0.5 - 4;
      return Math.max(minX, Math.min(maxX, x));
    };

    const spawnBurst = (
      x: number,
      y: number,
      kind: FallingKind,
      variant: FlowerVariant
    ) => {
      if (particles.length > 75) return; // Keep Android frame rate smooth
      if (kind === 'akshata') {
        const colors = ['#FEF08A', '#FACC15', '#FDE047', '#FB7185', '#FFFBEB'];
        for (let i = 0; i < 14; i++) {
          const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
          const speed = 55 + Math.random() * 115;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 35,
            size: 4 + Math.random() * 3.5,
            alpha: 1,
            decay: 1.5 + Math.random() * 0.6,
            color: colors[i % colors.length],
            shape: i % 3 === 0 ? 'circle' : 'star',
            rotation: Math.random() * Math.PI,
            rotationSpeed: (Math.random() - 0.5) * 6,
          });
        }
      } else if (kind === 'flower') {
        const palette =
          variant === 'marigold'
            ? ['#FF7A00', '#FACC15', '#FB923C']
            : variant === 'rose'
              ? ['#EC4899', '#DB2777', '#F9A8D4']
              : ['#E11D48', '#F43F5E', '#FACC15'];
        for (let i = 0; i < 10; i++) {
          const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
          const speed = 45 + Math.random() * 90;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 25,
            size: 4.5 + Math.random() * 3,
            alpha: 1,
            decay: 1.7 + Math.random() * 0.5,
            color: palette[i % palette.length],
            shape: 'petal',
            rotation: Math.random() * Math.PI,
            rotationSpeed: (Math.random() - 0.5) * 8,
          });
        }
      } else {
        const colors = ['#78350F', '#A16207', '#451A03', '#EF4444'];
        for (let i = 0; i < 9; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 40 + Math.random() * 85;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 20,
            size: 4 + Math.random() * 3,
            alpha: 0.95,
            decay: 2.0 + Math.random() * 0.6,
            color: colors[i % colors.length],
            shape: 'circle',
            rotation: 0,
            rotationSpeed: 0,
          });
        }
      }
    };

    const spawnObject = () => {
      // Scale difficulty smoothly with score
      const difficulty = Math.min(1, score / 320);
      const leafChance = 0.19 + difficulty * 0.09; // 19% -> 28%
      const akshataChance = 0.17;
      const roll = Math.random();

      let kind: FallingKind = 'flower';
      if (roll < leafChance) {
        kind = 'leaf';
      } else if (roll < leafChance + akshataChance) {
        kind = 'akshata';
      }

      const variant =
        FLOWER_VARIANTS[Math.floor(Math.random() * FLOWER_VARIANTS.length)];
      const radius = kind === 'akshata' ? 19 : kind === 'flower' ? 19 : 18;
      const pillarW = Math.max(12, Math.min(20, stageW * 0.04));
      const minX = pillarW + radius + 12;
      const maxX = stageW - pillarW - radius - 12;
      const x = minX + Math.random() * Math.max(20, maxX - minX);

      const baseSpeed = 148 + difficulty * 155 + Math.random() * 48;
      const speedMultiplier = kind === 'akshata' ? 1.12 : kind === 'leaf' ? 1.05 : 1.0;

      objects.push({
        id: nextObjectId++,
        kind,
        variant,
        x,
        y: -radius - 8,
        radius,
        vy: baseSpeed * speedMultiplier,
        vx: (Math.random() - 0.5) * 22,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * (kind === 'akshata' ? 1.2 : 2.1),
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: kind === 'leaf' ? 24 : 14,
        sparklePhase: Math.random() * Math.PI * 2,
      });
    };

    // Keyboard controls
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keys.left = true;
        pointerTargetX = null;
        setShowControlsHint(false);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keys.right = true;
        pointerTargetX = null;
        setShowControlsHint(false);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keys.right = false;
      }
    };

    // Touch & pointer drag controls
    const toLocalX = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      return clientX - rect.left;
    };

    const handlePointerDown = (e: PointerEvent) => {
      activePointerId = e.pointerId;
      pointerTargetX = toLocalX(e.clientX);
      setShowControlsHint(false);
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture not supported
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (activePointerId !== e.pointerId) return;
      pointerTargetX = toLocalX(e.clientX);
    };

    const handlePointerEnd = (e: PointerEvent) => {
      if (activePointerId === e.pointerId) {
        activePointerId = null;
        pointerTargetX = null;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerEnd);
    canvas.addEventListener('pointercancel', handlePointerEnd);

    let rafId = 0;
    let lastTs = performance.now();

    const finishGame = (reason: 'time' | 'lives') => {
      if (ended) return;
      ended = true;
      onGameOverRef.current({
        score,
        flowersCollected,
        akshataCollected,
        leavesHit,
        endReason: reason,
      });
    };

    const tick = (now: number) => {
      if (ended) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      elapsedTotal += dt;

      // Update countdown timer
      timeLeft = Math.max(0, timeLeft - dt);
      const ceilSec = Math.ceil(timeLeft);
      if (ceilSec !== lastReportedSecond) {
        lastReportedSecond = ceilSec;
        setHudTime(ceilSec);
      }
      if (timeLeft <= 0) {
        finishGame('time');
        return;
      }

      const basketW = Math.max(76, Math.min(100, stageW * 0.21));
      const basketH = 42;
      const basketY = stageH - 40;

      // Update basket horizontal movement
      const prevBasketX = basketX;
      if (pointerTargetX !== null) {
        const clampedTarget = clampBasketX(pointerTargetX, basketW);
        const diff = clampedTarget - basketX;
        basketX += diff * Math.min(1, dt * 22);
        basketVx = (basketX - prevBasketX) / dt;
      } else {
        const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
        const targetVx = moveDir * 470;
        basketVx += (targetVx - basketVx) * Math.min(1, dt * 16);
        basketX = clampBasketX(basketX + basketVx * dt, basketW);
      }

      // Gradually increase spawn frequency with score
      const difficulty = Math.min(1, score / 320);
      const spawnInterval = 0.88 - difficulty * 0.48; // 0.88s -> 0.40s
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnObject();
        spawnTimer = spawnInterval * (0.85 + Math.random() * 0.3);
      }

      // Update falling objects & check collisions
      for (let i = objects.length - 1; i >= 0; i--) {
        const obj = objects[i];
        obj.y += obj.vy * dt;
        obj.swayPhase += dt * 2.4;
        obj.sparklePhase += dt;
        obj.x += (obj.vx + Math.sin(obj.swayPhase) * obj.swayAmp) * dt;
        obj.rotation += obj.rotationSpeed * dt;

        // Keep inside pillars gently
        const pillarW = Math.max(12, Math.min(20, stageW * 0.04));
        const minObjX = pillarW + obj.radius + 4;
        const maxObjX = stageW - pillarW - obj.radius - 4;
        if (obj.x < minObjX) {
          obj.x = minObjX;
          obj.vx = Math.abs(obj.vx);
        } else if (obj.x > maxObjX) {
          obj.x = maxObjX;
          obj.vx = -Math.abs(obj.vx);
        }

        // Basket catch collision
        const hitX = Math.abs(obj.x - basketX) < basketW * 0.5 + obj.radius * 0.45;
        const hitY =
          obj.y + obj.radius * 0.65 >= basketY - basketH * 0.48 &&
          obj.y - obj.radius * 0.4 <= basketY + basketH * 0.3;

        if (hitX && hitY) {
          objects.splice(i, 1);
          spawnBurst(obj.x, basketY - basketH * 0.35, obj.kind, obj.variant);

          if (obj.kind === 'flower') {
            score += GAME_CONFIG.FLOWER_POINTS;
            flowersCollected += 1;
            blessGlow = Math.max(blessGlow, 0.55);
            setHudScore(score);
            setHudFlowers(flowersCollected);
            onPlaySfxRef.current('flower');
            floatingTexts.push({
              x: obj.x,
              y: basketY - 34,
              vy: -62,
              text: '+10',
              color: '#FDE047',
              strokeColor: '#6D132B',
              alpha: 1,
              scale: 1,
            });
          } else if (obj.kind === 'akshata') {
            score += GAME_CONFIG.AKSHATA_POINTS;
            akshataCollected += 1;
            blessGlow = 1.0;
            setHudScore(score);
            setHudAkshata(akshataCollected);
            onPlaySfxRef.current('akshata');
            floatingTexts.push({
              x: obj.x,
              y: basketY - 38,
              vy: -74,
              text: '+25',
              subText: 'Akshata!',
              color: '#FEF08A',
              strokeColor: '#92400E',
              alpha: 1,
              scale: 1.15,
            });
          } else {
            score = Math.max(0, score - GAME_CONFIG.LEAF_PENALTY);
            lives = Math.max(0, lives - 1);
            leavesHit += 1;
            shakeTime = 0.28;
            hitFlash = 1.0;
            setHudScore(score);
            setHudLives(lives);
            setHitFlashOverlay(true);
            window.setTimeout(() => setHitFlashOverlay(false), 220);
            onPlaySfxRef.current('obstacle');
            floatingTexts.push({
              x: obj.x,
              y: basketY - 34,
              vy: -55,
              text: '-10',
              subText: '-1 Life',
              color: '#FECACA',
              strokeColor: '#7F1D1D',
              alpha: 1,
              scale: 1.05,
            });

            if (lives <= 0) {
              finishGame('lives');
              return;
            }
          }
          continue;
        }

        if (obj.y - obj.radius > stageH + 16) {
          objects.splice(i, 1);
        }
      }

      // Update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 170 * dt;
        p.rotation += p.rotationSpeed * dt;
        p.alpha -= p.decay * dt;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        }
      }

      // Update floating texts
      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.alpha -= dt * 1.15;
        if (ft.alpha <= 0) {
          floatingTexts.splice(i, 1);
        }
      }

      // Decay flashes & shake
      hitFlash = Math.max(0, hitFlash - dt * 3.5);
      blessGlow = Math.max(0, blessGlow - dt * 2.2);
      shakeTime = Math.max(0, shakeTime - dt);

      // Render frame
      ctx.save();
      if (shakeTime > 0) {
        const mag = (shakeTime / 0.28) * 6;
        ctx.translate(
          (Math.random() - 0.5) * mag * 2,
          (Math.random() - 0.5) * mag * 2
        );
      }

      drawWeddingBackdrop(ctx, stageW, stageH, elapsedTotal);

      for (const obj of objects) {
        drawFallingObject(ctx, obj);
      }

      const tiltRad = Math.max(-0.14, Math.min(0.14, basketVx * 0.00028));
      drawWeddingBasket(
        ctx,
        basketX,
        basketY,
        basketW,
        basketH,
        tiltRad,
        hitFlash,
        blessGlow
      );

      drawParticles(ctx, particles);
      drawFloatingTexts(ctx, floatingTexts);

      ctx.restore();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRafId);
      resizeObserver.disconnect();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerEnd);
      canvas.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, []);

  return (
    <div className="font-arcade flex flex-col gap-2.5">
      {/* Live Arcade HUD */}
      <div className="rounded-2xl border-2 border-[#D49A2A] bg-gradient-to-r from-[#53111E] via-[#6D132B] to-[#53111E] px-3 py-2.5 text-[#FFFDF7] shadow-md sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Player & Score */}
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-[#FACC15]/40 bg-black/25 px-3 py-1 text-center">
              <div className="text-[10px] font-semibold tracking-wider text-[#FDE047] uppercase">
                Score
              </div>
              <div className="text-xl leading-none font-extrabold text-white tabular-nums sm:text-2xl">
                {animatedScore}
              </div>
            </div>

            <div className="hidden text-left sm:block">
              <div className="text-[11px] font-semibold text-[#FDE68A]/80">
                Player
              </div>
              <div className="max-w-[110px] truncate text-sm font-bold text-white">
                {playerName}
              </div>
            </div>
          </div>

          {/* Timer */}
          <div
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-extrabold tabular-nums transition-colors ${
              hudTime <= 10
                ? 'animate-pulse border-rose-300 bg-rose-600 text-white'
                : 'border-[#FACC15]/50 bg-[#3B0913]/80 text-[#FEF08A]'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{hudTime}s</span>
          </div>

          {/* Lives & Mini Tally */}
          <div className="flex items-center gap-2.5">
            <div
              className="flex items-center gap-1"
              aria-label={`${hudLives} of ${GAME_CONFIG.MAX_LIVES} lives remaining`}
            >
              {Array.from({ length: GAME_CONFIG.MAX_LIVES }).map((_, idx) => {
                const active = idx < hudLives;
                return (
                  <Heart
                    key={idx}
                    className={`h-5 w-5 transition-all duration-200 ${
                      active
                        ? 'scale-100 fill-[#FB7185] text-[#FDE047] drop-shadow-[0_0_4px_rgba(251,113,133,0.7)]'
                        : 'scale-90 fill-white/10 text-white/25'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                onPlaySfx('ui');
                onRestartRequested();
              }}
              title="Restart game"
              aria-label="Restart game"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#FACC15]/45 bg-white/10 text-[#FEF08A] transition-colors hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Compact Collected Counter Strip */}
        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 text-[11px] font-semibold text-[#FDE68A]/90">
          <span className="truncate sm:hidden">Player: {playerName}</span>
          <div className="ml-auto flex items-center gap-3">
            <span>Flowers: {hudFlowers}</span>
            <span className="inline-flex items-center gap-1 text-[#FDE047]">
              <Sparkles className="h-3 w-3" />
              Akshata: {hudAkshata}
            </span>
          </div>
        </div>
      </div>

      {/* Playfield Canvas */}
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden rounded-2xl border-2 border-[#D49A2A] bg-[#FFF5DF] shadow-xl transition-shadow ${
          hitFlashOverlay ? 'ring-4 ring-rose-500/75' : ''
        }`}
      >
        <canvas
          ref={canvasRef}
          className="block w-full cursor-grab touch-none select-none active:cursor-grabbing"
          style={{ touchAction: 'none' }}
          aria-label="Phool and Akshata game playfield"
        />

        {/* Subtle fading edge flash on obstacle hit */}
        {hitFlashOverlay && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-rose-600/20"
          />
        )}

        {/* Brief Controls Helper Hint */}
        {showControlsHint && (
          <div className="pointer-events-none absolute inset-x-4 bottom-20 flex justify-center">
            <div className="rounded-full border border-[#FACC15]/70 bg-[#53111E]/90 px-4 py-1.5 text-center text-xs font-semibold text-[#FEF08A] shadow-lg backdrop-blur-xs">
              Drag on screen (Mobile) &middot; Use ← → or A / D (Desktop)
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
