import { useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { VEHICLES } from '../../data/vehicles';
import { useVehicleStore } from '../../store/useVehicleStore';

export function VehicleSelector() {
  const { activeIndex, setActiveIndex, prevVehicle, nextVehicle } = useVehicleStore();
  const scrollRef = useRef(null);
  const itemRefs = useRef([]);

  // Keep active thumbnail smoothly centered inside the horizontal strip
  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex];
    const container = scrollRef.current;
    if (!activeEl || !container) return;

    const targetLeft = activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, [activeIndex]);

  return (
    <div className="relative z-30 w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 pb-5 md:pb-7">
      <div className="flex items-center justify-between gap-3 md:gap-6">
        {/* Prev Arrow */}
        <button
          type="button"
          onClick={prevVehicle}
          aria-label="Previous vehicle"
          className="group shrink-0 inline-flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 backdrop-blur-md text-white/75 hover:text-white hover:border-white/45 transition-all duration-300 cursor-pointer"
        >
          <ChevronLeft
            size={18}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
        </button>

        {/* Scrollable Thumbnail Track */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex flex-1 items-center gap-2 sm:gap-3 overflow-x-auto py-1.5 px-1 snap-x snap-mandatory justify-start xl:justify-center"
        >
          {VEHICLES.map((vehicle, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={vehicle.id}
                ref={(el) => (itemRefs.current[index] = el)}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative shrink-0 snap-center overflow-hidden transition-all duration-400 cursor-pointer text-left ${
                  isActive
                    ? 'w-[122px] sm:w-[138px] md:w-[146px] opacity-100'
                    : 'w-[92px] sm:w-[108px] md:w-[114px] opacity-50 hover:opacity-85'
                }`}
                aria-label={`Select ${vehicle.name}`}
                aria-pressed={isActive}
              >
                <div className="relative h-11 sm:h-12 md:h-[52px] w-full overflow-hidden bg-[#0e1014]">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    className={`h-full w-full object-cover object-[50%_70%] transition-transform duration-500 ${
                      isActive ? 'scale-105' : 'group-hover:scale-105 grayscale-[40%]'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isActive
                        ? 'bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100'
                        : 'bg-black/35 group-hover:bg-black/15'
                    }`}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="active-thumb-bar"
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{ backgroundColor: vehicle.accentColor }}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </div>

                <div className="mt-1.5 flex items-center justify-center px-0.5">
                  <span
                    className={`whitespace-nowrap text-[8.5px] sm:text-[9.5px] font-medium uppercase tracking-[0.11em] transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                    }`}
                  >
                    {vehicle.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Next Arrow */}
        <button
          type="button"
          onClick={nextVehicle}
          aria-label="Next vehicle"
          className="group shrink-0 inline-flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 backdrop-blur-md text-white/75 hover:text-white hover:border-white/45 transition-all duration-300 cursor-pointer"
        >
          <ChevronRight
            size={18}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
}
