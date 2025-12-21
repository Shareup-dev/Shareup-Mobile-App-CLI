import AuthAxios from './authAxios';

class GroupService {
  async getGroups(userId) {
    try {
      const response = await AuthAxios.get(`/groups/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching groups:', error);
      throw error;
    }
  }

  async getGroup(groupId) {
    try {
      const response = await AuthAxios.get(`/groups/${groupId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching group:', error);
      throw error;
    }
  }

  async createGroup(groupData) {
    try {
      const response = await AuthAxios.post('/groups', groupData);
      return response.data;
    } catch (error) {
      console.error('Error creating group:', error);
      throw error;
    }
  }

  async updateGroup(groupId, groupData) {
    try {
      const response = await AuthAxios.put(`/groups/${groupId}`, groupData);
      return response.data;
    } catch (error) {
      console.error('Error updating group:', error);
      throw error;
    }
  }

  async deleteGroup(groupId) {
    try {
      const response = await AuthAxios.delete(`/groups/${groupId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting group:', error);
      throw error;
    }
  }

  async addMember(groupId, userId) {
    try {
      const response = await AuthAxios.post(`/groups/${groupId}/members`, {
        userId,
      });
      return response.data;
    } catch (error) {
      console.error('Error adding group member:', error);
      throw error;
    }
  }

  async removeMember(groupId, userId) {
    try {
      const response = await AuthAxios.delete(
        `/groups/${groupId}/members/${userId}`,
      );
      return response.data;
    } catch (error) {
      console.error('Error removing group member:', error);
      throw error;
    }
  }

  async getGroupMembers(groupId) {
    try {
      const response = await AuthAxios.get(`/groups/${groupId}/members`);
      return response.data;
    } catch (error) {
      console.error('Error fetching group members:', error);
      throw error;
    }
  }
}

export default new GroupService();
