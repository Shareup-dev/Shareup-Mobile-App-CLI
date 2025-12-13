import AuthAxios from './authAxios';

const followUser = async (userId) => {
  const res = await AuthAxios.post(`/follows/${userId}`);
  return res.data;
};

const unfollowUser = async (userId) => {
  const res = await AuthAxios.delete(`/follows/${userId}`);
  return res.data;
};

const getFollowers = async (userId) => {
  const res = await AuthAxios.get(`/follows/${userId}/followers`);
  return res.data;
};

const getFollowing = async (userId) => {
  const res = await AuthAxios.get(`/follows/${userId}/following`);
  return res.data;
};

export default {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
};
