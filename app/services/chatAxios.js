import axios from 'axios';
import settings from '../config/settings';

const isMock = !settings.apiUrl || settings.mockMode;

const makeMockClient = () => ({
  interceptors: { request: { use: () => {} }, response: { use: () => {} } },
  get: async () => Promise.resolve({ data: null }),
  post: async () => Promise.resolve({ data: null }),
  put: async () => Promise.resolve({ data: null }),
  delete: async () => Promise.resolve({ data: null }),
  request: async () => Promise.resolve({ data: null }),
});

let ChatAxios;
if (isMock) {
  ChatAxios = makeMockClient();
  if (process.env.NODE_ENV === 'development')
    console.info('chatAxios: running in mock mode (no remote chat API)');
} else {
  const baseURL = `${settings.apiUrl}`;
  ChatAxios = axios.create({
    baseURL: baseURL,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  });
}

export default ChatAxios;
