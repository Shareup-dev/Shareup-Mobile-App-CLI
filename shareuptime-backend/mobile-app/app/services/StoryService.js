import authAxios from '../../app/services/authAxios';

class StoryService {
  addStory = async (userId, storyData) => {
    try {
      const result = await authAxios.post(`/v1/Stories/${userId}`, storyData);
      return result;
    } catch (error) {
      console.error('An error occurred while posting stories: ', error);
      return error;
    }
  };
  getStories = async () => {
    try {
      const result = await authAxios.get(`/v1/stories`);
      return result;
    } catch (error) {
      console.error('An error occurred while getting stories: ', error);
      return error;
    }
  };
}

export default new StoryService();
