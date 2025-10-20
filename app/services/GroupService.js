import authAxios from './authAxios';

class GroupService {
  createGroup = async (uid, formdata) => {
    try {
      const result = await authAxios.post(`/v1/groups/${uid}/create`, formdata);
      return result;
    } catch (error) {
      console.error('An error occured while creating group: ', error);
      return null;
    }
  };

  createGroupPost = async (uid, groupDetails) => {
    try {
      const result = await authAxios.post(`/v1/groups/${uid}/create`, groupDetails);
      return result;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  getAllGroups = async () => {
    const result = await authAxios.get('/v1/groups');
    return result;
  };

  getGroupById = async (id) => {
    const result = await authAxios.get(`/v1/groups/${id}`);
    return result;
  };

  getGroupByCurrentUser = async (email) => {
    const result = await authAxios.get(`/v1/${email}/groups`);
    return result;
  };

  getGroupsPostsById = async (id) => {
    const result = await authAxios.get(`/v1/groups/posts/${id}`);
    return result;
  };

  getUserGroups = async (email) => {
    const result = await authAxios.get(`/v1/${email}/groups`);
    return result;
  };

  joinGroup = async (uid, gid) => {
    const result = await authAxios.post(`/v1/groups/${uid}/join/${gid}`);
    return result;
  };

  leaveGroup = async (uid, gid) => {
    const result = await authAxios.delete(`/v1/groups/${uid}/leave/${gid}`);
    return result;
  };
}

export default new GroupService();

