import settings from '../../config/settings';
import authAxios from '../authAxios';

const baseURL = `${settings.apiUrl}/api/v1/`;

class PostService {
  getPosts = async () => {
    const result = await authAxios.get(`${baseURL}posts/`);
    return result;
  };

  getNewsFeed = async email => {
    try {
      const result = await authAxios.get(`${baseURL}newsFeed/${email}`);
      return result;
    } catch (error) {
      console.error('error occurred while getting newsfeed: ', error);
      return error;
    }
  };

  getPostsForUser = async email => {
    try {
      const result = await authAxios.get(`${baseURL}posts/email/${email}`);
      return result;
    } catch (error) {
      console.error('error occurred while getting posts for user: ', error);
      return error;
    }
  };

  //ToDO: Create a api to get a post by id.
  getPostById = async postId => {
    const result = await authAxios.get(`${baseURL}posts/post-by-id/${postId}`);
    return result;
  };

  getSavedPostForUser = async email => {
    const result = await authAxios.get(`${baseURL}posts/${email}/saved_posts`);
    return result;
  };

  createPost = async (userId, content) => {
    const formData = this.createPostFormData(content);
    const result = await authAxios.post(`${baseURL}posts/${userId}`, formData);
    return result;
  };

  updatePost = async (postId, post) => {
    const result = await authAxios.put(`${baseURL}posts/${postId}`, post);
    return result;
  };

  deletePost = async postid => {
    const result = await authAxios.delete(`${baseURL}posts/${postid}`);
    return result;
  };

  addComment = async (userid, postid, comment) => {
    let newComment = {
      content: comment.content,
    };
  

    try {
      const result = await authAxios.post(`${baseURL}comment/${userid}/${postid}`, newComment);
      return result;
    } catch (error) {
      console.error('Error occurred while posting comment: ', error);
    }
  };

  deleteComment = async commentid => {
    const result = await authAxios.delete(`${baseURL}comment/${commentid}`);
    return result;
  };

  createSwapPost = async (userId, content) => {
    const formData = this.createPostFormData(content);
    const result = await authAxios.post(`${baseURL}swaps/${userId}`, formData);
    return result;
  };
  getSwapComment = async swapId => {
    const result = await authAxios.get(`${baseURL}comment/swap/${swapId}`);
    return result;
  };
  addSwapComment = async (userId, swapId, commentText) => {
  
    let commentData = new FormData();
    commentData.append('commentText', commentText);
    const result = await authAxios.post(`${baseURL}comment/swap/${userId}/${swapId}`, commentData);
    return result;
  };
  getSwapById = async swapId => {
    const result = await authAxios.get(`${baseURL}swap/${swapId}`);
    return result;
  };

  createPostFormData = content => {
    const formData = new FormData();

    formData.append('content', content.text);

    if (content.images.length !== 0) {


      content.images.forEach(image => {
        const splitPathArr = image.split('/');

        formData.append(`files`, {
          name: splitPathArr.slice(-1).pop(),
          type: 'image/jpg',
          uri: image,
        });
      });
    }

    if (content.groupId) {
      formData.append('groupid', content.groupId);
    }


    return formData;
  };
}

export default new PostService();
