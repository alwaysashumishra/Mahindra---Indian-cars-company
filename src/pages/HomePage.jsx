import { HeroSection } from '../components/hero/HeroSection';
import { LaunchVideoSection } from '../components/vehicles/LaunchVideoSection';
import { VehicleStudio3D } from '../components/three/VehicleStudio3D';
import { ElectricChargingSection } from '../components/vehicles/ElectricChargingSection';
import { LineupShowcase } from '../components/vehicles/LineupShowcase';
import { Footer } from '../components/layout/Footer';

export function HomePage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#08090b]">
      {/* 1. Full-screen 100dvh Cinematic Hero */}
      <HeroSection />

      {/* 1.5. Full-Bleed Cinematic Launch Video Section */}
      <LaunchVideoSection />

      {/* 2. Complete Mahindra Fleet Lineup Showcase */}
      <VehicleStudio3D />

      {/* 3. Electric Origin — Interactive Fast Charging Station Section */}
      <ElectricChargingSection />

      {/* 4. Interactive Lineup Swiper Showcase */}
      <LineupShowcase />

      {/* 5. Minimal Editorial Footer */}
      <Footer />
    </main>
  );
}
