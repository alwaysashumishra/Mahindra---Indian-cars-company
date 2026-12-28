import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode } from 'swiper/modules';
import { ArrowLeft, ArrowRight, ArrowUpRight, Zap } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import { VEHICLES } from '../../data/vehicles';
import { useVehicleStore } from '../../store/useVehicleStore';

const FILTERS = ['ALL', 'OFF-ROAD', 'FLAGSHIP SUV', 'ELECTRIC', 'COMPACT SUV', 'UTILITY SUV'];

export function LineupShowcase() {
  const { activeFilter, setActiveFilter, setActiveById, activeIndex } = useVehicleStore();
  const navigate = useNavigate();
  const activeVehicle = VEHICLES[activeIndex];
  const [progress, setProgress] = useState(0);

  const filteredVehicles =
    activeFilter === 'ALL'
      ? VEHICLES
      : VEHICLES.filter((v) =>
          activeFilter === 'ELECTRIC' ? v.powertrain === 'EV' : v.category === activeFilter
        );

  const handleSelect = (id) => {
    setActiveById(id);
    navigate(`/models/${id}`);
  };

  return (
    <section
      id="showcase"
      className="relative w-full overflow-hidden bg-[#08090b] py-16 sm:py-24 md:py-32"
    >
      {/* Subtle Ambient Accent Glow Behind Header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[320px] w-[720px] rounded-full blur-[130px] opacity-15"
        style={{ backgroundColor: activeVehicle.accentColor }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Heading + Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em] text-white/55">
              <span
                className="h-[1px] w-7 transition-colors duration-500"
                style={{ backgroundColor: activeVehicle.accentColor }}
              />
              Complete Fleet · {String(filteredVehicles.length).padStart(2, '0')} Icons
            </div>
            <h2 className="mt-3 font-display text-[clamp(3rem,6.8vw,5.8rem)] font-bold uppercase leading-[0.86] tracking-tight text-white">
              The Lineup
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="lineup-prev group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md text-white/75 hover:border-white/55 hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
              aria-label="Previous slide"
            >
              <ArrowLeft size={17} strokeWidth={1.7} className="transition-transform group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              className="lineup-next group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md text-white/75 hover:border-white/55 hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
              aria-label="Next slide"
            >
              <ArrowRight size={17} strokeWidth={1.7} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Sleek Animated Pill Category Filters */}
        <div className="no-scrollbar mb-12 flex items-center gap-2 overflow-x-auto pb-1">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative shrink-0 rounded-full px-4 sm:px-5 py-2 text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-black'
                    : 'border border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="lineup-filter-pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Swiper Carousel */}
        <Swiper
          key={activeFilter}
          modules={[Navigation, FreeMode]}
          navigation={{ prevEl: '.lineup-prev', nextEl: '.lineup-next' }}
          freeMode
          spaceBetween={16}
          slidesPerView={1.08}
          onProgress={(_, p) => setProgress(p)}
          breakpoints={{
            540: { slidesPerView: 1.55, spaceBetween: 18 },
            768: { slidesPerView: 2.1, spaceBetween: 20 },
            1024: { slidesPerView: 2.85, spaceBetween: 24 },
            1280: { slidesPerView: 3.18, spaceBetween: 26 },
          }}
          className="!overflow-visible"
        >
          {filteredVehicles.map((v, idx) => {
            const isCurrent = v.id === activeVehicle.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <SwiperSlide key={v.id}>
                <article
                  onClick={() => handleSelect(v.id)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0e1015] transition-all duration-500 hover:border-white/30 hover:-translate-y-1.5 shadow-[0_22px_60px_rgba(0,0,0,0.45)]"
                >
                  {/* Cinematic Image Frame */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0a0c10]">
                    <img
                      src={v.image}
                      alt={v.name}
                      loading="lazy"
                      className="car-gloss h-full w-full object-cover object-[50%_62%] transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    {/* Deep Atmospheric Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/20 to-black/35" />

                    {/* Top Ghost Index + EV Tag */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                      <span className="font-display text-2xl font-bold tracking-wider text-white/45 group-hover:text-white/85 transition-colors">
                        {num}
                      </span>

                      {v.powertrain === 'EV' ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#56c7e8]/40 bg-black/60 backdrop-blur-md px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#56c7e8]">
                          <Zap size={10} />
                          EV
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-3 py-1 text-[8.5px] font-medium uppercase tracking-[0.2em] text-white/65">
                          {v.category}
                        </span>
                      )}
                    </div>

                    {/* Hover Micro-Specs Floating Over Lower Photo */}
                    <div className="absolute inset-x-4 bottom-3 translate-y-2 opacity-0 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/15 bg-black/65 backdrop-blur-xl px-3.5 py-2.5 text-center">
                        <div>
                          <div className="text-[7.5px] uppercase tracking-[0.2em] text-white/45">Power</div>
                          <div className="mt-0.5 text-[10.5px] font-semibold text-white">{v.specs.power}</div>
                        </div>
                        <div className="border-x border-white/10">
                          <div className="text-[7.5px] uppercase tracking-[0.2em] text-white/45">Torque</div>
                          <div className="mt-0.5 text-[10.5px] font-semibold text-white">{v.specs.torque}</div>
                        </div>
                        <div>
                          <div className="text-[7.5px] uppercase tracking-[0.2em] text-white/45">Drive</div>
                          <div className="mt-0.5 truncate text-[10.5px] font-semibold text-white">
                            {v.specs.drive.split(' ')[0]}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Active Vehicle Glowing Bottom Edge Beam */}
                    {isCurrent && (
                      <div
                        className="absolute bottom-0 left-0 right-0 h-[2.5px]"
                        style={{
                          backgroundColor: v.accentColor,
                          boxShadow: `0 0 18px ${v.accentColor}`,
                        }}
                      />
                    )}
                  </div>

                  {/* Card Editorial Footer */}
                  <div className="flex items-end justify-between gap-3 sm:gap-4 px-4 py-4 sm:px-5 sm:py-5">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[24px] sm:text-[32px] font-bold uppercase leading-none tracking-wide text-white">
                        {v.name}
                      </h3>

                      {/* Paint Swatch Preview Dots */}
                      <div className="mt-3 flex items-center gap-1.5">
                        {v.paints.slice(0, 4).map((paint) => (
                          <span
                            key={paint.name}
                            title={paint.name}
                            className="h-2.5 w-2.5 rounded-full border border-white/25"
                            style={{ backgroundColor: paint.hex }}
                          />
                        ))}
                        <span className="ml-1.5 text-[9.5px] uppercase tracking-[0.2em] text-white/40">
                          {v.paints.length} finishes
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="font-heading text-sm font-semibold text-white/90">
                        {v.priceFrom}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Sleek Scroll Progress Rail */}
        <div className="mt-10 flex items-center gap-4">
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-all duration-200 ease-out"
              style={{
                width: `${Math.max(12, Math.min(100, progress * 100 || 12))}%`,
                backgroundColor: activeVehicle.accentColor,
              }}
            />
          </div>
          <span className="text-[9.5px] font-medium uppercase tracking-[0.26em] text-white/40">
            Drag to Explore
          </span>
        </div>
      </div>
    </section>
  );
}
