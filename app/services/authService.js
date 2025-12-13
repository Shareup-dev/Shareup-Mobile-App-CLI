import AuthAxios from './authAxios';

const login = async (email, password) => {
  const res = await AuthAxios.post('/auth/login', {email, password});
  return res.data;
};

const verify = async () => {
  const res = await AuthAxios.get('/auth/verify');
  return res.data;
};

const changePassword = async (currentPassword, newPassword) => {
  const res = await AuthAxios.post('/auth/change-password', {
    currentPassword,
    newPassword,
  });
  return res.data;
};

const requestPasswordReset = async email => {
  const res = await AuthAxios.post('/auth/request-password-reset', {email});
  return res.data;
};

export default {
  login,
  verify,
  changePassword,
  requestPasswordReset,
};
