import axios from 'axios';
import tokenStorage from '../auth/tokenStorage';
import settings from '../config/settings';

// Backend exposes routes under /api/* according to ShareUpTime backend repo
const baseURL = `${settings.apiUrl}/api`;

const AuthAxios = axios.create({
  baseURL,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
});

// Attach JWT token from AsyncStorage to Authorization header for each request
AuthAxios.interceptors.request.use(
  async (config) => {
    try {
      const token = await tokenStorage.getToken();
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      // ignore and proceed without token - log in development
      if (process.env.NODE_ENV === 'development') console.warn('authAxios: failed to read token', e);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor: surface 401s in a consistent shape
AuthAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Optionally emit an event / handle global logout elsewhere
      // For now, attach a flag so callers can handle it
      error.isUnauthorized = true;
    }
    return Promise.reject(error);
  },
);

const UnAuthAxios = axios.create({
  baseURL,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
});

export {UnAuthAxios};
export default AuthAxios;
