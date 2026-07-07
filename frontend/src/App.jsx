import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CarList from './pages/CarList';
import CarForm from './pages/CarForm'; 

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
        {/* Navigation Bar แบบง่ายๆ */}
        <nav className="bg-white shadow-sm p-4">
          <div className="max-w-6xl mx-auto font-bold text-xl text-blue-600">
            Car DB
          </div>
        </nav>

        {/* พื้นที่แสดงผลของแต่ละหน้า */}
        <main className="py-8">
          <Routes>
            <Route path="/cars" element={<CarList />} />
            <Route path="/cars/new" element={<CarForm />} /> 
            <Route path="/cars/edit/:id" element={<CarForm />} />
            
            {/* หากเข้า URL อื่น ให้ Redirect กลับมาหน้าแรก */}
            <Route path="*" element={<Navigate to="/cars" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;