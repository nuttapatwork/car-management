import { BrowserRouter, Routes, Route, Navigate, NavLink } from 'react-router-dom';
import { Car } from 'lucide-react';
import CarList from './pages/CarList';
import CarForm from './pages/CarForm';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
        {/* Navigation */}
        <nav
          className="sticky top-0 z-50 border-b"
          style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
        >
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <NavLink to="/cars" className="flex items-center gap-2.5">
              <span
                className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                style={{ background: 'var(--accent)', color: '#ffffff' }}
              >
                <Car size={18} strokeWidth={2.25} />
              </span>
              <span className="leading-none">
                <span className="block font-display font-bold text-[17px]" style={{ color: 'var(--ink)' }}>
                  Carnet
                </span>
                <span className="block text-[11px] mt-0.5" style={{ color: 'var(--ink-faint)' }}>
                  ระบบจัดการข้อมูลรถยนต์
                </span>
              </span>
            </NavLink>
          </div>
        </nav>

        {/* Page content */}
        <main className="flex-1 w-full">
          <div className="max-w-6xl mx-auto px-6 py-10">
            <Routes>
              <Route path="/cars" element={<CarList />} />
              <Route path="/cars/new" element={<CarForm />} />
              <Route path="/cars/edit/:id" element={<CarForm />} />
              <Route path="*" element={<Navigate to="/cars" replace />} />
            </Routes>
          </div>
        </main>

        <footer className="border-t" style={{ borderColor: 'var(--line)' }}>
          <div className="max-w-6xl mx-auto px-6 py-5 text-xs" style={{ color: 'var(--ink-faint)' }}>
            Carnet · ระบบจัดการข้อมูลรถยนต์ภายในองค์กร
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
