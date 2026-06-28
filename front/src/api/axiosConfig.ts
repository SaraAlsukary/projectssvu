// src/api/axiosConfig.ts
import axios from 'axios';
export const baseURL = 'https://projectsvu.lat/api'
export const baseURL2 = 'https://projectsvu.lat'
// export const baseURL = 'http://localhost:8000/api'
// export const baseURL2 = 'http://localhost:8000'

const api = axios.create({
    // baseURL: import.meta.env.VITE_API_URL,
    baseURL: baseURL,
    withCredentials: true,
    withXSRFToken: true,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});
axios.defaults.withCredentials = true;
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});



export default api;