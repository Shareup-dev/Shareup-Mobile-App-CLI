import {configureStore} from '@reduxjs/toolkit';

import sentRequests from './sentRequests';
import groupPostsReducer from './groupPosts';
import userGroupsReducer from './userGroups';
import swapedImages from './swapedImages';
import imagesPickerReducer from './imagesPickerSlice';
import stories from './stories';
import reelScreenDetector from './reelScreenDetector';
import groupScreenDetector from './groupScreenDetector';
import feedPostsReducer from './feedPostsSlice';
import messagesReducer from './messagesSlice';
import postFeelings from './postFeelings';
import recentSearch from './recentSearch';
import reelActiveIndexReducer from './ReelActiveIndex';
import postDataSlice from './postDataSlice';
import locationSlice from './locationSlice';
import usersProfileSlice from './usersPostsSlice';

// Production-ready store configuration
const store = configureStore({
  reducer: {
    usersPost: usersProfileSlice,
    reelActiveIndex: reelActiveIndexReducer,
    sentRequests,
    groupPosts: groupPostsReducer,
    userGroups: userGroupsReducer,
    swapedImages: swapedImages.reducer,
    imagesPicker: imagesPickerReducer,
    stories: stories.reducer,
    reelScreenDetector: reelScreenDetector.reducer,
    groupScreenDetector: groupScreenDetector.reducer,
    feedPosts: feedPostsReducer,
    messages: messagesReducer,
    postFeel: postFeelings,
    recentSearch: recentSearch,
    postDataSlice: postDataSlice.reducer,
    locationSlice: locationSlice.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      // Performance optimizations
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredPaths: ['register'],
      },
      immutableCheck: {
        warnAfter: 100, // Only warn for state mutations taking longer than 100ms
      },
    }).concat(
      // Add Redux Flipper only in development
      __DEV__ ? 
        require('redux-flipper').default() : 
        []
    ),
  // Enable Redux DevTools only in development
  devTools: __DEV__,
});

export default store;
