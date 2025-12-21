import AuthAxios from './authAxios';

class FriendService {
  async getFriends(userId) {
    try {
      const response = await AuthAxios.get(`/friends/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching friends:', error);
      throw error;
    }
  }

  async sendFriendRequest(fromUserId, toUserId) {
    try {
      const response = await AuthAxios.post('/friends/request', {
        fromUserId,
        toUserId,
      });
      return response.data;
    } catch (error) {
      console.error('Error sending friend request:', error);
      throw error;
    }
  }

  async acceptFriendRequest(requestId) {
    try {
      const response = await AuthAxios.put(
        `/friends/request/${requestId}/accept`,
      );
      return response.data;
    } catch (error) {
      console.error('Error accepting friend request:', error);
      throw error;
    }
  }

  async rejectFriendRequest(requestId) {
    try {
      const response = await AuthAxios.put(
        `/friends/request/${requestId}/reject`,
      );
      return response.data;
    } catch (error) {
      console.error('Error rejecting friend request:', error);
      throw error;
    }
  }

  async removeFriend(userId, friendId) {
    try {
      const response = await AuthAxios.delete(`/friends/${userId}/${friendId}`);
      return response.data;
    } catch (error) {
      console.error('Error removing friend:', error);
      throw error;
    }
  }

  async getPendingRequests(userId) {
    try {
      const response = await AuthAxios.get(
        `/friends/requests/${userId}/pending`,
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching pending requests:', error);
      throw error;
    }
  }

  async searchUsers(query) {
    try {
      const response = await AuthAxios.get(`/users/search?q=${query}`);
      return response.data;
    } catch (error) {
      console.error('Error searching users:', error);
      throw error;
    }
  }
}

export default new FriendService();
