
import axios from 'axios';

// Use production URL when deployed.
// Otherwise, use the local Vite proxy.
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Attach JWT token to every request if available.
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('leadercode_token');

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

