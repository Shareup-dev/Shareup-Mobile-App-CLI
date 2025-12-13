import axios from 'axios';
import tokenStorage from '../auth/tokenStorage';
import settings from '../config/settings';

// Normalize settings.apiUrl so we don't accidentally end up with double `/api` segments.
const apiRoot = (function () {
  const url = (settings && settings.apiUrl) || '';
  if (!url) return '';
  const trimmed = url.replace(/\/+$/, '');
  // If user configured full API path (ends with /api or /api/v1), use as-is
  if (trimmed.match(/\/api(\/|$)/)) return trimmed;
  return `${trimmed}/api`;
})();

const baseURL = apiRoot;

const AuthAxios = axios.create({
  baseURL,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
});

AuthAxios.interceptors.request.use(
  async (config) => {
    try {
      const token = await tokenStorage.getToken();
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      if (process.env.NODE_ENV === 'development') console.warn('authAxios: failed to read token', e);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

AuthAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      error.isUnauthorized = true;
    }
    return Promise.reject(error);
  },
);

const UnAuthAxios = axios.create({ baseURL, headers: { 'Access-Control-Allow-Origin': '*' } });

export { UnAuthAxios };
export default AuthAxios;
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
