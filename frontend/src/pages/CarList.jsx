import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Plus, Car } from 'lucide-react';
import api from '../services/api';

export default function CarList() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ดึงข้อมูลเมื่อ Component ถูกโหลด
  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await api.get('/cars');
      // สมมติว่า Backend ส่งกลับมาในรูปแบบ { data: [...] }
      setCars(response.data.data); 
      setLoading(false);
    } catch (err) {
      setError('ไม่สามารถดึงข้อมูลได้ โปรดตรวจสอบการเชื่อมต่อเซิร์ฟเวอร์');
      setLoading(false);
    }
  };

  const handleDelete = async (id, licensePlate) => {
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบรถทะเบียน ${licensePlate}?`)) {
      try {
        await api.delete(`/cars/${id}`);
        // อัปเดต State ทันทีโดยไม่ต้องโหลดใหม่ทั้งหน้า
        setCars(cars.filter((car) => car.id !== id));
      } catch (err) {
        alert('เกิดข้อผิดพลาดในการลบข้อมูล');
      }
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">กำลังโหลดข้อมูล...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      {/* ส่วนหัว */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Car className="text-blue-600" />
          ระบบจัดการข้อมูลรถยนต์
        </h1>
        <Link 
          to="/cars/new" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">เพิ่มรถใหม่</span>
        </Link>
      </div>

      {cars.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <p className="text-gray-500">ยังไม่มีข้อมูลรถยนต์ในระบบ</p>
        </div>
      ) : (
        <>
          {/* 📱 มุมมอง Mobile (Card Layout) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {cars.map((car) => (
              <div key={car.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
                <div className="flex justify-between items-start border-b pb-2 mb-2">
                  <div>
                    <p className="text-xs text-gray-500">ทะเบียนรถ</p>
                    <p className="font-bold text-lg">{car.license_plate}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/cars/edit/${car.id}`} className="text-yellow-500 p-2 bg-yellow-50 rounded">
                      <Edit size={16} />
                    </Link>
                    <button onClick={() => handleDelete(car.id, car.license_plate)} className="text-red-500 p-2 bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">ยี่ห้อ</p>
                    <p>{car.brand}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">รุ่น</p>
                    <p>{car.model}</p>
                  </div>
                </div>
                {car.note && (
                  <div className="mt-2 pt-2 border-t text-sm text-gray-600">
                    <span className="text-xs text-gray-400 block">หมายเหตุ:</span>
                    {car.note}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 💻 มุมมอง Desktop (Table Layout) */}
          <div className="hidden md:block overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                  <th className="p-4 font-semibold">ทะเบียนรถ</th>
                  <th className="p-4 font-semibold">ยี่ห้อ</th>
                  <th className="p-4 font-semibold">รุ่น</th>
                  <th className="p-4 font-semibold">หมายเหตุ</th>
                  <th className="p-4 font-semibold text-center w-28">จัดการ</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => (
                  <tr key={car.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-gray-800">{car.license_plate}</td>
                    <td className="p-4 text-gray-600">{car.brand}</td>
                    <td className="p-4 text-gray-600">{car.model}</td>
                    <td className="p-4 text-gray-500 text-sm">{car.note || '-'}</td>
                    <td className="p-4 flex justify-center gap-3">
                      <Link to={`/cars/edit/${car.id}`} className="text-yellow-600 hover:text-yellow-800 transition">
                        <Edit size={18} />
                      </Link>
                      <button onClick={() => handleDelete(car.id, car.license_plate)} className="text-red-600 hover:text-red-800 transition">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}