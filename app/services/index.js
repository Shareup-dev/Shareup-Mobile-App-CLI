```javascript
// Central service aggregator
// Prefer importing services from this module to keep imports consistent across the app.

import authService from './authService';
import userService from './userService';
import postService from './postService';
import messageService from './messageService';
import notificationService from './notificationService';
import websocketClient from './websocketClient';
import authAxios from './authAxios';

export {
  authService,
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

```
