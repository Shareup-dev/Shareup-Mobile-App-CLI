import JwtDecode from 'jwt-decode';
import tokenStorage from '../auth/tokenStorage';

const key = 'authToken'; // kept for backwards compatibility if needed

const storeToken = async (authToken) => {
  try {
    await tokenStorage.saveToken(authToken);
  } catch (error) {
    console.error('Error storing the auth token', error);
  }
};

const getToken = async () => {
  try {
    return await tokenStorage.getToken();
  } catch (error) {
    console.error('Error getting the auth token', error);
  }
};

const getUser = async () => {
  const token = await getToken();
  return token ? JwtDecode(token) : null;
};

const removeToken = async () => {
  try {
    await tokenStorage.clearToken();
  } catch (error) {
    console.error('Error removing the auth token', error);
  }
};

export default {
  getUser,
  getToken,
  storeToken,
  removeToken,
};
