import { createSlice } from "@reduxjs/toolkit";

const reelScreenDetector = createSlice({
  name: "reelScreenDetector",
  initialState: false,
  reducers: {
    setReelScreen: () => true,
    unSetReelScreen: () => false,
  },
});
export default reelScreenDetector;
