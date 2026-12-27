import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Generates an organic multi-lobed turbulent cloud sprite on an offscreen canvas
 * so dust puffs look like real billowing smoke/grit rather than smooth circles.
 */
function createCloudSprite(rgb, brightnessShift = 0, seedOffset = 0) {
  const size = 220;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;

  const [r, g, b] = rgb.split(',').map((n) => Math.max(0, Math.min(255, Number(n.trim()) + brightnessShift)));

  // Layered overlapping soft lobes mimic turbulent fractal billow
  const lobes = 9;
  for (let i = 0; i < lobes; i++) {
    const angle = ((i / lobes) * Math.PI * 2) + seedOffset * 1.7 + Math.sin(i * 2.4 + seedOffset) * 0.45;
    const dist = i === 0 ? 0 : size * (0.08 + ((i * 37 + seedOffset * 13) % 100) / 520);
    const lx = half + Math.cos(angle) * dist;
    const ly = half + Math.sin(angle) * dist * 0.78;
    const radius = size * (0.24 + ((i * 19 + seedOffset * 7) % 100) / 480);

    const grad = ctx.createRadialGradient(lx, ly, 0, lx, ly, radius);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.24)`);
    grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.11)`);
    grad.addColorStop(0.76, `rgba(${r}, ${g}, ${b}, 0.03)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(lx, ly, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}

/**
 * Photorealistic tire dust, volumetric wake & fine flying grit particles
 * emerging from the vehicle's front and rear wheel contact zones.
 */
export function TireDustCanvas({ dustColor = '196, 206, 218', intensity = 1, activeKey }) {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 4 distinct volumetric cloud sprites (2 lighter highlight puffs + 2 deeper shadow puffs)
    const sprites = [
      createCloudSprite(dustColor, 18, 1),
      createCloudSprite(dustColor, 6, 2),
      createCloudSprite(dustColor, -18, 3),
      createCloudSprite(dustColor, -34, 4),
    ];

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const pickEmitter = () => {
      const roll = Math.random();
      if (roll < 0.43) {
        // Rear / left tire contact patch
        return {
          x: width * (0.29 + Math.random() * 0.095),
          y: height * (0.76 + Math.random() * 0.048),
          dir: -1,
          speedScale: 1.05,
        };
      }
      if (roll < 0.86) {
        // Front / right tire contact patch
        return {
          x: width * (0.585 + Math.random() * 0.1),
          y: height * (0.768 + Math.random() * 0.048),
          dir: 1,
          speedScale: 1,
        };
      }
      // Subtle underbody wake swirling between axles
      return {
        x: width * (0.41 + Math.random() * 0.18),
        y: height * (0.785 + Math.random() * 0.036),
        dir: Math.random() > 0.5 ? 1 : -1,
        speedScale: 0.72,
      };
    };

    // Create volumetric cloud puff
    const createCloud = (isInitial = false) => {
      const e = pickEmitter();
      const maxLife = 3.0 + Math.random() * 3.6;
      const life = isInitial ? Math.random() * maxLife : 0;
      const isCompactCore = Math.random() < 0.35;
      const baseSize = isCompactCore
        ? (width < 640 ? 68 : 105) + Math.random() * 75
        : (width < 640 ? 115 : 185) + Math.random() * 175;

      // Advance position naturally if initializing mid-life
      const ageSec = life;
      const initialVx = e.dir * (38 + Math.random() * 68) * e.speedScale;
      const initialVy = -(10 + Math.random() * 24) * (isCompactCore ? 0.65 : 1);

      return {
        x: e.x + (isInitial ? initialVx * ageSec * 0.58 : 0),
        y: e.y + (isInitial ? initialVy * ageSec * 0.58 : 0),
        vx: initialVx,
        vy: initialVy,
        drag: 0.985 - Math.random() * 0.01,
        size: baseSize + (isInitial ? ageSec * 28 : 0),
        grow: (isCompactCore ? 26 : 38) + Math.random() * 28,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: e.dir * (0.08 + Math.random() * 0.18),
        alpha: (isCompactCore ? 0.42 : 0.28 + Math.random() * 0.24) * intensity,
        sprite: sprites[Math.floor(Math.random() * sprites.length)],
        isHighlight: Math.random() < 0.55,
        life,
        maxLife,
        seed: Math.random() * Math.PI * 2,
      };
    };

    // Tiny kicked-up grit / dirt flecks close to the tires
    const createGrit = (isInitial = false) => {
      const e = pickEmitter();
      const maxLife = 0.7 + Math.random() * 0.9;
      const life = isInitial ? Math.random() * maxLife : 0;
      return {
        x: e.x,
        y: e.y,
        vx: e.dir * (65 + Math.random() * 130),
        vy: -(18 + Math.random() * 52),
        gravity: 95 + Math.random() * 45,
        radius: 0.8 + Math.random() * 1.5,
        alpha: (0.28 + Math.random() * 0.35) * intensity,
        life,
        maxLife,
      };
    };

    const cloudCount = Math.min(72, Math.max(44, Math.floor((window.innerWidth || 1280) / 20)));
    const gritCount = Math.min(28, Math.max(14, Math.floor((window.innerWidth || 1280) / 56)));
    const clouds = Array.from({ length: cloudCount }, () => createCloud(true));
    const grits = Array.from({ length: gritCount }, () => createGrit(true));

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Soft ground-level contact haze band tying dust into the road surface
      const hazeGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.82,
        width * 0.04,
        width * 0.5,
        height * 0.82,
        width * 0.44
      );
      hazeGrad.addColorStop(0, `rgba(${dustColor}, ${0.14 * intensity})`);
      hazeGrad.addColorStop(0.55, `rgba(${dustColor}, ${0.06 * intensity})`);
      hazeGrad.addColorStop(1, `rgba(${dustColor}, 0)`);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = hazeGrad;
      ctx.fillRect(0, height * 0.62, width, height * 0.38);

      // Render deeper shadow/body dust puffs first (normal blending for real thickness)
      for (let i = 0; i < clouds.length; i++) {
        const p = clouds[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          clouds[i] = createCloud(false);
          continue;
        }

        const t = p.life / p.maxLife;
        // Air drag slows fast initial tire burst into drifting cloud wake
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy *= Math.pow(0.992, dt * 60);

        const curlX = Math.sin(now * 0.00075 + p.seed + t * 2.5) * 18;
        const curlY = Math.cos(now * 0.0006 + p.seed) * 5;
        p.x += (p.vx + curlX) * dt;
        p.y += (p.vy + curlY) * dt;
        p.size += p.grow * dt * (1 - t * 0.45);
        p.rotation += p.rotSpeed * dt;

        // Crisp emergence, smooth slow atmospheric fade
        const fade = t < 0.14 ? t / 0.14 : Math.pow(1 - (t - 0.14) / 0.86, 1.5);
        const finalAlpha = Math.max(0, p.alpha * fade);

        ctx.globalCompositeOperation = p.isHighlight ? 'screen' : 'source-over';
        ctx.globalAlpha = p.isHighlight ? finalAlpha * 0.72 : finalAlpha * 0.58;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        // Slightly flatten vertically so dust hugs perspective ground plane
        ctx.drawImage(p.sprite, -p.size / 2, -p.size * 0.34, p.size, p.size * 0.68);
        ctx.restore();
      }

      // Render tiny kicked-up grit / gravel flecks right near tire base
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = `rgb(${dustColor})`;
      for (let i = 0; i < grits.length; i++) {
        const g = grits[i];
        g.life += dt;
        if (g.life >= g.maxLife) {
          grits[i] = createGrit(false);
          continue;
        }
        const t = g.life / g.maxLife;
        g.vy += g.gravity * dt;
        g.x += g.vx * dt;
        g.y += g.vy * dt;

        ctx.globalAlpha = Math.max(0, g.alpha * (1 - t));
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [dustColor, intensity, activeKey, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
    />
  );
}

