import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/navbar/Navbar';
import { SmoothScroll } from './components/animations/SmoothScroll';
import { TestDriveModal } from './components/vehicles/TestDriveModal';
import { MahindraPreloader } from './components/ui/MahindraPreloader';
import { HomePage } from './pages/HomePage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <div className="relative min-h-screen w-full bg-[#08090b] text-[#f2f3f5] overflow-x-hidden">
          <MahindraPreloader />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/models/:id" element={<VehicleDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
          <TestDriveModal />
        </div>
      </SmoothScroll>
    </BrowserRouter>
  );
}
