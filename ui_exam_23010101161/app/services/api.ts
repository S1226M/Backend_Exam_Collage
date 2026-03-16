// All API requests go through this file
// Token automatically added

import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:5251'
});

api.interceptors.request.use((config : any) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;