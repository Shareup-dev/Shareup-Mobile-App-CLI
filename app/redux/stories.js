import {createSlice} from '@reduxjs/toolkit';

const stories = createSlice({
  name: 'stories',
  initialState: {
    myStories: {
      stories_List: [],
    },
    friendsStories: [],
  },
  reducers: {
    reset: () => [],
    setMyStories: (previousState, newStories) => {
      const allStories = {...previousState, myStories: newStories.payload};
      return allStories;
    },
    deleteStories: (previousState, id) => {
      const filteredStories = previousState.myStories.stories_List.filter(
        item => item.id !== id.payload,
      );
      const allStories = {
        ...previousState,
        myStories: {...previousState.myStories, stories_List: filteredStories},
      };
      return allStories;
    },

    setFriendsStories: (previousState, newStories) => {
      const allStories = {...previousState, friendsStories: newStories.payload};
      return allStories;
    },
    addNewStory: (previousStories, newStory) => {
      let allStories = {
        ...previousStories,
        myStories: {
          ...newStory.payload.user,
          stories_List: [
            newStory.payload,
            ...(previousStories?.myStories?.stories_List || []),
          ],
        },
      };
      return allStories;
    },
  },
});
export default stories;
export const storiesAction = stories.actions;
