import AuthAxios from './authAxios';
import ChatAxios from './chatAxios';

const safeSetHeader = (client, header, value) => {
  try {
    if (
      client &&
      client.defaults &&
      client.defaults.headers &&
      client.defaults.headers.common
    ) {
      client.defaults.headers.common[header] = value;
      return;
    }
    // Fallback for lightweight mock clients used in mockMode
    if (client) {
      client._mockDefaults = client._mockDefaults || {};
      client._mockDefaults[header] = value;
    }
  } catch (e) {
    // swallow errors to avoid breaking the app UI when backend is mocked
    if (process.env.NODE_ENV === 'development')
      console.warn('safeSetHeader failed', e);
  }
};

const setAxiosToken = token => {
  const headerValue = token ? `Bearer ${token}` : null;
  safeSetHeader(AuthAxios, 'Authorization', headerValue);
  safeSetHeader(ChatAxios, 'Authorization', headerValue);
};

export {setAxiosToken};
