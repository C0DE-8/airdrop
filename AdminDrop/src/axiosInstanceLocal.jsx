// src/axiosInstance.js
import axios from 'axios';

const axiosInstanceLocal = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
export default axiosInstanceLocal;
