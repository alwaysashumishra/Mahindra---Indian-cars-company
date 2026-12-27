import { create } from 'zustand';
import { VEHICLES } from '../data/vehicles';

export const useVehicleStore = create((set, get) => ({
  activeIndex: 0,
  direction: 1,
  selectedPaintIndex: 0,
  isTransitioning: false,
  isTestDriveOpen: false,
  isMobileMenuOpen: false,
  activeFilter: 'ALL',
  autoRotate3D: true,
  lightingMode: 'studio', // 'studio' | 'dramatic' | 'night'

  getActiveVehicle: () => VEHICLES[get().activeIndex],

  setActiveIndex: (nextIndex) => {
    const total = VEHICLES.length;
    const normalized = ((nextIndex % total) + total) % total;
    const current = get().activeIndex;
    if (normalized === current) return;

    const direction = normalized > current ? 1 : -1;
    set({
      activeIndex: normalized,
      direction,
      selectedPaintIndex: 0,
      isTransitioning: true,
    });

    setTimeout(() => {
      set({ isTransitioning: false });
    }, 650);
  },

  setActiveById: (id) => {
    const idx = VEHICLES.findIndex((v) => v.id === id);
    if (idx !== -1) get().setActiveIndex(idx);
  },

  nextVehicle: () => {
    get().setActiveIndex(get().activeIndex + 1);
  },

  prevVehicle: () => {
    get().setActiveIndex(get().activeIndex - 1);
  },

  setSelectedPaintIndex: (paintIndex) => set({ selectedPaintIndex: paintIndex }),
  setTestDriveOpen: (open) => set({ isTestDriveOpen: open }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  setAutoRotate3D: (auto) => set({ autoRotate3D: auto }),
  setLightingMode: (mode) => set({ lightingMode: mode }),
}));
