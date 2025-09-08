import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080', // URL correta do backend Java Spring
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  // Permitir redirecionamentos para OAuth2
  withCredentials: true
});

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;