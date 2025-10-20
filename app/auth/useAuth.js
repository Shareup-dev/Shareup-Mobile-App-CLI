import AuthContext from './context';
import JwtDecode from 'jwt-decode';
import authStorage from './storage';

export default useAuth = () => {
  const logIn = async (authToken) => {
    await authStorage.storeToken(authToken);
  };

  const logOut = async () => {
    await authStorage.removeToken();
  };

  return { logIn, logOut };
};
