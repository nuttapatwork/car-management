import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import api from '../services/api';

export default function CarForm() {
  const { id } = useParams(); // ดึง id จาก URL
  const navigate = useNavigate();
  const isEditMode = Boolean(id); // ถ้ามี id แปลว่าเป็นโหมดแก้ไข

  // ตั้งค่า react-hook-form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [loadingData, setLoadingData] = useState(isEditMode);
  const [errorMessage, setErrorMessage] = useState('');

  // ถ้าเป็นโหมดแก้ไข ให้ดึงข้อมูลเดิมมาใส่ฟอร์ม
  useEffect(() => {
    if (isEditMode) {
      const fetchCarDetails = async () => {
        try {
          const response = await api.get(`/cars/${id}`);
          // เอาข้อมูลที่ได้มาใส่ในฟอร์มด้วยคำสั่ง reset ของ react-hook-form
          reset(response.data.data); 
          setLoadingData(false);
        } catch (err) {
          setErrorMessage('ไม่สามารถดึงข้อมูลรถยนต์ได้');
          setLoadingData(false);
        }
      };
      fetchCarDetails();
    }
  }, [id, reset, isEditMode]);

  // ฟังก์ชันจัดการเมื่อกด Submit Form
  const onSubmit = async (data) => {
    try {
      setErrorMessage('');
      if (isEditMode) {
        // โหมดแก้ไข: ใช้ PUT
        await api.put(`/cars/${id}`, data);
      } else {
        // โหมดเพิ่ม: ใช้ POST
        await api.post('/cars', data);
      }
      // บันทึกสำเร็จ ให้เด้งกลับไปหน้าลิสต์
      navigate('/cars');
    } catch (err) {
      // ดึงข้อความ error จาก backend ถ้ามี
      const errorMsg = err.response?.data?.error || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล';
      setErrorMessage(errorMsg);
    }
  };

  if (loadingData) {
    return <div className="p-8 text-center text-gray-500 flex justify-center items-center gap-2">
      <Loader2 className="animate-spin" /> กำลังโหลดข้อมูล...
    </div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      {/* ส่วนหัว */}
      <div className="flex items-center gap-4 mb-6">
        <Link to="/cars" className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition text-gray-600">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">
          {isEditMode ? 'แก้ไขข้อมูลรถยนต์' : 'เพิ่มรถยนต์คันใหม่'}
        </h1>
      </div>

      {/* ฟอร์มกรอกข้อมูล */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        
        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-md text-sm">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* ช่องกรอก: ทะเบียนรถ */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ทะเบียนรถ <span className="text-red-500">*</span></label>
            <input
              type="text"
              placeholder="เช่น 1กข 1234 กทม"
              className={`w-full p-2.5 border rounded-lg focus:ring-2 focus:outline-none transition ${
                errors.license_plate ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
              }`}
              {...register('license_plate', { required: 'กรุณากรอกทะเบียนรถ' })}
            />
            {errors.license_plate && <p className="text-red-500 text-xs mt-1">{errors.license_plate.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* ช่องกรอก: ยี่ห้อ */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ยี่ห้อ <span className="text-red-500">*</span></label>
              <input
                type="text"
                placeholder="เช่น Toyota, Honda"
                className={`w-full p-2.5 border rounded-lg focus:ring-2 focus:outline-none transition ${
                  errors.brand ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                }`}
                {...register('brand', { required: 'กรุณากรอกยี่ห้อรถ' })}
              />
              {errors.brand && <p className="text-red-500 text-xs mt-1">{errors.brand.message}</p>}
            </div>

            {/* ช่องกรอก: รุ่น */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">รุ่น <span className="text-red-500">*</span></label>
              <input
                type="text"
                placeholder="เช่น Yaris, Civic"
                className={`w-full p-2.5 border rounded-lg focus:ring-2 focus:outline-none transition ${
                  errors.model ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                }`}
                {...register('model', { required: 'กรุณากรอกรุ่นรถ' })}
              />
              {errors.model && <p className="text-red-500 text-xs mt-1">{errors.model.message}</p>}
            </div>
          </div>

          {/* ช่องกรอก: หมายเหตุ */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">หมายเหตุ (ถ้ามี)</label>
            <textarea
              rows="3"
              placeholder="ระบุข้อมูลเพิ่มเติมเกี่ยวกับรถคันนี้..."
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 focus:outline-none transition"
              {...register('note')}
            ></textarea>
          </div>

          {/* ปุ่มบันทึก */}
          <div className="pt-4 flex justify-end gap-3">
            <Link
              to="/cars"
              className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition"
            >
              ยกเลิก
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition flex items-center gap-2 disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <><Loader2 size={18} className="animate-spin" /> กำลังบันทึก...</>
              ) : (
                <><Save size={18} /> บันทึกข้อมูล</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}