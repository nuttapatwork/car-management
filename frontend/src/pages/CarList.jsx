import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Plus, AlertTriangle, Inbox, Car as CarIcon, StickyNote } from 'lucide-react';
import api from '../services/api';

function PlateBadge({ plate }) {
  if (!plate) {
    return <span className="plate-badge plate-badge--ghost">ไม่มีข้อมูล</span>;
  }
  return <span className="plate-badge">{plate}</span>;
}

function CardSkeleton() {
  return (
    <div
      className="rounded-xl p-5 flex items-center gap-4"
      style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}
    >
      <div className="skeleton h-10 w-32 rounded-lg shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3.5 w-40 rounded" />
        <div className="skeleton h-3 w-56 rounded" />
      </div>
      <div className="skeleton h-10 w-10 rounded-lg" />
      <div className="skeleton h-10 w-10 rounded-lg" />
    </div>
  );
}

export default function CarList() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/cars');
      setCars(response.data.data);
    } catch (err) {
      setError('ไม่สามารถดึงข้อมูลได้ โปรดตรวจสอบการเชื่อมต่อเซิร์ฟเวอร์');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, licensePlate) => {
    if (window.confirm(`ยืนยันการลบรถทะเบียน "${licensePlate}" ใช่หรือไม่?`)) {
      try {
        await api.delete(`/cars/${id}`);
        setCars((prev) => prev.filter((car) => car.id !== id));
      } catch (err) {
        alert('เกิดข้อผิดพลาดในการลบข้อมูล');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl" style={{ color: 'var(--ink)' }}>
            รายการรถยนต์
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
            {loading ? 'กำลังโหลดข้อมูล…' : `ทั้งหมด ${cars.length} คันในระบบ`}
          </p>
        </div>

        <Link to="/cars/new" className="btn-primary w-full sm:w-auto">
          <Plus size={18} strokeWidth={2.25} />
          เพิ่มรถใหม่
        </Link>
      </div>

      {/* Error state */}
      {error && (
        <div
          className="flex items-start gap-3 rounded-xl p-4"
          style={{ background: 'var(--danger-tint)', border: '1px solid #f4c9c4' }}
        >
          <AlertTriangle size={20} style={{ color: 'var(--danger)' }} className="shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium" style={{ color: 'var(--danger)' }}>{error}</p>
            <button
              onClick={fetchCars}
              className="mt-1.5 text-sm font-semibold underline underline-offset-2"
              style={{ color: 'var(--danger)' }}
            >
              ลองใหม่อีกครั้ง
            </button>
          </div>
        </div>
      )}

      {/* Cards — each car is its own clearly separated block */}
      {!error && (
        loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}
          </div>
        ) : cars.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center text-center px-6 py-20 rounded-xl"
            style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}
          >
            <div
              className="flex items-center justify-center w-12 h-12 rounded-xl mb-4"
              style={{ background: 'var(--accent-tint)', color: 'var(--accent-deep)' }}
            >
              <Inbox size={22} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-1" style={{ color: 'var(--ink)' }}>
              ยังไม่มีรถในระบบ
            </h3>
            <p className="text-sm mb-6 max-w-xs" style={{ color: 'var(--ink-soft)' }}>
              เริ่มต้นด้วยการเพิ่มรถคันแรกของคุณ ข้อมูลจะแสดงเป็นรายการที่นี่
            </p>
            <Link to="/cars/new" className="btn-primary">
              <Plus size={18} strokeWidth={2.25} />
              เพิ่มรถใหม่
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {cars.map((car) => (
              <div
                key={car.id}
                className="car-card group rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
                style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}
              >
                {/* Plate — the visual anchor that separates each car at a glance */}
                <div className="shrink-0">
                  <PlateBadge plate={car.license_plate} />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <CarIcon size={15} style={{ color: 'var(--ink-faint)' }} className="shrink-0" />
                    <p className="font-semibold truncate" style={{ color: 'var(--ink)' }}>
                      {car.brand || '—'}
                      {car.model && <span className="font-normal" style={{ color: 'var(--ink-soft)' }}> · {car.model}</span>}
                      {car.color && <span className="font-normal" style={{ color: 'var(--ink-faint)' }}> · {car.color}</span>}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <StickyNote size={15} style={{ color: 'var(--ink-faint)' }} className="shrink-0" />
                    <p className="text-sm truncate" style={{ color: 'var(--ink-soft)' }}>
                      {car.remark || <span style={{ color: 'var(--ink-faint)' }}>ไม่มีหมายเหตุ</span>}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <Link to={`/cars/edit/${car.id}`} className="icon-btn" aria-label="แก้ไข">
                    <Edit size={16} />
                  </Link>
                  <button
                    onClick={() => handleDelete(car.id, car.license_plate)}
                    className="icon-btn icon-btn--danger"
                    aria-label="ลบ"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
