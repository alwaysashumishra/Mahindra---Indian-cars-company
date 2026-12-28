import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { TwinPeaksLogo } from './TwinPeaksLogo';
import { useVehicleStore } from '../../store/useVehicleStore';

const LEFT_LINKS = [
  { label: 'Models', href: '#showcase' },
  { label: 'Experience', href: '#experience-3d' },
  { label: 'Electric', href: '#electric', filter: 'EV' },
];

const RIGHT_LINKS = [
  { label: 'Owners', href: '#owners' },
  { label: 'Discover', href: '#discover' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { setTestDriveOpen, setActiveFilter, setActiveById, isMobileMenuOpen, setMobileMenuOpen } =
    useVehicleStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, link) => {
    if (link.filter === 'EV') {
      setActiveFilter('EV');
      setActiveById('be-6');
    } else if (link.label === 'Models') {
      setActiveFilter('ALL');
    }

    if (link.href.startsWith('#')) {
      const target = document.querySelector(link.href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 sm:py-3.5 bg-gradient-to-b from-[#08090b]/86 via-[#08090b]/50 to-transparent backdrop-blur-[6px]'
            : 'py-4 sm:py-6 bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto grid w-full max-w-[1680px] grid-cols-3 items-center px-4 sm:px-6 md:px-10 lg:px-14"
        >
          {/* Left Navigation */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10 justify-self-start">
            {LEFT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="group relative text-[11px] font-medium uppercase tracking-[0.22em] text-[#e4e8ee]/85 hover:text-white transition-colors duration-300"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-white transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile Hamburger (left slot) */}
          <div className="flex lg:hidden justify-self-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center text-white/90 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>

          {/* Center Emblem — Exact Horizontal Center */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="justify-self-center inline-flex items-center justify-center transition-transform duration-500 hover:scale-[1.04]"
            aria-label="Mahindra Home"
          >
            <TwinPeaksLogo className="h-8 sm:h-9 md:h-[40px] w-auto" />
          </a>

          {/* Right Navigation */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10 justify-self-end">
            {RIGHT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="group relative text-[11px] font-medium uppercase tracking-[0.22em] text-[#e4e8ee]/85 hover:text-white transition-colors duration-300"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-white transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}

            <button
              type="button"
              onClick={() => setTestDriveOpen(true)}
              className="group relative text-[11px] font-medium uppercase tracking-[0.22em] text-white cursor-pointer transition-colors duration-300"
            >
              <span>Book a Test Drive</span>
              <span className="absolute -bottom-1.5 left-0 h-[1px] w-full bg-white/45 transition-all duration-300 group-hover:bg-[#d91e2a]" />
            </button>
          </div>

          {/* Mobile right action */}
          <div className="flex lg:hidden justify-self-end">
            <button
              type="button"
              onClick={() => setTestDriveOpen(true)}
              className="whitespace-nowrap text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white/90 hover:text-white border-b border-white/40 pb-0.5 cursor-pointer"
            >
              Test Drive
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#08090b]/96 backdrop-blur-xl px-8 pt-28 pb-12 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="font-display text-4xl font-semibold uppercase tracking-[0.06em] text-white/90 hover:text-white border-b border-white/10 pb-4"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setTestDriveOpen(true);
              }}
              className="w-full border border-white/25 py-4 text-xs font-semibold uppercase tracking-[0.26em] text-white hover:bg-white hover:text-black transition-colors"
            >
              Book a Test Drive
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
