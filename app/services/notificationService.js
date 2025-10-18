import AuthAxios from './authAxios';

const getUserNotifications = async () => {
  const res = await AuthAxios.get('/notifications');
  return res.data;
};

const getUnreadCount = async () => {
  const res = await AuthAxios.get('/notifications/unread-count');
  return res.data;
};

const markAsRead = async (notificationId) => {
  const res = await AuthAxios.put(`/notifications/${notificationId}/read`);
  return res.data;
};

const markAllAsRead = async () => {
  const res = await AuthAxios.put('/notifications/mark-all-read');
  return res.data;
};

export default {
  getUserNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
};
