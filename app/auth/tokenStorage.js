import EncryptedStorage from 'react-native-encrypted-storage';

const TOKEN_KEY = 'shareup_jwt_token';

const tokenStorage = {
  async storeToken(token) {
    try {
      await EncryptedStorage.setItem(TOKEN_KEY, token);
      return true;
    } catch (error) {
      console.error('Error storing token:', error);
      return false;
    }
  },

  async getToken() {
    try {
      const token = await EncryptedStorage.getItem(TOKEN_KEY);
      return token;
    } catch (error) {
      console.error('Error retrieving token:', error);
      return null;
    }
  },

  async removeToken() {
    try {
      await EncryptedStorage.removeItem(TOKEN_KEY);
      return true;
    } catch (error) {
      console.error('Error removing token:', error);
      return false;
    }
  },

  async hasToken() {
    try {
      const token = await EncryptedStorage.getItem(TOKEN_KEY);
      return token !== null && token !== undefined;
    } catch (error) {
      console.error('Error checking token:', error);
      return false;
    }
  },
};

export default tokenStorage;
