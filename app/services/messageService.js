import AuthAxios from './authAxios';

class MessageService {
  async getConversations(userId) {
    try {
      const response = await AuthAxios.get(`/messages/conversations/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching conversations:', error);
      throw error;
    }
  }

  async getMessages(conversationId, page = 1, limit = 50) {
    try {
      const response = await AuthAxios.get(
        `/messages/${conversationId}?page=${page}&limit=${limit}`,
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching messages:', error);
      throw error;
    }
  }

  async sendMessage(conversationId, messageData) {
    try {
      const response = await AuthAxios.post(
        `/messages/${conversationId}`,
        messageData,
      );
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  async markAsRead(messageId) {
    try {
      const response = await AuthAxios.put(`/messages/${messageId}/read`);
      return response.data;
    } catch (error) {
      console.error('Error marking message as read:', error);
      throw error;
    }
  }
}

export default new MessageService();
