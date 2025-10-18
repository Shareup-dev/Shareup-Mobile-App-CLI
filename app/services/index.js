// Central service aggregator
// Prefer importing services from this module to keep imports consistent across the app.

import authService from './authService';
import userService from './userService';
import postService from './postService';
import messageService from './messageService';
import notificationService from './notificationService';
import websocketClient from './websocketClient';
import authAxios from './authAxios';
// Legacy compatibility
import authServiceLegacy from './auth.service';

export {
  authService,
  // legacy alias - prefer migrating to `authService` when ready
  authServiceLegacy,
  userService,
  postService,
  messageService,
  notificationService,
  websocketClient,
  authAxios,
};

export default {
  authService,
  userService,
  postService,
  messageService,
  notificationService,
  websocketClient,
  authAxios,
};
