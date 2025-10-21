import React, { createContext, useCallback, useMemo, useState } from 'react';
import { useEffect } from 'react';

const NotificationsContext = createContext({
  notifications: [],
  addNotification: () => {},
  clearNotifications: () => {},
});

export const NotificationsProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((n) => {
    setNotifications((prev) => [n, ...prev]);
  }, []);

  const clearNotifications = useCallback(() => setNotifications([]), []);

  const value = useMemo(
    () => ({ notifications, addNotification, clearNotifications }),
    [notifications, addNotification, clearNotifications],
  );

  useEffect(() => {
    try {
      // expose a minimal global bridge so other non-context modules can push notifications
      // Works in RN where `global` is available; in web `window` will also receive it.
      const g = typeof global !== 'undefined' ? global : typeof window !== 'undefined' ? window : null;
      if (g) g.__shareup_notify__ = addNotification;
    } catch (e) {
      if (process.env.NODE_ENV === 'development') console.warn('NotificationsContext global bridge registration failed', e);
    }
    return () => {
      try {
        const g = typeof global !== 'undefined' ? global : typeof window !== 'undefined' ? window : null;
        if (g && g.__shareup_notify__) delete g.__shareup_notify__;
      } catch (e) {
        if (process.env.NODE_ENV === 'development') console.warn('NotificationsContext global bridge cleanup failed', e);
      }
    };
  }, [addNotification]);

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
};

export default NotificationsContext;
