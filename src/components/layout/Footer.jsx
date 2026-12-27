import { TwinPeaksLogo } from '../navbar/TwinPeaksLogo';
import { useVehicleStore } from '../../store/useVehicleStore';

export function Footer() {
  const { setTestDriveOpen } = useVehicleStore();

  return (
    <footer
      id="owners"
      className="relative w-full bg-[#060709] hairline-border-top pt-16 pb-10 px-6 sm:px-8 md:px-12"
    >
      <div className="mx-auto max-w-[1440px] flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex flex-col gap-4">
            <TwinPeaksLogo className="h-9 w-auto self-start" />
            <p className="max-w-sm text-xs leading-relaxed text-white/45 tracking-wide">
              Engineered in India for the world&apos;s toughest terrain and its boldest electric future.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-[0.22em] text-white/60">
            <a href="#hero" className="hover:text-white transition-colors">Models</a>
            <a href="#experience-3d" className="hover:text-white transition-colors">3D Studio</a>
            <a href="#electric" className="hover:text-white transition-colors">Electric Origin</a>
            <a href="#showcase" className="hover:text-white transition-colors">Lineup</a>
            <button
              type="button"
              onClick={() => setTestDriveOpen(true)}
              className="text-white hover:text-[#d91e2a] transition-colors cursor-pointer"
            >
              Book a Test Drive
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.08] pt-8 text-[10px] uppercase tracking-[0.2em] text-white/35">
          <span>© 2026 Mahindra Concept Experience</span>
          <span>Dark Charcoal · Metallic Silver · Racing Red</span>
        </div>
      </div>
    </footer>
  );
}
