import AuthAxios from './authAxios';

const createPost = async (formData) => {
  const res = await AuthAxios.post('/posts', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

const getPosts = async (params) => {
  const res = await AuthAxios.get('/posts', { params });
  return res.data;
};

const getPostById = async (postId) => {
  const res = await AuthAxios.get(`/posts/${postId}`);
  return res.data;
};

const getUserPosts = async (userId) => {
  const res = await AuthAxios.get(`/posts/user/${userId}`);
  return res.data;
};

const addComment = async (postId, content) => {
  const res = await AuthAxios.post(`/posts/${postId}/comments`, { content });
  return res.data;
};

export default {
  createPost,
  getPosts,
  getPostById,
  getUserPosts,
  addComment,
};
