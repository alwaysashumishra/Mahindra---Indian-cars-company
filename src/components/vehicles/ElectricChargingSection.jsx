import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, BatteryCharging, Gauge, ShieldCheck, ArrowRight, Play, RotateCcw } from 'lucide-react';
import { useVehicleStore } from '../../store/useVehicleStore';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const EV_SPECS = {
  'be-6': {
    id: 'be-6',
    name: 'BE 6',
    tag: 'ELECTRIC COUPE',
    range: 683,
    power: '286 PS',
    torque: '380 Nm',
    accel: '6.7s',
    pack: '79 kWh',
    chargeTime: '20 min',
    peakKw: 175,
  },
  'xev-9e': {
    id: 'xev-9e',
    name: 'XEV 9e',
    tag: 'ELECTRIC FLAGSHIP',
    range: 656,
    power: '286 PS',
    torque: '380 Nm',
    accel: '6.8s',
    pack: '79 kWh',
    chargeTime: '20 min',
    peakKw: 175,
  },
};

export function ElectricChargingSection() {
  const { setActiveById, setTestDriveOpen } = useVehicleStore();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);

  const [selectedEv, setSelectedEv] = useState('be-6');
  const [soc, setSoc] = useState(64);
  const [isCharging, setIsCharging] = useState(true);

  const spec = EV_SPECS[selectedEv];
  const liveRange = Math.round((soc / 100) * spec.range);
  const liveKw = isCharging ? Math.round(spec.peakKw * (soc > 80 ? 0.58 : soc < 28 ? 0.85 : 1)) : 0;

  // Live animated DC fast-charge counter (20% -> 95% gentle loop when active)
  useEffect(() => {
    if (!isCharging || prefersReduced) return;
    const timer = setInterval(() => {
      setSoc((prev) => (prev >= 96 ? 20 : prev + 1));
    }, 380);
    return () => clearInterval(timer);
  }, [isCharging, prefersReduced]);

  // Subtle ScrollTrigger reveal
  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ev-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const exploreVehicle = (id) => {
    setActiveById(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="electric"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#08090b] py-16 sm:py-24 md:py-32"
    >
      {/* Full-Bleed Photorealistic Charging Hub Background (desktop/tablet) */}
      <img
        src="/images/ev-charging-station.jpg"
        alt="Mahindra Electric SUV plugged in at futuristic DC fast charging station"
        loading="lazy"
        className="car-gloss hidden lg:block absolute inset-0 h-full w-full object-cover object-[70%_58%] opacity-85"
      />

      {/* Seamless Dark Gradients for Editorial Readability */}
      <div className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-[#08090b] via-[#08090b]/72 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#08090b] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#08090b] to-transparent" />

      {/* Subtle Ambient Electric Cyan Energy Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[42%] h-[340px] w-[340px] rounded-full blur-[120px] transition-opacity duration-700"
        style={{
          backgroundColor: '#3ec7e8',
          opacity: isCharging ? 0.16 : 0.05,
        }}
      />

      <div
        id="discover"
        className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12"
      >
        {/* Clean Mobile/Tablet Framed Charging Station Visual (shows full plugged-in BE 6 + charger!) */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/10 lg:hidden">
          <img
            src="/images/ev-charging-station.jpg"
            alt="Mahindra BE 6 plugged into DC fast charging station"
            loading="lazy"
            className="car-gloss aspect-[16/10] w-full object-cover object-[68%_58%]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#08090b] to-transparent" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-3 w-3 rounded-full bg-[#56c7e8]"
            style={{
              left: '80.5%',
              top: '57%',
              boxShadow: '0 0 18px 5px rgba(86,199,232,0.85)',
              opacity: isCharging ? 1 : 0.25,
            }}
          />
        </div>

        <div className="w-full lg:max-w-[540px] flex flex-col items-start gap-5 sm:gap-6">
            <span className="ev-reveal inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em] text-[#56c7e8]">
              <span className="h-[1px] w-7 bg-[#56c7e8]" />
              INGLO Fast Charge · Plug &amp; Go
            </span>

            <h2 className="ev-reveal font-display text-[clamp(3.2rem,8vw,6.8rem)] font-bold uppercase leading-[0.84] tracking-tight text-white">
              Plug In.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d4f1fa] to-[#56c7e8]">
                Zero Wait.
              </span>
            </h2>

            <p className="ev-reveal max-w-lg text-sm sm:text-[15px] font-light leading-relaxed text-white/68">
              Connect to a 175 kW DC supercharger and go from <strong className="font-medium text-white">20% to 80% in just 20 minutes</strong>.
              Built on Mahindra&apos;s born-electric INGLO platform with instant rear-wheel-drive punch.
            </p>

            {/* Sleek EV Model Switcher Pill */}
            <div className="ev-reveal inline-flex items-center rounded-full border border-white/15 bg-black/50 backdrop-blur-xl p-1">
              {Object.values(EV_SPECS).map((item) => {
                const active = selectedEv === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedEv(item.id)}
                    className={`relative rounded-full px-5 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      active ? 'text-black' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ev-model-pill"
                        className="absolute inset-0 rounded-full bg-white"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="ev-reveal mt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => exploreVehicle(spec.id)}
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-black hover:bg-[#e8ecf2] transition-colors cursor-pointer"
              >
                <span>Explore {spec.name}</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => setTestDriveOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 backdrop-blur-md px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white hover:border-[#56c7e8] hover:text-[#56c7e8] transition-colors cursor-pointer"
              >
                <span>Book EV Drive</span>
              </button>
            </div>
          {/* Live Floating Charging Telemetry HUD (stacked cleanly on left so car + charger stay fully visible) */}
          <div className="ev-reveal w-full flex flex-col gap-3 mt-1">
            <div className="rounded-3xl border border-white/15 bg-black/62 backdrop-blur-2xl p-5 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              {/* HUD Header */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                      isCharging
                        ? 'border-[#56c7e8]/50 bg-[#56c7e8]/15 text-[#56c7e8]'
                        : 'border-white/15 bg-white/5 text-white/50'
                    }`}
                  >
                    <Zap size={15} className={isCharging ? 'animate-pulse' : ''} />
                  </span>
                  <div>
                    <div className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-white/50">
                      {isCharging ? 'DC Fast Charging Live' : 'Session Paused'}
                    </div>
                    <div className="text-xs font-semibold tracking-wide text-white mt-0.5">
                      Mahindra {spec.name} · {spec.pack}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsCharging((c) => !c)}
                    aria-label={isCharging ? 'Pause charge simulation' : 'Start charge simulation'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-[#56c7e8] hover:text-[#56c7e8] transition-colors cursor-pointer"
                  >
                    {isCharging ? (
                      <span className="h-2.5 w-2.5 rounded-[2px] bg-current" />
                    ) : (
                      <Play size={12} className="translate-x-[1px]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSoc(20)}
                    aria-label="Reset charge to 20%"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-white/50 hover:text-white transition-colors cursor-pointer"
                    title="Reset to 20%"
                  >
                    <RotateCcw size={12} />
                  </button>
                </div>
              </div>

              {/* Big Animated Battery Percentage & Live Range */}
              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-white/45">
                    Battery Level
                  </div>
                  <div className="mt-1 flex items-baseline gap-1 font-display text-5xl sm:text-7xl font-bold leading-none text-white tabular-nums">
                    {soc}
                    <span className="text-2xl text-[#56c7e8]">%</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-white/45">
                    Est. Range
                  </div>
                  <div className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    {liveRange} <span className="text-sm font-normal text-white/50">km</span>
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#56c7e8] tabular-nums">
                    {liveKw} kW Output
                  </div>
                </div>
              </div>

              {/* Glowing Segmented Charging Bar */}
              <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10 p-[2px]">
                <motion.div
                  animate={{ width: `${soc}%` }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #1d8eb5 0%, #56c7e8 68%, #b9f1ff 100%)',
                    boxShadow: isCharging ? '0 0 18px rgba(86, 199, 232, 0.85)' : 'none',
                  }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-white/40">
                <span>0%</span>
                <span>20–80% in {spec.chargeTime}</span>
                <span>100%</span>
              </div>
            </div>

            {/* Compact 4-Metric EV Detail Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={spec.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 gap-3"
              >
                {[
                  { icon: BatteryCharging, label: 'Certified Range', value: `${spec.range} km` },
                  { icon: Gauge, label: '0–100 km/h', value: spec.accel },
                  { icon: Zap, label: 'Power / Torque', value: `${spec.power} · ${spec.torque}` },
                  { icon: ShieldCheck, label: 'Battery Cover', value: 'Lifetime Warranty' },
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl px-4 py-3.5"
                    >
                      <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-white/45">
                        <Icon size={11} className="text-[#56c7e8]" />
                        <span>{metric.label}</span>
                      </div>
                      <div className="mt-1 font-heading text-xs sm:text-sm font-semibold text-white">
                        {metric.value}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
