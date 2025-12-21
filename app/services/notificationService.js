import AuthAxios from './authAxios';

class NotificationService {
  async getNotifications(userId, page = 1, limit = 20) {
    try {
      const response = await AuthAxios.get(
        `/notifications/${userId}?page=${page}&limit=${limit}`,
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      throw error;
    }
  }

  async markAsRead(notificationId) {
    try {
      const response = await AuthAxios.put(
        `/notifications/${notificationId}/read`,
      );
      return response.data;
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  }

  async markAllAsRead(userId) {
    try {
      const response = await AuthAxios.put(`/notifications/${userId}/read-all`);
      return response.data;
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  }

  async deleteNotification(notificationId) {
    try {
      const response = await AuthAxios.delete(
        `/notifications/${notificationId}`,
      );
      return response.data;
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  }

  async updatePushToken(userId, token) {
    try {
      const response = await AuthAxios.put(
        `/notifications/push-token/${userId}`,
        {token},
      );
      return response.data;
    } catch (error) {
      console.error('Error updating push token:', error);
      throw error;
    }
  }
}

export default new NotificationService();
