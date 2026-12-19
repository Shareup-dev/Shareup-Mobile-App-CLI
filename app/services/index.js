// Central service aggregator
// Prefer importing services from this module to keep imports consistent across the app.

import authService from './auth.service';
import messageService from './messageService';
import notificationService from './notificationService';
import websocketClient from './websocketClient';
import authAxios from './authAxios';
// Legacy compatibility

export {
  authService,
  messageService,
  notificationService,
  websocketClient,
  authAxios,
};

export default {
  authService,
  messageService,
  notificationService,
  websocketClient,
  authAxios,
};
