import axios from 'axios';
import tokenStorage from '../auth/tokenStorage';
import settings from '../config/settings';

// If mockMode is enabled or apiUrl is empty, export a safe mock client
const isMock = !settings.apiUrl || settings.mockMode;

// Minimal interceptor-compatible mock to avoid runtime crashes in UI
const makeMockClient = () => {
  const client = {
    interceptors: {
      request: { use: () => {} },
      response: { use: () => {} },
    },
    get: async (_url, _opts) => {
      void _url;
      void _opts;
      return Promise.resolve({ data: null });
    },
    post: async (_url, _body, _opts) => {
      void _url;
      void _body;
      void _opts;
      return Promise.resolve({ data: null });
    },
    put: async (_url, _body, _opts) => {
      void _url;
      void _body;
      void _opts;
      return Promise.resolve({ data: null });
    },
    delete: async (_url, _opts) => {
      void _url;
      void _opts;
      return Promise.resolve({ data: null });
    },
    request: async () => Promise.resolve({ data: null }),
  };
  return client;
};

let AuthAxios;
let UnAuthAxios;

if (isMock) {
  AuthAxios = makeMockClient();
  UnAuthAxios = makeMockClient();
  if (process.env.NODE_ENV === 'development')
    console.info('authAxios: running in mock mode (no backend calls)');
} else {
  // Backend exposes routes under /api/* according to ShareUpTime backend repo
  const baseURL = `${settings.apiUrl}/api`;

  AuthAxios = axios.create({
    baseURL,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  });

  // Attach JWT token from AsyncStorage to Authorization header for each request
  AuthAxios.interceptors.request.use(
    async config => {
      try {
        const token = await tokenStorage.getToken();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (e) {
        // ignore and proceed without token - log in development
        if (process.env.NODE_ENV === 'development')
          console.warn('authAxios: failed to read token', e);
      }
      return config;
    },
    error => Promise.reject(error),
  );

  // Response interceptor: surface 401s in a consistent shape
  AuthAxios.interceptors.response.use(
    response => response,
    error => {
      if (error.response && error.response.status === 401) {
        // Optionally emit an event / handle global logout elsewhere
        // For now, attach a flag so callers can handle it
        error.isUnauthorized = true;
      }
      return Promise.reject(error);
    },
  );

  UnAuthAxios = axios.create({
    baseURL,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  });
}

export {UnAuthAxios};
export default AuthAxios;
