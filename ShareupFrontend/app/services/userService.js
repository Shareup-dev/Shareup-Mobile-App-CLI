/* eslint-disable no-unused-vars */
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

// convenience helper: attempt to find a user by email using search endpoint
// helper kept for convenience but currently unused (prefixed with underscore)
const _getUserByEmail = async (email) => {
  const res = await AuthAxios.get('/users/search', { params: { q: email } });
  // backend search may return array; return first match
  const users = res.data?.data || res.data;
  return users && users.length ? users[0] : null;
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
