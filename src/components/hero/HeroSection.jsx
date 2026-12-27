import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { VEHICLES } from '../../data/vehicles';
import { useVehicleStore } from '../../store/useVehicleStore';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function HeroSection() {
  const { activeIndex, direction, prevVehicle, nextVehicle, isTestDriveOpen } = useVehicleStore();
  const vehicle = VEHICLES[activeIndex];
  const parallax = useMouseParallax(0.065);
  const prefersReduced = useReducedMotion();

  const heroRef = useRef(null);
  const introTitleRef = useRef(null);

  // Cinematic initial entrance with GSAP
  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        introTitleRef.current,
        { y: 42, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.15, ease: 'power3.out', delay: 0.15 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  // Auto-cycle hero vehicles cinematically on the landing page
  useEffect(() => {
    if (prefersReduced || isTestDriveOpen) return;

    const timer = setInterval(() => {
      if (!document.hidden) {
        nextVehicle();
      }
    }, 5500);

    return () => clearInterval(timer);
  }, [activeIndex, isTestDriveOpen, nextVehicle, prefersReduced]);

  // Keyboard navigation across vehicles
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') nextVehicle();
      if (e.key === 'ArrowLeft') prevVehicle();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextVehicle, prevVehicle]);

  // Update dynamic CSS accent custom property
  useEffect(() => {
    document.documentElement.style.setProperty('--dynamic-accent', vehicle.accentColor);
  }, [vehicle.accentColor]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex h-[100dvh] min-h-[680px] w-full flex-col justify-between overflow-hidden bg-[#08090b]"
    >
      {/* Layer 1: Background Photographic Environment + Vehicle */}
      <AnimatePresence mode="sync" custom={direction}>
        <motion.div
          key={vehicle.id}
          custom={direction}
          initial={{
            opacity: 0,
            scale: 1.07,
            x: direction > 0 ? 48 : -48,
          }}
          animate={{
            opacity: 1,
            scale: 1.02,
            x: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.985,
            x: direction > 0 ? -42 : 42,
          }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <div
            className="h-full w-full will-change-transform transition-transform duration-150 ease-out"
            style={{
              transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -8}px, 0) scale(1.045)`,
            }}
          >
            <img
              src={vehicle.image}
              alt={`Mahindra ${vehicle.name}`}
              className="car-gloss h-full w-full object-cover object-[50%_62%] select-none"
              draggable={false}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Layer 1.5: Showroom Specular Rim Light & Moving Gloss Sweep on Car Body */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[8] mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse 46% 32% at 50% 60%, rgba(235, 244, 255, 0.2) 0%, rgba(210, 224, 240, 0.06) 52%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[10%] top-[36%] z-[9] overflow-hidden mix-blend-screen"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 58% 72% at 50% 62%, #000 35%, transparent 82%)',
          maskImage:
            'radial-gradient(ellipse 58% 72% at 50% 62%, #000 35%, transparent 82%)',
        }}
      >
        <div
          className="car-shine-sweep h-full w-[38%]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(235,244,255,0.22) 48%, rgba(255,255,255,0.34) 50%, rgba(235,244,255,0.12) 55%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* Layer 2: Dynamic Atmospheric Color Wash & Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-all duration-700"
        style={{ background: vehicle.ambientBg, opacity: 0.34 }}
      />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#08090b]/78 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[16] h-[30vh] bg-gradient-to-t from-[#08090b] via-[#08090b]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#08090b]/65 via-transparent to-[#08090b]/65" />

      {/* Layer 3: Drifting Volumetric Fog Layers */}
      <div
        className="fog-layer-1 pointer-events-none absolute -bottom-12 left-[-15%] right-[-15%] z-10 h-[44vh]"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 70%, ${vehicle.fogTint} 0%, transparent 72%)`,
          filter: 'blur(36px)',
        }}
      />
      <div
        className="fog-layer-2 pointer-events-none absolute top-[18%] left-[-10%] right-[-10%] z-10 h-[36vh]"
        style={{
          background: `radial-gradient(ellipse 55% 45% at 45% 50%, ${vehicle.fogTint} 0%, transparent 74%)`,
          filter: 'blur(42px)',
          opacity: 0.7,
        }}
      />

      {/* Film grain overlay */}
      <div className="cinema-grain absolute inset-0 z-10" />

      {/* Layer 4: Oversized Metallic Typography Behind Vehicle Horizon */}
      <div
        ref={introTitleRef}
        className="pointer-events-none absolute inset-x-0 top-[14vh] sm:top-[13vh] md:top-[12vh] z-20 flex flex-col items-center justify-center px-4 text-center will-change-transform"
        style={{
          transform: `translate3d(${parallax.x * 20}px, ${parallax.y * 10}px, 0)`,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${vehicle.id}-title`}
            initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <span className="mb-2 inline-flex items-center gap-3 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.38em] text-white/65">
              <span
                className="h-[1px] w-6 sm:w-8 transition-colors duration-500"
                style={{ backgroundColor: vehicle.accentColor }}
              />
              {vehicle.subtitle}
              <span
                className="h-[1px] w-6 sm:w-8 transition-colors duration-500"
                style={{ backgroundColor: vehicle.accentColor }}
              />
            </span>

            <h1 className="metallic-type font-display text-[clamp(4.4rem,15.5vw,14.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.02em] select-none mix-blend-screen">
              {vehicle.displayTitle}
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Spacer for transparent fixed navbar */}
      <div className="h-20 shrink-0" aria-hidden="true" />
    </section>
  );
}
