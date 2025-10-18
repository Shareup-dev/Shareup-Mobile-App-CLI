import AuthAxios from './authAxios';

const register = async (payload) => {
  const res = await AuthAxios.post('/users/register', payload);
  return res.data;
};

const searchUsers = async (q) => {
  const res = await AuthAxios.get('/users/search', { params: { q } });
  return res.data;
};

const getUserProfile = async (userId) => {
  const res = await AuthAxios.get(`/users/${userId}`);
  return res.data;
};

const updateUserProfile = async (userId, payload) => {
  const res = await AuthAxios.put(`/users/${userId}`, payload);
  return res.data;
};

const uploadProfilePicture = async (formData) => {
  const res = await AuthAxios.post('/users/upload/profile-picture', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export default {
  register,
  searchUsers,
  getUserProfile,
  updateUserProfile,
  uploadProfilePicture,
};
