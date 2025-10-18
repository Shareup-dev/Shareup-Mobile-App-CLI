import authAxios from '../authAxios';
import settings from '../../config/settings';

// Use centralized authAxios which attaches JWT from storage and uses the configured baseURL
const baseURL = `${settings.apiUrl}/api/v1/`;

// Ensure authAxios uses the same base prefix (authAxios already defines baseURL under /api)
// Calls below assume endpoints relative to /api/v1/ as before.

class UserService {
  getUsers = async () => {
    const result = await authAxios.get(`${baseURL}users/`);
    return result;
  };

  createUser = async user => {
    const result = await authAxios.post(`${baseURL}users/`, user);
    return result;
  };

  editProfile = async (email, user) => {
    const result = await authAxios.put(`${baseURL}users/${email}/edit_profile`, user);
    return result;
  };

  getUserByEmail = async email => {
    const result = await authAxios.get(`${baseURL}users/email/${email}`).then(res => res);
    return result;
  };

  getUserById = async userId => {
    const result = await authAxios.get(`${baseURL}users/${userId}`);

    return result;
  };

  getFriends = async email => {
    try {
      const result = await authAxios.get(`${baseURL}friends/email/${email}`);
      return result;
    } catch (error) {
      console.error(error);
    }
  };

  getFollowers = async email => {
    const result = await authAxios.get(`${baseURL}${email}/followers`);
    return result;
  };

  getFollowing = async email => {
    const result = await authAxios.get(`${baseURL}${email}/following`);
    return result;
  };

  getFriendRequestSent = async email => {
    const result = await authAxios.get(`${baseURL}${email}/friend_request_sent`);
    return result;
  };

  getFriendRequestRecieved = async email => {
    const result = await authAxios.get(`${baseURL}${email}/friend_request_recieved`);
    return result;
  };

  follow = async (email, followed_id) => {
    const result = await authAxios.post(`${baseURL}${email}/follows/${followed_id}`);
    return result;
  };

  unfollow = async (email, followed_id) => {
    const result = await authAxios.delete(`${baseURL}${email}/unfollow/${followed_id}`);
    return result;
  };

  uploadProfilePicture = async (email, formdata) => {
    const result = await authAxios.post(`${baseURL}users/${email}/upload_profile_picture`, formdata);

    return result;
  };

  uploadCoverPicture = async (email, formdata) => {
    const result = await authAxios.post(`${baseURL}users/${email}/upload_cover_picture`, formdata);
    return result;
  };

  likePost = async (uid, pid) => {
    const result = await authAxios.put(`${baseURL}posts/${uid}/like-unlike/${pid}`, {
      emoji: 'like',
    });
    return result;
  };

  savePost = async (uid, pid) => {
    const result = await authAxios.put(`${baseURL}posts/${uid}/save-unsave/${pid}`);
    return result;
  };
}

export default new UserService();
