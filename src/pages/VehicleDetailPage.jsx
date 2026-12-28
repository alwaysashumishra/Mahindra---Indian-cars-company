import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Mountain,
  Shield,
  Compass,
  Waves,
  Volume2,
  Lock,
  Zap,
  BatteryCharging,
  Gauge,
  Cpu,
  Sliders,
  Monitor,
  Sparkles,
  Check,
  MapPin,
} from 'lucide-react';
import { VEHICLE_MAP } from '../data/vehicles';
import { VEHICLE_DETAILS, CITY_RATES, calculateOnRoadBreakdown } from '../data/vehicleDetails';
import { useVehicleStore } from '../store/useVehicleStore';
import { TireDustCanvas } from '../components/hero/TireDustCanvas';
import { Footer } from '../components/layout/Footer';

const ICON_MAP = {
  Mountain,
  Shield,
  Compass,
  Waves,
  Volume2,
  Lock,
  Zap,
  BatteryCharging,
  Gauge,
  Cpu,
  Sliders,
  Monitor,
  Sparkles,
};

export function VehicleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setTestDriveOpen, setActiveById } = useVehicleStore();

  const vehicle = VEHICLE_MAP[id] || VEHICLE_MAP['thar-roxx'];
  const details = VEHICLE_DETAILS[vehicle.id] || VEHICLE_DETAILS['thar-roxx'];
  const isOffRoader = ['thar-roxx', 'thar', 'scorpio-classic', 'bolero', 'bolero-neo'].includes(
    vehicle.id
  );

  const [variantState, setVariantState] = useState({ vehicleId: vehicle.id, idx: 0 });
  const [selectedCityId, setSelectedCityId] = useState('delhi');

  const selectedVariantIdx = variantState.vehicleId === vehicle.id ? variantState.idx : 0;
  const activePaint = vehicle.paints[0];
  const selectedVariant = details.variants[selectedVariantIdx] || details.variants[0];
  const selectedCity = CITY_RATES.find((c) => c.id === selectedCityId) || CITY_RATES[0];

  const price = calculateOnRoadBreakdown(
    selectedVariant.exShowroom,
    selectedCity,
    vehicle.powertrain === 'EV'
  );

  useEffect(() => {
    setActiveById(vehicle.id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [vehicle.id, setActiveById]);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#08090b] text-white">
      {/* 1. CINEMATIC FULL-SCREEN HERO STAGE */}
      <section className="relative h-[100dvh] min-h-[580px] sm:min-h-[680px] w-full overflow-hidden bg-[#050608]">
        {/* Real driving video when dropped into public/videos/<id>.mp4, else smooth motion visual */}
        {details.drivingVideo ? (
          <video
            src={details.drivingVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center origin-[50%_34%] scale-[1.16] contrast-[1.09] saturate-[1.12] brightness-[1.03] will-change-transform"
          />
        ) : (
          <motion.div
            key={`${vehicle.id}-${activePaint.name}`}
            initial={{ scale: 1.03, opacity: 0.82 }}
            animate={
              isOffRoader
                ? { scale: [1.03, 1.11, 1.08], x: ['-1.2%', '1.2%', '0%'], opacity: 1 }
                : { scale: [1.03, 1.12], x: ['-1.4%', '1.4%'], opacity: 1 }
            }
            transition={{
              scale: { duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
              x: { duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
              opacity: { duration: 0.55 },
            }}
            className="h-full w-full will-change-transform"
          >
            <img
              src={vehicle.image}
              alt={`Mahindra ${vehicle.name} in ${activePaint.name}`}
              className="h-full w-full object-cover object-[50%_58%] select-none transition-all duration-700"
              style={{ filter: `${activePaint.filter} contrast(1.1) saturate(1.1)` }}
              draggable={false}
            />
          </motion.div>
        )}

        {/* Subtle Low Ground Mist only for static-image fallback (real videos stay pure & sharp) */}
        {!details.drivingVideo && (
          <TireDustCanvas
            activeKey={vehicle.id}
            dustColor={
              isOffRoader
                ? '185, 174, 158'
                : vehicle.environmentPreset === 'electric'
                ? '150, 198, 222'
                : '180, 192, 206'
            }
            intensity={isOffRoader ? 0.36 : 0.28}
          />
        )}

        {/* Showroom Specular Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[12] overflow-hidden mix-blend-screen opacity-45"
        >
          <div
            className="car-shine-sweep h-full w-[38%]"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0) 100%)',
            }}
          />
        </div>

        {/* Clean Seamless Edge Vignettes */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08090b]/82 via-transparent to-[#08090b]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090b]/55 via-transparent to-[#08090b]/45" />

        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="absolute left-4 sm:left-10 md:left-14 top-20 sm:top-24 z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 backdrop-blur-xl px-3.5 sm:px-4 py-1.5 sm:py-2 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.22em] text-white/85 hover:bg-white hover:text-black transition-all cursor-pointer"
        >
          <ArrowLeft size={13} />
          <span>Lineup</span>
        </button>

        {/* Bottom Docked Glass Telemetry Command Bar */}
        <div className="absolute inset-x-0 bottom-6 sm:bottom-12 z-20 mx-auto max-w-[1440px] px-4 sm:px-8 md:px-12">
          {/* Oversized Model Title */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 sm:mb-6"
          >
            <div className="flex items-center gap-3 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.3em] sm:tracking-[0.34em] text-white/70">
              <span className="h-[1px] w-6 sm:w-7" style={{ backgroundColor: vehicle.accentColor }} />
              {vehicle.subtitle} · {vehicle.year}
            </div>
            <h1 className="mt-2 metallic-type font-display text-[clamp(2.9rem,11vw,8.8rem)] font-bold uppercase leading-[0.84] sm:leading-[0.82] tracking-tight">
              {vehicle.displayTitle}
            </h1>
          </motion.div>

          {/* Sleek Frosted Glass Spec Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="rounded-2xl sm:rounded-3xl border border-white/15 bg-black/62 backdrop-blur-2xl px-4 sm:px-8 py-4 sm:py-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Key Telemetry Numbers */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
              {[
                { label: 'Power', value: vehicle.specs.power },
                { label: 'Torque', value: vehicle.specs.torque },
                { label: 'Drivetrain', value: vehicle.specs.drive },
                { label: 'Ex-Showroom', value: `₹${selectedVariant.exShowroom.toFixed(2)} L` },
              ].map((item) => (
                <div key={item.label}>
                  <div className="text-[9px] uppercase tracking-[0.22em] text-white/45">
                    {item.label}
                  </div>
                  <div className="mt-1 font-heading text-sm sm:text-base font-semibold text-white whitespace-nowrap">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. EDITORIAL INTERIOR SHOWCASE */}
      <section className="relative w-full bg-[#08090b] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em] text-white/50">
                <span className="h-[1px] w-7" style={{ backgroundColor: vehicle.accentColor }} />
                Inside The Cockpit
              </div>
              <h2 className="mt-3 font-display text-[clamp(3rem,6.5vw,5.6rem)] font-bold uppercase leading-[0.86] text-white">
                Sculpted Cabin
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-[15px] font-light leading-relaxed text-white/60">
              {details.interiorCaption}
            </p>
          </div>

          {/* Crisp Framed Interior Photo */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0e12]">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <motion.img
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1.0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                src={details.interiorImage}
                alt={`Mahindra ${vehicle.name} interior cockpit`}
                className="car-gloss h-full w-full object-cover object-center"
              />
            </div>

            {/* Clean Highlight Strip Below Image (Zero Clutter Over Photo) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] border-t border-white/[0.08] bg-[#0c0e12]">
              {details.interiorHighlights.map((item) => (
                <div key={item} className="flex items-center gap-3 px-6 py-5">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06]"
                    style={{ color: vehicle.accentColor }}
                  >
                    <Check size={12} strokeWidth={2.4} />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. NUMBERED BENTO FEATURES GRID */}
      <section className="relative w-full bg-[#08090b] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 md:px-12">
          <div className="mb-12">
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em] text-white/50">
              <span className="h-[1px] w-7" style={{ backgroundColor: vehicle.accentColor }} />
              Engineering &amp; Tech
            </div>
            <h2 className="mt-3 font-display text-[clamp(3rem,6.5vw,5.6rem)] font-bold uppercase leading-[0.86] text-white">
              Signature Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {details.features.map((feat, idx) => {
              const Icon = ICON_MAP[feat.icon] || Sparkles;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.015] p-7 hover:border-white/25 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-black/50 transition-transform duration-300 group-hover:scale-105"
                      style={{ color: vehicle.accentColor }}
                    >
                      <Icon size={21} strokeWidth={1.6} />
                    </div>
                    <span className="font-display text-3xl font-bold text-white/[0.08] group-hover:text-white/20 transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">{feat.title}</h3>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-white/58">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EX-SHOWROOM & ON-ROAD PRICE CONFIGURATOR */}
      <section id="pricing" className="relative w-full bg-[#08090b] py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 md:px-12">
          <div className="mb-10 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em] text-white/50">
                <span className="h-[1px] w-7" style={{ backgroundColor: vehicle.accentColor }} />
                Transparent Pricing
              </div>
              <h2 className="mt-3 font-display text-[clamp(3rem,6.5vw,5.6rem)] font-bold uppercase leading-[0.86] text-white">
                Showroom &amp; On-Road Price
              </h2>
            </div>

            {/* Sleek Pill City Selector (Replaces ugly native select) */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              <span className="inline-flex items-center gap-1.5 mr-2 text-[10px] uppercase tracking-[0.22em] text-white/45 shrink-0">
                <MapPin size={13} style={{ color: vehicle.accentColor }} />
                City
              </span>
              {CITY_RATES.map((city) => {
                const active = city.id === selectedCityId;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedCityId(city.id)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      active
                        ? 'text-black'
                        : 'border border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="detail-city-pill"
                        className="absolute inset-0 rounded-full bg-white"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{city.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Variant Cards */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              {details.variants.map((variant, idx) => {
                const isSelected = idx === selectedVariantIdx;
                return (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setVariantState({ vehicleId: vehicle.id, idx })}
                    className={`group flex items-center justify-between gap-3 sm:gap-4 rounded-2xl border px-4 py-4 sm:px-6 sm:py-5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-white/40 bg-white/[0.08] shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
                        : 'border-white/[0.08] bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected ? 'border-transparent' : 'border-white/25'
                        }`}
                        style={isSelected ? { backgroundColor: vehicle.accentColor } : undefined}
                      >
                        {isSelected && <Check size={11} strokeWidth={3} className="text-white" />}
                      </span>
                      <div>
                        <div className="font-heading text-sm sm:text-lg font-semibold text-white">
                          {vehicle.name} {variant.name}
                        </div>
                        <div className="mt-0.5 text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/45">
                          Ex-Showroom · {selectedCity.name}
                        </div>
                      </div>
                    </div>

                    <div className="font-heading text-sm sm:text-lg font-semibold text-white shrink-0 tabular-nums">
                      ₹{variant.exShowroom.toFixed(2)} L
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Summary On-Road Price Card */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${vehicle.id}-${selectedVariant.name}-${selectedCity.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.05] to-white/[0.02] backdrop-blur-2xl p-5 sm:p-8 flex flex-col gap-5"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-white/45">
                      Estimated On-Road · {selectedCity.name}
                    </span>
                    <div className="mt-2 font-display text-5xl sm:text-6xl font-bold leading-none text-white tabular-nums">
                      ₹{price.total.toFixed(2)}{' '}
                      <span className="text-2xl font-medium text-white/55">Lakh</span>
                    </div>
                    <div className="mt-2 text-xs text-white/50">
                      {vehicle.name} · {selectedVariant.name} · {activePaint.name}
                    </div>
                  </div>

                  <div className="space-y-3 border-y border-white/10 py-5 text-sm">
                    <div className="flex justify-between text-white/70">
                      <span>Ex-Showroom Price</span>
                      <span className="font-medium text-white tabular-nums">₹{price.exShowroom.toFixed(2)} L</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>RTO &amp; Registration {vehicle.powertrain === 'EV' ? '(EV Exempt)' : ''}</span>
                      <span className="font-medium text-white tabular-nums">₹{price.rto.toFixed(2)} L</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Comprehensive Insurance</span>
                      <span className="font-medium text-white tabular-nums">₹{price.insurance.toFixed(2)} L</span>
                    </div>
                    {price.tcs > 0 && (
                      <div className="flex justify-between text-white/70">
                        <span>TCS (1%)</span>
                        <span className="font-medium text-white tabular-nums">₹{price.tcs.toFixed(2)} L</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white/70">
                      <span>FASTag &amp; Charges</span>
                      <span className="font-medium text-white tabular-nums">₹{price.charges.toFixed(2)} L</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTestDriveOpen(true)}
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white transition-all cursor-pointer hover:brightness-110"
                    style={{ backgroundColor: vehicle.accentColor }}
                  >
                    <span>Book {vehicle.name} Test Drive</span>
                    <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <p className="text-[10px] leading-relaxed text-white/35">
                    *Indicative {selectedCity.name} on-road pricing. Final quote varies by dealer &amp; accessories.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
