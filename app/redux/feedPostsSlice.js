import {createSlice} from '@reduxjs/toolkit';

const feedPostsSlice = createSlice({
  name: 'feedPosts',
  initialState: [],
  reducers: {
    reset: _prev => {
      return (_prev = []);
    },
    firstFeed: (previousState, newFeedPost) => {
      return (previousState = newFeedPost.payload);
    },
    setFeedPosts: (previousState, newFeedPost) => {
      let allPosts = [...previousState, ...newFeedPost.payload];
      return (previousState = allPosts);
    },
    addFeedPost: (previousFeedPosts, newFeedPost) => {
      let allFeedPosts = [
        {...newFeedPost.payload, likedType: 'false'},
        ...previousFeedPosts,
      ];
      return (previousFeedPosts = allFeedPosts);
    },
    removeFeedPost: (previousFeedPosts, key) => {
      const array = previousFeedPosts.filter(
        item => item['id'] !== key.payload,
      );
      return (previousFeedPosts = array);
    },
    updateFeedPost: (previousFeedPosts, newFeedPost) => {
      const array = previousFeedPosts.map(item => {
        if (item['id'] !== newFeedPost.payload['id']) {
          return item;
        } else {
          item = newFeedPost.payload;
          return item;
        }
      });
      return (previousFeedPosts = array);
    },
    updateCommentCount: (previousFeedPosts, newState) => {
      const newvalue = previousFeedPosts.map(item => {
        if (item['id'] === newState.payload.key) {
          return {
            ...item,
            numberOfComments: newState.payload.commentCount,
          };
        }
        return item;
      });
      return (previousFeedPosts = newvalue);
    },
  },
});

export const feedPostsAction = feedPostsSlice.actions;
export default feedPostsSlice.reducer;
