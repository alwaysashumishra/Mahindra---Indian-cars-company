import { useMouseParallax } from '../../hooks/useMouseParallax';

export function VehicleStudio3D() {
  const parallax = useMouseParallax(0.06);

  return (
    <section
      id="experience-3d"
      className="relative w-full overflow-hidden bg-[#08090b] pt-14 pb-6 sm:pt-20 sm:pb-8 md:pt-28 md:pb-12"
    >
      {/* Matching Minimal Editorial Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 mb-6 sm:mb-10">
        <div className="flex items-center gap-3 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.32em] text-white/55">
          <span className="h-[1px] w-6 sm:w-7 bg-[#d91e2a]" />
          Complete Fleet
        </div>
        <h2 className="mt-2.5 sm:mt-3 font-display text-[clamp(2.4rem,6.8vw,5.4rem)] font-bold uppercase leading-[0.88] tracking-tight text-white">
          All Icons. One Legacy.
        </h2>
      </div>

      {/* Full-Bleed Group Lineup Image — aspect ratio on mobile keeps ALL 7 SUVs visible */}
      <div className="relative w-full aspect-[16/9] sm:aspect-auto sm:h-[54vh] lg:h-[64vh] min-h-[220px] sm:min-h-[360px] max-h-[680px] overflow-hidden bg-[#08090b]">
        <div
          className="h-full w-full will-change-transform transition-transform duration-150 ease-out"
          style={{
            transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -5}px, 0) scale(1.035)`,
          }}
        >
          <img
            src="/images/mahindra-fleet.jpg"
            alt="Complete Mahindra SUV fleet lined up together"
            className="car-gloss h-full w-full object-cover object-[50%_88%] sm:object-[50%_80%] select-none"
            draggable={false}
          />
        </div>

        {/* Seamless Multi-Edge Blends into #08090b */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-14 sm:h-28 bg-gradient-to-b from-[#08090b] via-[#08090b]/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-36 bg-gradient-to-t from-[#08090b] via-[#08090b]/60 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 md:w-36 bg-gradient-to-r from-[#08090b] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 md:w-36 bg-gradient-to-l from-[#08090b] to-transparent" />
      </div>
    </section>
  );
}
