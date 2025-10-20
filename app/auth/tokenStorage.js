import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth_token';

export const saveToken = async (token) => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (err) {
    // keep app resilient if storage fails
     
    console.error('tokenStorage.saveToken error', err);
  }
};

export const getToken = async () => {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch (err) {
     
    console.error('tokenStorage.getToken error', err);
    return null;
  }
};

export const clearToken = async () => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (err) {
     
    console.error('tokenStorage.clearToken error', err);
  }
};

export default { saveToken, getToken, clearToken };
