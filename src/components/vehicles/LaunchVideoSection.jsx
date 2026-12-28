import { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function LaunchVideoSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(!prefersReduced);

  // Auto-play silently when scrolled into view, pause when off-screen
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReduced]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = true;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="launch-video"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#08090b] pt-14 sm:pt-20 md:pt-28"
    >
      {/* Matching Editorial Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 mb-7 sm:mb-10">
        <div className="flex items-center gap-3 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.32em] text-white/55">
          <span className="h-[1px] w-6 sm:w-7 bg-[#d91e2a]" />
          Premiere Reveal
        </div>
        <h2 className="mt-2.5 sm:mt-3 font-display text-[clamp(2.4rem,7vw,5.4rem)] font-bold uppercase leading-[0.88] tracking-tight text-white">
          New Launch
        </h2>
      </div>

      {/* Full-Bleed Silent HD Launch Video */}
      <div className="relative w-full aspect-[16/10] sm:aspect-auto sm:h-[64vh] lg:h-[78vh] min-h-[240px] sm:min-h-[420px] max-h-[820px] overflow-hidden bg-[#050608]">
        <video
          ref={videoRef}
          src="/videos/launch-reveal.mp4"
          autoPlay={!prefersReduced}
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center origin-[50%_35%] scale-[1.12] sm:scale-[1.14] contrast-[1.08] saturate-[1.1] brightness-[1.03] will-change-transform"
        />

        {/* Seamless edge blending into adjacent dark sections */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 sm:h-28 bg-gradient-to-b from-[#08090b] via-[#08090b]/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-36 bg-gradient-to-t from-[#08090b] via-[#08090b]/65 to-transparent" />

        {/* Minimal Play/Pause Control */}
        <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-10 z-20">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-md text-white/85 hover:text-white hover:border-white/50 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause size={15} strokeWidth={1.8} /> : <Play size={15} strokeWidth={1.8} className="translate-x-[1px]" />}
          </button>
        </div>
      </div>
    </section>
  );
}
