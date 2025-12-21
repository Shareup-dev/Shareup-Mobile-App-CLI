import React, {
  createContext,
  useCallback,
  useMemo,
  useState,
  useEffect,
} from 'react';

const MessagesContext = createContext({
  messages: {}, // keyed by conversationId
  addMessage: () => {},
  clearConversation: () => {},
});

export const MessagesProvider = ({children}) => {
  const [messages, setMessages] = useState({});

  const addMessage = useCallback(msg => {
    try {
      const convId = msg.conversationId || msg.conversation_id || 'global';
      setMessages(prev => ({
        ...prev,
        [convId]: [msg, ...(prev[convId] || [])],
      }));
    } catch (e) {
      if (process.env.NODE_ENV === 'development')
        console.warn('MessagesContext addMessage error', e);
    }
  }, []);

  const clearConversation = useCallback(convId => {
    setMessages(prev => {
      const copy = {...prev};
      delete copy[convId];
      return copy;
    });
  }, []);

  const value = useMemo(
    () => ({messages, addMessage, clearConversation}),
    [messages, addMessage, clearConversation],
  );

  useEffect(() => {
    try {
      const g =
        typeof globalThis !== 'undefined'
          ? globalThis
          : typeof window !== 'undefined'
            ? window
            : null;
      if (g) g.__shareup_new_message__ = addMessage;
    } catch (e) {
      if (process.env.NODE_ENV === 'development')
        console.warn('MessagesContext global bridge set error', e);
    }
    return () => {
      try {
        const g =
          typeof globalThis !== 'undefined'
            ? globalThis
            : typeof window !== 'undefined'
              ? window
              : null;
        if (g && g.__shareup_new_message__) delete g.__shareup_new_message__;
      } catch (e) {
        if (process.env.NODE_ENV === 'development')
          console.warn('MessagesContext global bridge cleanup error', e);
      }
    };
  }, [addMessage]);

  return (
    <MessagesContext.Provider value={value}>
      {children}
    </MessagesContext.Provider>
  );
};

export default MessagesContext;
