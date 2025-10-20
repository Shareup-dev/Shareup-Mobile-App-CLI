import AuthAxios from './authAxios';

const getOrCreateConversation = async (payload) => {
  const res = await AuthAxios.post('/messages/conversations', payload);
  return res.data;
};

const getUserConversations = async () => {
  const res = await AuthAxios.get('/messages/conversations');
  return res.data;
};

const sendMessage = async (conversationId, formData) => {
  const res = await AuthAxios.post(`/messages/conversations/${conversationId}/messages`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

const getConversationMessages = async (conversationId, params) => {
  const res = await AuthAxios.get(`/messages/conversations/${conversationId}/messages`, { params });
  return res.data;
};

const markMessageAsRead = async (messageId) => {
  const res = await AuthAxios.put(`/messages/messages/${messageId}/read`);
  return res.data;
};

export default {
  getOrCreateConversation,
  getUserConversations,
  sendMessage,
  getConversationMessages,
  markMessageAsRead,
};
