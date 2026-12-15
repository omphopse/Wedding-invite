import type {
  FallingObject,
  FloatingText,
  FlowerVariant,
  Particle,
} from './types';

/**
 * Draws the subtle, festive Maharashtrian wedding mandap backdrop on the canvas.
 * Kept airy & soft in the central playfield so falling objects stay crisp and legible.
 */
export function drawWeddingBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number
): void {
  // Soft festive sunset-to-ivory sky gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#FFF5DF');
  bgGrad.addColorStop(0.35, '#FFEBD0');
  bgGrad.addColorStop(0.7, '#FDE3EC');
  bgGrad.addColorStop(1, '#FFF3DB');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Warm ambient mandap glow behind top center
  const sunGlow = ctx.createRadialGradient(w * 0.5, h * 0.18, 12, w * 0.5, h * 0.2, w * 0.65);
  sunGlow.addColorStop(0, 'rgba(255, 214, 120, 0.38)');
  sunGlow.addColorStop(0.55, 'rgba(249, 168, 212, 0.14)');
  sunGlow.addColorStop(1, 'rgba(255, 245, 223, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h);

  // Subtle decorative rangoli mandala watermark near lower center
  ctx.save();
  ctx.translate(w * 0.5, h * 0.66);
  ctx.rotate(timeSec * 0.04);
  const rangoliR = Math.min(w, h) * 0.24;
  ctx.strokeStyle = 'rgba(182, 138, 53, 0.14)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(0, 0, rangoliR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(147, 51, 234, 0.08)';
  ctx.beginPath();
  ctx.arc(0, 0, rangoliR * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  const petals = 12;
  for (let i = 0; i < petals; i++) {
    const a = (i * Math.PI * 2) / petals;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -rangoliR * 0.28);
    ctx.quadraticCurveTo(rangoliR * 0.16, -rangoliR * 0.65, 0, -rangoliR * 0.96);
    ctx.quadraticCurveTo(-rangoliR * 0.16, -rangoliR * 0.65, 0, -rangoliR * 0.28);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.055)' : 'rgba(219, 39, 119, 0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(182, 138, 53, 0.14)';
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Soft Mandap side pillars (kept narrow so they never block gameplay)
  const pillarW = Math.max(12, Math.min(20, w * 0.04));
  const drawPillar = (px: number) => {
    const grad = ctx.createLinearGradient(px, 0, px + pillarW, 0);
    grad.addColorStop(0, '#53111E');
    grad.addColorStop(0.5, '#7A1C33');
    grad.addColorStop(1, '#430D17');
    ctx.fillStyle = grad;
    ctx.fillRect(px, 0, pillarW, h);

    // Gold vertical trim
    ctx.fillStyle = 'rgba(212, 178, 106, 0.7)';
    ctx.fillRect(px + 2, 0, 1.5, h);
    ctx.fillRect(px + pillarW - 3.5, 0, 1.5, h);

    // Spiral marigold garland wrapping gently down the pillar
    const steps = Math.floor(h / 42);
    for (let i = 1; i < steps; i++) {
      const gy = i * 42;
      ctx.beginPath();
      ctx.arc(px + pillarW * 0.5, gy, pillarW * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#FF8A00' : '#FACC15';
      ctx.fill();
    }
  };
  drawPillar(0);
  drawPillar(w - pillarW);

  // Draped festive marigold toran along the very top
  const swags = Math.max(4, Math.floor((w - pillarW * 2) / 68));
  const usableW = w - pillarW * 2;
  const swagW = usableW / swags;
  const sway = Math.sin(timeSec * 1.8) * 1.6;

  for (let s = 0; s < swags; s++) {
    const x0 = pillarW + s * swagW;
    const x1 = x0 + swagW;
    const midX = (x0 + x1) * 0.5;
    const sagY = 18 + sway * (s % 2 === 0 ? 1 : -1);

    // Garland beads along quadratic curve
    const count = 7;
    for (let k = 0; k <= count; k++) {
      const t = k / count;
      const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * midX + t * t * x1;
      const by = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * sagY + t * t * 4;
      ctx.beginPath();
      ctx.arc(bx, by, k === 3 || k === 4 ? 5.2 : 4.2, 0, Math.PI * 2);
      ctx.fillStyle = k % 2 === 0 ? '#FB923C' : '#FACC15';
      ctx.fill();
      ctx.strokeStyle = '#C2410C';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }

    // Small mango leaf accent at swag join
    if (s > 0) {
      ctx.beginPath();
      ctx.ellipse(x0, 10, 3.2, 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#2F6F3E';
      ctx.fill();
    }
  }

  // Subtle floor runner carpet strip at very bottom
  const floorH = 14;
  const floorGrad = ctx.createLinearGradient(0, h - floorH, 0, h);
  floorGrad.addColorStop(0, 'rgba(109, 27, 43, 0.85)');
  floorGrad.addColorStop(1, 'rgba(72, 12, 24, 0.95)');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(pillarW, h - floorH, usableW, floorH);
  ctx.fillStyle = 'rgba(212, 178, 106, 0.75)';
  ctx.fillRect(pillarW, h - floorH, usableW, 2);
}

/**
 * Draws an illustrated 2D Indian wedding flower (marigold, rose, or hibiscus).
 */
export function drawIllustratedFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  variant: FlowerVariant
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  // Soft drop glow for contrast
  ctx.shadowColor = 'rgba(83, 17, 30, 0.22)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;

  if (variant === 'marigold') {
    // Outer saffron-orange ruffled ring
    const outerCount = 12;
    for (let i = 0; i < outerCount; i++) {
      const a = (i * Math.PI * 2) / outerCount;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, -radius * 0.56, radius * 0.3, radius * 0.44, 0, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#FF7A00' : '#FF9914';
      ctx.fill();
      ctx.restore();
    }
    ctx.shadowBlur = 0;
    // Middle bright yellow petals
    const innerCount = 8;
    for (let i = 0; i < innerCount; i++) {
      const a = (i * Math.PI * 2) / innerCount + 0.2;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, -radius * 0.34, radius * 0.22, radius * 0.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FACC15';
      ctx.fill();
      ctx.restore();
    }
    // Golden center
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.26, 0, Math.PI * 2);
    ctx.fillStyle = '#EA580C';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2);
    ctx.fillStyle = '#FEF08A';
    ctx.fill();
  } else if (variant === 'rose') {
    // Soft green sepals peeking out
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + 0.3;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, -radius * 0.85, radius * 0.16, radius * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#2F6F3E';
      ctx.fill();
      ctx.restore();
    }

    // Outer magenta-rose petals
    const outer = 6;
    for (let i = 0; i < outer; i++) {
      const a = (i * Math.PI * 2) / outer;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.arc(0, -radius * 0.44, radius * 0.44, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#DB2777' : '#EC4899';
      ctx.fill();
      ctx.restore();
    }
    ctx.shadowBlur = 0;
    // Inner light pink swirls
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 + 0.4;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.arc(0, -radius * 0.24, radius * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = '#F472B6';
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = '#9D174D';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-radius * 0.05, -radius * 0.05, radius * 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#FBCFE8';
    ctx.fill();
  } else {
    // Festive Royal Pink / Crimson Lotus-Hibiscus blossom
    const count = 5;
    for (let i = 0; i < count; i++) {
      const a = (i * Math.PI * 2) / count;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        -radius * 0.55,
        -radius * 0.45,
        -radius * 0.4,
        -radius * 1.0,
        0,
        -radius * 0.96
      );
      ctx.bezierCurveTo(
        radius * 0.4,
        -radius * 1.0,
        radius * 0.55,
        -radius * 0.45,
        0,
        0
      );
      ctx.fillStyle = i % 2 === 0 ? '#E11D48' : '#F43F5E';
      ctx.fill();
      ctx.strokeStyle = '#FDA4AF';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    // Golden pollen dots
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * radius * 0.34, Math.sin(a) * radius * 0.34, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#FEF08A';
      ctx.fill();
    }
  }

  ctx.restore();
}

/**
 * Draws sacred Akshata (अक्षता) — auspicious turmeric-golden & kumkum-tinted rice grains with golden sparkles.
 */
export function drawAkshata(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  sparklePhase: number
): void {
  ctx.save();
  ctx.translate(x, y);

  // Shimmering golden aura
  const pulse = 1 + Math.sin(sparklePhase * 5.2) * 0.12;
  const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, radius * 1.45 * pulse);
  aura.addColorStop(0, 'rgba(254, 240, 138, 0.82)');
  aura.addColorStop(0.55, 'rgba(250, 204, 21, 0.35)');
  aura.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.45 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Cluster of plump rice grains (golden turmeric + auspicious kumkum crimson)
  ctx.save();
  ctx.rotate(rotation);
  const grains = [
    { gx: -5, gy: -4, angle: 0.4, color: '#FEF9C3', stroke: '#CA8A04' },
    { gx: 5, gy: -5, angle: -0.5, color: '#FDE047', stroke: '#A16207' },
    { gx: 0, gy: 0, angle: 0.15, color: '#FEF08A', stroke: '#B45309' },
    { gx: -6, gy: 5, angle: -0.35, color: '#FB7185', stroke: '#9F1239' },
    { gx: 6, gy: 4, angle: 0.65, color: '#FDE047', stroke: '#A16207' },
    { gx: 0, gy: 7, angle: -0.15, color: '#FFFBEB', stroke: '#D97706' },
    { gx: -1, gy: -7, angle: 0.85, color: '#F43F5E', stroke: '#881337' },
  ];

  for (const g of grains) {
    ctx.save();
    ctx.translate(g.gx * (radius / 18), g.gy * (radius / 18));
    ctx.rotate(g.angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 0.36, radius * 0.15, 0, 0, Math.PI * 2);
    ctx.fillStyle = g.color;
    ctx.fill();
    ctx.strokeStyle = g.stroke;
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Orbiting 4-point golden sparkles
  for (let i = 0; i < 3; i++) {
    const a = sparklePhase * 2.6 + (i * Math.PI * 2) / 3;
    const sx = Math.cos(a) * radius * 1.02;
    const sy = Math.sin(a) * radius * 1.02;
    const sSize = 3.2 + Math.sin(sparklePhase * 6 + i * 2) * 1.2;
    drawFourPointStar(ctx, sx, sy, sSize, '#FFFBEB', '#F59E0B');
  }

  ctx.restore();
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  fill: string,
  glow: string
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = fill;
  ctx.shadowColor = glow;
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(0, 0, size, 0);
  ctx.quadraticCurveTo(0, 0, 0, size);
  ctx.quadraticCurveTo(0, 0, -size, 0);
  ctx.quadraticCurveTo(0, 0, 0, -size);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a crisp dry leaf obstacle — clearly distinguishable from vibrant flowers & Akshata.
 */
export function drawDryLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  ctx.shadowColor = 'rgba(41, 20, 8, 0.25)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;

  // Curled dried leaf silhouette
  ctx.beginPath();
  ctx.moveTo(0, -radius * 1.05);
  ctx.bezierCurveTo(
    radius * 0.72,
    -radius * 0.65,
    radius * 0.78,
    radius * 0.35,
    0,
    radius * 0.85
  );
  ctx.bezierCurveTo(
    -radius * 0.78,
    radius * 0.35,
    -radius * 0.72,
    -radius * 0.65,
    0,
    -radius * 1.05
  );
  const leafGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
  leafGrad.addColorStop(0, '#A16207');
  leafGrad.addColorStop(0.55, '#78350F');
  leafGrad.addColorStop(1, '#451A03');
  ctx.fillStyle = leafGrad;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#3B1606';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Stem & central midrib + dry veins
  ctx.beginPath();
  ctx.moveTo(0, -radius * 0.9);
  ctx.lineTo(0, radius * 1.15);
  ctx.strokeStyle = '#3B1606';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.lineWidth = 0.9;
  for (const vy of [-0.45, -0.1, 0.25]) {
    ctx.beginPath();
    ctx.moveTo(0, radius * vy);
    ctx.lineTo(radius * 0.42, radius * (vy - 0.18));
    ctx.moveTo(0, radius * vy);
    ctx.lineTo(-radius * 0.42, radius * (vy - 0.18));
    ctx.stroke();
  }

  ctx.restore();
}

export function drawFallingObject(
  ctx: CanvasRenderingContext2D,
  obj: FallingObject
): void {
  if (obj.kind === 'flower') {
    drawIllustratedFlower(ctx, obj.x, obj.y, obj.radius, obj.rotation, obj.variant);
  } else if (obj.kind === 'akshata') {
    drawAkshata(ctx, obj.x, obj.y, obj.radius, obj.rotation, obj.sparklePhase);
  } else {
    drawDryLeaf(ctx, obj.x, obj.y, obj.radius, obj.rotation);
  }
}

/**
 * Draws the decorated traditional Indian wedding basket (pardi / tokri).
 */
export function drawWeddingBasket(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  width: number,
  height: number,
  tiltRad: number,
  hitFlash: number,
  blessGlow: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tiltRad);

  const halfW = width * 0.5;
  const halfH = height * 0.5;

  // Celebratory golden glow when catching Akshata/blessing
  if (blessGlow > 0.01) {
    const glowGrad = ctx.createRadialGradient(0, -4, 6, 0, 0, halfW * 1.25);
    glowGrad.addColorStop(0, `rgba(250, 204, 21, ${0.42 * blessGlow})`);
    glowGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(0, 0, halfW * 1.25, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft floor shadow beneath basket
  ctx.fillStyle = 'rgba(59, 9, 19, 0.18)';
  ctx.beginPath();
  ctx.ellipse(0, halfH + 5, halfW * 0.72, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Inner dark shadow inside basket opening
  ctx.beginPath();
  ctx.ellipse(0, -halfH + 4, halfW * 0.94, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#4A180D';
  ctx.fill();

  // Woven bamboo basket body (trapezoid with curved bottom)
  ctx.beginPath();
  ctx.moveTo(-halfW, -halfH + 4);
  ctx.lineTo(halfW, -halfH + 4);
  ctx.quadraticCurveTo(halfW * 0.86, halfH + 2, halfW * 0.62, halfH);
  ctx.lineTo(-halfW * 0.62, halfH);
  ctx.quadraticCurveTo(-halfW * 0.86, halfH + 2, -halfW, -halfH + 4);
  ctx.closePath();

  const bodyGrad = ctx.createLinearGradient(-halfW, 0, halfW, 0);
  if (hitFlash > 0.05) {
    bodyGrad.addColorStop(0, '#B91C1C');
    bodyGrad.addColorStop(0.5, '#EF4444');
    bodyGrad.addColorStop(1, '#991B1B');
  } else {
    bodyGrad.addColorStop(0, '#B47B2B');
    bodyGrad.addColorStop(0.5, '#E3B45C');
    bodyGrad.addColorStop(1, '#9B651D');
  }
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = '#6E420E';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Subtle woven diamond lattice clipped to basket body
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(92, 52, 12, 0.34)';
  ctx.lineWidth = 1.1;
  for (let x = -halfW - 20; x <= halfW + 20; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, -halfH);
    ctx.lineTo(x + 22, halfH + 4);
    ctx.moveTo(x + 22, -halfH);
    ctx.lineTo(x, halfH + 4);
    ctx.stroke();
  }
  ctx.restore();

  // Royal maroon & gold Paithani silk band draped below rim
  ctx.beginPath();
  ctx.moveTo(-halfW * 0.96, -halfH + 7);
  ctx.lineTo(halfW * 0.96, -halfH + 7);
  ctx.lineTo(halfW * 0.9, -halfH + 19);
  ctx.quadraticCurveTo(0, -halfH + 24, -halfW * 0.9, -halfH + 19);
  ctx.closePath();
  ctx.fillStyle = '#6D132B';
  ctx.fill();
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Golden zari scalloped trim dots on silk band
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.arc(i * (halfW * 0.23), -halfH + 14.5, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = '#FDE047';
    ctx.fill();
  }

  // Thick braided golden-bamboo top rim
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(-halfW - 3, -halfH - 1, width + 6, 9, 4.5);
  } else {
    ctx.rect(-halfW - 3, -halfH - 1, width + 6, 9);
  }
  const rimGrad = ctx.createLinearGradient(0, -halfH - 1, 0, -halfH + 8);
  rimGrad.addColorStop(0, '#FDE047');
  rimGrad.addColorStop(0.5, '#D49A2A');
  rimGrad.addColorStop(1, '#855812');
  ctx.fillStyle = rimGrad;
  ctx.fill();
  ctx.strokeStyle = '#6E420E';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Small marigold blossoms + mango leaves tucked at left & right rim corners
  for (const side of [-1, 1]) {
    const fx = side * (halfW - 6);
    const fy = -halfH + 3;
    ctx.beginPath();
    ctx.ellipse(fx + side * 4, fy - 4, 3, 6.5, side * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#2F6F3E';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(fx, fy, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FF7A00';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FEF08A';
    ctx.fill();
  }

  ctx.restore();
}

export function drawParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[]
): void {
  for (const p of particles) {
    if (p.alpha <= 0.01) continue;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);

    if (p.shape === 'star') {
      drawFourPointStar(ctx, 0, 0, p.size, p.color, p.color);
    } else if (p.shape === 'petal') {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.9, p.size * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.restore();
  }
}

export function drawFloatingTexts(
  ctx: CanvasRenderingContext2D,
  texts: FloatingText[]
): void {
  for (const ft of texts) {
    if (ft.alpha <= 0.01) continue;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, ft.alpha));
    ctx.translate(ft.x, ft.y);
    ctx.scale(ft.scale, ft.scale);
    ctx.font = '800 20px "Baloo 2", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = ft.strokeColor;
    ctx.strokeText(ft.text, 0, 0);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, 0, 0);
    if (ft.subText) {
      ctx.font = '700 11px "Baloo 2", system-ui, sans-serif';
      ctx.lineWidth = 3;
      ctx.strokeText(ft.subText, 0, 17);
      ctx.fillText(ft.subText, 0, 17);
    }
    ctx.restore();
  }
}
