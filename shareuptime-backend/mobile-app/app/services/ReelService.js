import authAxios from '../../app/services/authAxios';

class ReelService {
  addReel = async (userId, reelData) => {
    try {
      const result = await authAxios.post(`/v1/reelslocal/${userId}`, reelData);
      return result;
    } catch (error) {
      console.error('An error occurred while posting reel: ', error);
      return error;
    }
  };
  getReels = async () => {
    try {
      const result = await authAxios.get(`/v1/reels`);
      return result;
    } catch (error) {
      console.error('An error occurred while getting reel: ', error);
      return error;
    }
  };
}

export default new ReelService();
