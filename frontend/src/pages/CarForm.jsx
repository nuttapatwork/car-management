import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  ArrowLeft,
  Loader2,
  AlertTriangle,
  Save,
  IdCard,
  Car as CarIcon,
  StickyNote,
} from 'lucide-react';
import api from '../services/api';

const inputClass = 'field-input w-full pl-4 pr-4 rounded-lg border bg-white text-[15px] outline-none';

function SectionHeader({ icon: Icon, title, hint }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span
        className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
        style={{ background: 'var(--accent-tint)', color: 'var(--accent-deep)' }}
      >
        <Icon size={16} />
      </span>
      <div>
        <p className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>{title}</p>
        {hint && <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>{hint}</p>}
      </div>
    </div>
  );
}

function Field({ label, required, error, hint, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
        {label} {required && <span style={{ color: 'var(--accent)' }}>*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-xs font-medium flex items-center gap-1" style={{ color: 'var(--danger)' }}>
          <AlertTriangle size={12} /> {error}
        </p>
      ) : hint ? (
        <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>{hint}</p>
      ) : null}
    </div>
  );
}

export default function CarForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const [loadingData, setLoadingData] = useState(isEditMode);
  const [errorMessage, setErrorMessage] = useState('');

  const plateValue = watch('license_plate');

  useEffect(() => {
    if (isEditMode) {
      const fetchCarDetails = async () => {
        try {
          const response = await api.get(`/cars/${id}`);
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

  const onSubmit = async (data) => {
    try {
      setErrorMessage('');
      if (isEditMode) {
        await api.put(`/cars/${id}`, data);
      } else {
        await api.post('/cars', data);
      }
      navigate('/cars');
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล';
      setErrorMessage(errorMsg);
    }
  };

  const borderFor = (field) => ({ borderColor: errors[field] ? 'var(--danger)' : 'var(--line)' });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/cars" className="icon-btn" aria-label="กลับไปหน้ารายการ">
          <ArrowLeft size={16} />
        </Link>
        <h1 className="font-display font-bold text-xl" style={{ color: 'var(--ink)' }}>
          {isEditMode ? 'แก้ไขข้อมูลรถยนต์' : 'เพิ่มรถยนต์ใหม่'}
        </h1>
      </div>

      {loadingData ? (
        <div
          className="flex items-center justify-center gap-3 py-24 rounded-xl"
          style={{ background: 'var(--surface)', border: '1px solid var(--line)', color: 'var(--ink-soft)' }}
        >
          <Loader2 className="animate-spin" size={20} />
          <span className="text-sm">กำลังโหลดข้อมูล...</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {errorMessage && (
            <div
              className="flex items-start gap-3 rounded-lg p-4"
              style={{ background: 'var(--danger-tint)', border: '1px solid #f4c9c4' }}
            >
              <AlertTriangle size={18} style={{ color: 'var(--danger)' }} className="shrink-0 mt-0.5" />
              <p className="text-sm font-medium" style={{ color: 'var(--danger)' }}>{errorMessage}</p>
            </div>
          )}

          {/* Section 1 — registration */}
          <div
            className="rounded-xl p-6"
            style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}
          >
            <SectionHeader icon={IdCard} title="ข้อมูลทะเบียน" hint="เลขทะเบียนที่ใช้ระบุตัวรถคันนี้" />
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_140px] gap-4 sm:items-start">
              <Field label="ทะเบียนรถ" required error={errors.license_plate && 'กรุณากรอกทะเบียนรถ'}>
                <input
                  {...register('license_plate', { required: true })}
                  placeholder="เช่น กข 1234"
                  className={inputClass}
                  style={borderFor('license_plate')}
                />
              </Field>
              <div>
                <p className="text-sm font-semibold mb-1.5 sm:opacity-0 sm:select-none" style={{ color: 'var(--ink)' }}>
                  ตัวอย่าง
                </p>
                <div className="flex sm:justify-center">
                  <span className={plateValue ? 'plate-badge' : 'plate-badge plate-badge--ghost'}>
                    {plateValue || 'ตัวอย่าง'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 — vehicle details */}
          <div
            className="rounded-xl p-6"
            style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}
          >
            <SectionHeader icon={CarIcon} title="รายละเอียดรถ" hint="ยี่ห้อ รุ่น ของตัวรถ" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="ยี่ห้อ" required error={errors.brand && 'กรุณากรอกยี่ห้อ'}>
                <input
                  {...register('brand', { required: true })}
                  placeholder="เช่น Toyota"
                  className={inputClass}
                  style={borderFor('brand')}
                />
              </Field>
              <Field label="รุ่น" required error={errors.model && 'กรุณากรอกรุ่น'}>
                <input
                  {...register('model', { required: true })}
                  placeholder="เช่น Corolla Cross"
                  className={inputClass}
                  style={borderFor('model')}
                />
              </Field>
            </div>
          </div>

          {/* Section 3 — notes */}
          <div
            className="rounded-xl p-6"
            style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}
          >
            <SectionHeader icon={StickyNote} title="หมายเหตุ" hint="บันทึกเพิ่มเติมเกี่ยวกับรถคันนี้" />
            <Field label="รายละเอียด" hint="เช่น ประวัติการซ่อมบำรุง, ผู้ใช้งานประจำ ฯลฯ">
              <textarea
                {...register('remark')}
                rows="4"
                placeholder="พิมพ์รายละเอียดที่นี่..."
                className={`${inputClass} py-3 resize-none`}
                style={{ borderColor: 'var(--line)' }}
              />
            </Field>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Link to="/cars" className="btn-ghost">
              ยกเลิก
            </Link>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
              บันทึกข้อมูล
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
