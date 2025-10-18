import authAxios from './authAxios';

class FriendService {
  getFriends = async (email) => {
    try {
      const result = await authAxios.get(`/v1/friends/${email}`);
      return result;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  addFriends = async (uid, fid) => {
    const result = await authAxios.post(`/v1/friends/${uid}/${fid}`);
    return result;
  };

  removeFriends = async (uid, fid) => {
    const result = await authAxios.delete(`/v1/friends/${uid}/${fid}`);
    return result;
  };

  sendRequest = async (uid, fid) => {
    const result = await authAxios.post(`/v1/${uid}/friend_request/${fid}`);
    return result;
  };

  acceptRequest = async (uid, fid) => {
    const result = await authAxios.post(`/v1/${uid}/accept_friend_request/${fid}`);
    return result;
  };

  declineRequest = async (uid, fid) => {
    const result = await authAxios.post(`/v1/${uid}/decline_friend_request/${fid}`);
    return result;
  };

  unsendRequest = async (uid, fid) => {
    const result = await authAxios.post(`/v1/${uid}/decline_friend_request/${fid}`);
    return result;
  };
}

export default new FriendService();
