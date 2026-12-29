import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Full-screen opening preloader featuring the authentic Mahindra Twin Peaks
 * emblem forging out of dark obsidian with an ambient particle canvas,
 * radial metallic ring, racing-red progress bar, and crisp chrome shine sweep.
 */
export function MahindraPreloader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  // Progress driver (smooth cinematic ~2.4s load, instant skip for reduced motion)
  useEffect(() => {
    if (prefersReduced) {
      const done = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 150);
      return () => clearTimeout(done);
    }

    const start = performance.now();
    const duration = 2350;
    let rafId;

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out cubic curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 420);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, onComplete]);

  // Ambient metallic particle forge canvas
  useEffect(() => {
    if (!visible || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = () => width / 2;
    const cy = () => height / 2;

    const particles = Array.from({ length: 58 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 120 + Math.random() * Math.max(width, height) * 0.45;
      return {
        angle,
        dist,
        speed: 0.4 + Math.random() * 0.8,
        size: 0.7 + Math.random() * 1.6,
        isRed: Math.random() < 0.16,
        alpha: 0.25 + Math.random() * 0.55,
      };
    });

    let rafId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.dist -= p.speed * 1.35;
        p.angle += 0.0022 * p.speed;

        if (p.dist < 42) {
          p.dist = 180 + Math.random() * Math.max(width, height) * 0.35;
          p.angle = Math.random() * Math.PI * 2;
        }

        const x = cx() + Math.cos(p.angle) * p.dist;
        const y = cy() + Math.sin(p.angle) * p.dist;
        const fade = Math.min(1, (p.dist - 42) / 140);

        ctx.globalAlpha = p.alpha * fade;
        ctx.fillStyle = p.isRed ? '#e11d2a' : '#dce4f0';
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Mahindra experience"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#000000] select-none"
        >
          {/* Canvas Metallic Sparks converging toward the logo */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Subtle Dark-Contrast Rim Glow Behind Emblem */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [0.9, 1.08, 1], opacity: [0.1, 0.22, 0.14] }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-[280px] w-[280px] sm:h-[360px] sm:w-[360px] rounded-full blur-[100px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 50%, transparent 72%)',
            }}
          />

          {/* Center Forged Emblem Container */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Twin Peaks Logo Forming Out of Darkness */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, filter: 'blur(12px) brightness(0.4)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px) brightness(1.12)' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-20 sm:h-24 md:h-28 w-auto flex items-center justify-center"
            >
              <img
                src="/images/mahindra-logo.png"
                alt="Mahindra"
                draggable={false}
                className="h-full w-auto object-contain drop-shadow-[0_0_28px_rgba(255,255,255,0.28)]"
              />

              {/* Crisp Animated Chrome Light-Sweep Clipped Directly to the Emblem */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  WebkitMaskImage: "url('/images/mahindra-logo.png')",
                  maskImage: "url('/images/mahindra-logo.png')",
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              >
                <motion.div
                  initial={{ x: '-140%' }}
                  animate={{ x: '240%' }}
                  transition={{
                    delay: 0.55,
                    duration: 1.15,
                    ease: [0.22, 1, 0.36, 1],
                    repeat: Infinity,
                    repeatDelay: 0.9,
                  }}
                  className="h-full w-1/2 skew-x-[-22deg]"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0) 100%)',
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Minimal Bottom Hairline Loader Counter */}
          <div className="absolute bottom-12 sm:bottom-14 left-1/2 -translate-x-1/2 z-10 flex w-48 sm:w-56 flex-col items-center gap-3">
            <div className="h-[1.5px] w-full overflow-hidden rounded-full bg-white/12">
              <div
                className="h-full rounded-full transition-all duration-75"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #d91e2a 0%, #ffffff 100%)',
                  boxShadow: '0 0 12px rgba(217,30,42,0.75)',
                }}
              />
            </div>
            <div className="flex w-full items-center justify-between text-[9.5px] font-medium uppercase tracking-[0.28em] text-white/45 tabular-nums">
              <span>Loading</span>
              <span className="text-white/80">{String(progress).padStart(3, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
