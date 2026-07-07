import axios from 'axios';

const api = axios.create({
  // เปลี่ยน Port ให้ตรงกับ Backend (ถ้าไม่ได้ตั้งไว้จะเป็น 5000)
  baseURL: 'http://localhost:5000/api', 
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;