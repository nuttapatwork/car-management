const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();

// Middlewares
app.use(helmet()); // เพิ่ม Security Headers
app.use(cors()); // อนุญาต Cross-Origin Resource Sharing
app.use(express.json()); // แปลง request body เป็น JSON

// ไว้สำหรับ Import Routes 
const carRoutes = require('./routes/carRoutes');
app.use('/api/cars', carRoutes);

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});