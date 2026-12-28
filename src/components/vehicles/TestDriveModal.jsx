import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, ArrowRight } from 'lucide-react';
import { VEHICLES } from '../../data/vehicles';
import { useVehicleStore } from '../../store/useVehicleStore';

export function TestDriveModal() {
  const { isTestDriveOpen, setTestDriveOpen, activeIndex } = useVehicleStore();
  const activeVehicle = VEHICLES[activeIndex];

  const [selectedModel, setSelectedModel] = useState(activeVehicle.id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setTestDriveOpen(false);
    setTimeout(() => setSubmitted(false), 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isTestDriveOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto border border-white/15 bg-[#0c0e12] p-6 sm:p-10 shadow-2xl rounded-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close booking modal"
              className="absolute right-6 top-6 text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} strokeWidth={1.5} />
            </button>

            {submitted ? (
              <div className="py-10 text-center flex flex-col items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d91e2a]/50 bg-[#d91e2a]/15 text-[#d91e2a]">
                  <Check size={22} />
                </div>
                <h3 className="font-display text-4xl uppercase tracking-wide text-white">
                  Request Received
                </h3>
                <p className="max-w-sm text-sm text-white/60 leading-relaxed">
                  Our concierge team will reach out shortly to schedule your private test drive experience.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-4 border border-white/25 px-8 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#d91e2a]">
                    Private Experience
                  </span>
                  <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-white leading-none">
                    Book a Test Drive
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-white/50">
                      Select Vehicle
                    </label>
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="w-full border border-white/15 bg-[#12151b] px-4 py-3 text-sm text-white focus:border-white/45 focus:outline-none"
                    >
                      {VEHICLES.map((v) => (
                        <option key={v.id} value={v.id} className="bg-[#12151b]">
                          Mahindra {v.name} — {v.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-white/50">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full border border-white/15 bg-[#12151b] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-white/50">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full border border-white/15 bg-[#12151b] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-white/50">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai, Delhi, Bengaluru..."
                      className="w-full border border-white/15 bg-[#12151b] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group mt-2 flex w-full items-center justify-center gap-3 bg-[#d91e2a] py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-white hover:bg-[#ef2633] transition-colors cursor-pointer"
                  >
                    <span>Confirm Reservation</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
