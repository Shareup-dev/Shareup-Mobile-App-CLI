import {createSlice} from '@reduxjs/toolkit';

const messagesSlice = createSlice({
  name: 'messages',
  initialState: [],
  reducers: {
    setMessages: (previousState, newMessages) => {
      return (previousState = newMessages.payload);
    },
    addMessage: (previousMessages, newMessage) => {
      let allMessages = [newMessage.payload, ...previousMessages];
      return (previousMessages = allMessages);
    },
    updateMessagesList: (previousMessages, newMessages) => {
      let allMessages = [...previousMessages, ...newMessages.payload];

      return (previousMessages = allMessages);
    },
    removeMessage: (previousMessages, action) => {
      const idToRemove = action.payload;
      if (idToRemove === undefined || idToRemove === null)
        return previousMessages;
      const filtered = previousMessages.filter(m => m && m.id !== idToRemove);
      return filtered;
    },
  },
});

export const messagesAction = messagesSlice.actions;
export default messagesSlice.reducer;
