import {createSlice} from '@reduxjs/toolkit';

const groupScreenDetector = createSlice({
  name: 'groupScreenDetector',
  initialState: false,
  reducers: {
    setGroupScreen: () => true,
    unSetGroupScreen: () => false,
  },
});

export default groupScreenDetector;
