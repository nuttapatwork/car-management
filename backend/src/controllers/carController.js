const pool = require('../config/db');

const carController = {
  // 1. เพิ่มข้อมูลรถยนต์ (Create)
  createCar: async (req, res) => {
    const { license_plate, brand, model, remark } = req.body;
    try {
      // ตรวจสอบว่ามีการส่งทะเบียนรถมาหรือไม่
      if (!license_plate || !brand || !model) {
        return res.status(400).json({ error: 'กรุณากรอกข้อมูล ทะเบียนรถ, ยี่ห้อ และรุ่น ให้ครบถ้วน' });
      }

      const result = await pool.query(
        'INSERT INTO cars (license_plate, brand, model, remark) VALUES ($1, $2, $3, $4) RETURNING *',
        [license_plate, brand, model, remark]
      );
      res.status(201).json({ message: 'เพิ่มข้อมูลรถยนต์สำเร็จ', data: result.rows[0] });
    } catch (err) {
      // ดักจับ error กรณีทะเบียนรถซ้ำ (UNIQUE constraint violation)
      if (err.code === '23505') {
        return res.status(409).json({ error: 'ทะเบียนรถนี้มีอยู่ในระบบแล้ว' });
      }
      res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
  },

  // 2. ดูข้อมูลรถยนต์ทั้งหมด (Read All)
  getAllCars: async (req, res) => {
    try {
      const result = await pool.query('SELECT * FROM cars ORDER BY created_at DESC');
      res.status(200).json({ data: result.rows });
    } catch (err) {
      res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
  },

  // 3. ดูข้อมูลรถยนต์รายคัน (Read One)
  getCarById: async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query('SELECT * FROM cars WHERE id = $1', [id]);
      
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'ไม่พบข้อมูลรถยนต์' });
      }
      
      res.status(200).json({ data: result.rows[0] });
    } catch (err) {
      res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
  },

  // 4. แก้ไขข้อมูลรถยนต์ (Update)
  updateCar: async (req, res) => {
    const { id } = req.params;
    const { license_plate, brand, model, remark } = req.body;
    try {
      const result = await pool.query(
        'UPDATE cars SET license_plate = $1, brand = $2, model = $3, remark = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *',
        [license_plate, brand, model, remark, id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'ไม่พบข้อมูลรถยนต์ที่ต้องการแก้ไข' });
      }

      res.status(200).json({ message: 'อัปเดตข้อมูลสำเร็จ', data: result.rows[0] });
    } catch (err) {
      if (err.code === '23505') {
        return res.status(409).json({ error: 'ทะเบียนรถนี้ถูกใช้ไปแล้ว' });
      }
      res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
  },

  // 5. ลบข้อมูลรถยนต์ (Delete)
  deleteCar: async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query('DELETE FROM cars WHERE id = $1 RETURNING *', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'ไม่พบข้อมูลรถยนต์ที่ต้องการลบ' });
      }

      res.status(200).json({ message: 'ลบข้อมูลรถยนต์สำเร็จ', data: result.rows[0] });
    } catch (err) {
      res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
  }
};

module.exports = carController;