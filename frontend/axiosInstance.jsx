// src/axiosInstance.js
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api.sphinxverse.anmut.pro/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
export default axiosInstance;
