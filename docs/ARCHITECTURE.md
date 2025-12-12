# ShareUp Mobile App - Technical Architecture

**Version:** 2.0 (ShareUpTime.com Integration)  
**Last Updated:** October 21, 2025  
**React Native:** 0.82.1  
**React:** 18.2.0

## 📐 Architecture Overview

ShareUp is a full-featured social media mobile application built with React Native, integrating with the ShareUpTime.com backend infrastructure. The app follows a layered architecture with clear separation of concerns.

```text
┌─────────────────────────────────────────────────┐
│           React Native Application              │
├─────────────────────────────────────────────────┤
│  Presentation Layer (Screens & Components)      │
│  - 73 Screens                                   │
│  - 143 Components                               │
│  - 452 Assets                                   │
├─────────────────────────────────────────────────┤
│  State Management Layer                         │
│  - Redux Toolkit (16 slices)                   │
│  - React Contexts (4 contexts)                  │
│  - Custom Hooks (7 hooks)                       │
├─────────────────────────────────────────────────┤
│  Business Logic Layer                           │
│  - Services (26 services)                       │
│  - API Clients (authAxios, chatAxios)          │
│  - WebSocket Client (Socket.IO v4)             │
├─────────────────────────────────────────────────┤
│  Data Layer                                     │
│  - EncryptedStorage (tokens)                    │
│  - AsyncStorage (cache)                         │
│  - File System (media)                          │
├─────────────────────────────────────────────────┤
│  Backend Integration                            │
│  - REST API (https://www.shareuptime.com/api)  │
│  - WebSocket (wss://www.shareuptime.com)       │
│  - JWT Authentication                           │
└─────────────────────────────────────────────────┘

```text

## 🎯 Core Principles

1. **Modular Architecture**: Feature-based organization with clear boundaries
2. **Single Source of Truth**: Redux for app state, Contexts for real-time features
3. **Centralized API**: All HTTP requests go through authAxios for consistent token handling
4. **Real-time First**: WebSocket integration for live updates
5. **Offline Support**: Cache-first strategy with graceful degradation
6. **Type Safety**: PropTypes validation throughout the app
7. **Security**: Encrypted token storage, secure API communication

## 📁 Directory Structure

```text
app/
├── api/                    # Legacy API helpers (apisauce-based)
│   ├── client.js          # Base API client
│   ├── auth.js            # Auth API wrapper
│   └── users.js           # Users API wrapper
│
├── assets/                # Static resources (452 files)
│   ├── icons/            # Feature icons (38)
│   ├── images/           # General images (19)
│   ├── gift-images/      # Gift visuals (9)
│   └── ...               # Other categorized assets
│
├── auth/                  # Authentication infrastructure
│   ├── tokenStorage.js   # Secure token management (EncryptedStorage)
│   ├── storage.js        # Legacy auth storage
│   └── unauthorized.js   # Global 401 handler
│
├── components/           # Reusable UI components (143 total)
│   ├── buttons/         # Button components (6)
│   ├── cards/           # Card components (16)
│   ├── comments/        # Comment UI (5)
│   ├── drawer/          # Drawer components (9)
│   ├── forms/           # Form components (10)
│   ├── headers/         # Header components (9)
│   ├── lists/           # List components (16)
│   ├── messages/        # Message UI (7)
│   ├── profile/         # Profile UI (5)
│   ├── tab-bar/         # Tab bar components (4)
│   ├── Screen.js        # Base screen wrapper
│   ├── Text.js          # Styled text component
│   ├── Icon.js          # Icon wrapper
│   └── Loading.js       # Loading indicator
│
├── config/               # Configuration files
│   ├── settings.js      # Environment configuration
│   ├── colors.js        # Color palette (25 colors)
│   ├── styles.js        # Global styles
│   ├── constants.js     # App constants
│   └── fileStorage.js   # File storage config
│
├── contexts/            # React Context providers
│   ├── NotificationsContext.js  # Real-time notifications
│   └── MessagesContext.js       # Real-time messages
│
├── dates/               # Date utilities
│   └── dateFormatter.js # Date formatting helpers
│
├── hooks/               # Custom React hooks (7)
│   ├── useApi.js       # API call hook
│   ├── useImagePicker.js    # Image picker hook
│   ├── useImagesPicker.js   # Multiple images picker
│   ├── useKeyboardHight.js  # Keyboard height tracking
│   ├── useAuth.js      # Authentication hook
│   ├── useLocation.js  # Location services
│   └── useIsReachable.js    # Network reachability
│
├── navigation/          # Navigation configuration (14 navigators)
│   ├── AppNavigator.js      # Root navigator
│   ├── AuthNavigator.js     # Auth flow navigator
│   ├── HomeNavigator.js     # Main app navigator
│   ├── MessagesNavigator.js # Messages navigator
│   ├── GroupNavigator.js    # Groups navigator
│   ├── SwapNavigator.js     # Swap/Trade navigator
│   └── routes.js            # Route constants (50+ routes)
│
├── redux/               # Redux Toolkit state (17 files)
│   ├── store.js        # Store configuration
│   ├── postsSlice.js   # Posts state
│   ├── messagesSlice.js # Messages state
│   ├── groupsSlice.js  # Groups state
│   ├── userGroupsSlice.js  # User groups state
│   └── ...             # Other feature slices (16 total)
│
├── screens/            # Screen components (73 screens)
│   ├── LoginScreen.js
│   ├── SignUpScreen.js
│   ├── NewsFeedScreen.js
│   ├── MessagesScreen.js
│   ├── ChatRoomScreen.js
│   ├── UserProfileScreen.js
│   ├── CreateGroupScreen.js
│   └── ...             # 66 more screens
│
├── services/           # Backend service layer (26 services)
│   ├── authAxios.js   # Main HTTP client with JWT injection
│   ├── chatAxios.js   # Chat-specific HTTP client
│   ├── websocketClient.js  # Socket.IO client wrapper
│   │
│   ├── auth.service.js      # Authentication API
│   ├── user.service.js      # User management API
│   ├── post.service.js      # Posts API
│   ├── messageService.js    # Messages API (NEW)
│   ├── notificationService.js # Notifications API (NEW)
│   ├── GroupService.js      # Groups API (NEW)
│   ├── FriendService.js     # Friends API (NEW)
│   ├── EmployeeService.js   # Employees API (NEW)
│   │
│   ├── story.service.js     # Stories API
│   ├── Reels.service.js     # Reels API
│   ├── swap.service.js      # Swap/Trade API
│   ├── hangShare.service.js # Hang Share API
│   ├── group.service.js     # Group helpers
│   ├── chat.service.js      # Chat helpers
│   ├── profile.service.js   # Profile helpers
│   ├── friends.service.js   # Friends helpers
│   └── authHeader.js        # Auth header utilities
│
├── util/               # Utility functions
│   ├── ShareupAuthentication.js  # Main auth orchestrator
│   ├── cache.js       # Cache management
│   └── logger.js      # Logging utilities
│
├── authContext.js     # Auth context provider
└── UserContext.js     # User context provider

```text

## 🔄 Data Flow Architecture

### 1. Authentication Flow

```text
┌──────────────┐
│ LoginScreen  │
└──────┬───────┘
       │ 1. User credentials
       ▼
┌──────────────────┐
│ auth.service.js  │
└──────┬───────────┘
       │ 2. POST /api/auth/login
       ▼
┌────────────────────────┐
│ Backend API            │
│ (ShareUpTime.com)      │
└──────┬─────────────────┘
       │ 3. JWT token
       ▼
┌──────────────────┐
│ tokenStorage.js  │ (EncryptedStorage)
└──────┬───────────┘
       │ 4. Store token
       ▼
┌────────────────────────┐
│ ShareupAuthentication  │
└──────┬─────────────────┘
       │ 5. Update auth state
       ▼
┌──────────────────┐     ┌──────────────────┐
│ AuthContext      │────▶│ Redux Store      │
└──────┬───────────┘     └──────────────────┘
       │ 6. Navigate to home
       ▼
┌──────────────────┐
│ HomeNavigator    │
└──────────────────┘

```text

### 2. API Request Flow

```text
┌──────────────┐
│  Component   │
└──────┬───────┘
       │ 1. Call service method
       ▼
┌──────────────────┐
│  Service Layer   │ (e.g., post.service.js)
└──────┬───────────┘
       │ 2. Use AuthAxios
       ▼
┌──────────────────┐
│   authAxios.js   │
└──────┬───────────┘
       │ 3. Request interceptor
       │    - Get token from tokenStorage
       │    - Add Authorization header
       ▼
┌────────────────────────┐
│ Backend API            │
│ <https://www.shareuptime.com/api>
└──────┬─────────────────┘
       │ 4. Response
       ▼
┌──────────────────┐
│   authAxios.js   │
└──────┬───────────┘
       │ 5. Response interceptor
       │    - Check for 401
       │    - Handle errors
       ▼
┌──────────────────┐
│  Service Layer   │
└──────┬───────────┘
       │ 6. Return data
       ▼
┌──────────────────┐
│   Component      │
└──────┬───────────┘
       │ 7. Update UI/State
       ▼
┌──────────────────┐     ┌──────────────────┐
│  Redux Store     │     │  Local State     │
└──────────────────┘     └──────────────────┘

```text

### 3. Real-time Updates Flow

```text
┌────────────────────────┐
│ ShareupAuthentication  │
└──────┬─────────────────┘
       │ 1. On login
       ▼
┌──────────────────────┐
│ websocketClient.js   │
└──────┬───────────────┘
       │ 2. Connect with JWT
       ▼
┌────────────────────────┐
│ Backend WebSocket      │
│ wss://www.shareuptime.com
└──────┬─────────────────┘
       │ 3. Emit events
       ▼
┌──────────────────────┐
│ websocketClient.js   │
└──────┬───────────────┘
       │ 4. Event: 'notification' or 'message'
       ▼
┌────────────────────────────────────┐
│ ShareupAuthentication.js           │
│ - Forward to global bridge         │
│   - __shareup_notify__()           │
│   - __shareup_new_message__()      │
└──────┬─────────────────────────────┘
       │ 5. Context updates
       ▼
┌──────────────────────┐     ┌──────────────────────┐
│ NotificationsContext │     │  MessagesContext     │
└──────┬───────────────┘     └──────┬───────────────┘
       │                             │
       │ 6. Update state            │ 6. Update state
       ▼                             ▼
┌──────────────────────┐     ┌──────────────────────┐
│ ActivityScreen       │     │  MessagesScreen      │
└──────────────────────┘     └──────────────────────┘

```text

## 🗄️ State Management

### Redux Store Structure

```javascript
{
  posts: {
    list: [],
    loading: false,
    error: null
  },
  messages: {
    conversations: [],
    activeConversation: null,
    unreadCount: 0
  },
  groups: {
    list: [],
    activeGroup: null
  },
  userGroups: {
    joined: [],
    owned: []
  },
  // ... 12 more slices
}

```text

### Context Providers

1. **AuthContext** (`authContext.js`)
   - User authentication state
   - Auth actions (login, logout)
   - User data

1. **UserContext** (`UserContext.js`)
   - Current user profile
   - User preferences

1. **NotificationsContext** (`contexts/NotificationsContext.js`)
   - Real-time notifications
   - Notification count
   - Mark as read functionality

1. **MessagesContext** (`contexts/MessagesContext.js`)
   - Real-time message updates
   - Active conversation
   - Typing indicators

## 🌐 Backend Integration

### API Configuration

```javascript
// app/config/settings.js
const settings = {
  dev: {
    apiUrl: '<https://www.shareuptime.com'>
  },
  staging: {
    apiUrl: '<https://www.shareuptime.com'>
  },
  prod: {
    apiUrl: '<https://www.shareuptime.com'>
  }
};

```text

### HTTP Client Setup

```javascript
// app/services/authAxios.js
const baseURL = `${settings.apiUrl}/api`;

const AuthAxios = axios.create({
  baseURL,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
});

// JWT Token Injection
AuthAxios.interceptors.request.use(async (config) => {
  const token = await tokenStorage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 401 Error Handling
AuthAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      error.isUnauthorized = true;
      // Global logout triggered
    }
    return Promise.reject(error);
  }
);

```text

### WebSocket Client

```javascript
// app/services/websocketClient.js
import io from 'socket.io-client';

const connect = async () => {
  const token = await tokenStorage.getToken();
  
  socket = io('<https://www.shareuptime.com',> {
    transports: ['websocket', 'polling'],
    auth: { token },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  });
};

// Event Handlers
socket.on('notification', (data) => {
  // Broadcast to NotificationsContext
});

socket.on('message', (data) => {
  // Broadcast to MessagesContext
});

```text

## 🧩 Feature Modules

### 1. News Feed System

#### Components:

- `NewsFeedScreen.js` - Main feed
- `WritePost.js` - Post creation prompt
- `Card.js` - Post card component

#### Services:

- `post.service.js` - Post CRUD operations

#### Redux:

- `postsSlice.js` - Posts state management

#### Key Features:

- Infinite scroll pagination
- Like/Unlike with emoji reactions
- Comment & Reply
- Share post
- Save post

### 2. Messaging System

#### Components:

- `MessagesScreen.js` - Conversations list
- `ChatRoomScreen.js` - Active chat
- `ChatsList.js` - Message threads
- `MessageItem.js` - Individual message

#### Services:

- `messageService.js` - Message API
- `websocketClient.js` - Real-time messages

#### Context:

- `MessagesContext.js` - Live message updates

#### Key Features:

- Real-time messaging
- Read receipts
- Message deletion
- Conversation threading

### 3. Group Management

#### Components:

- `CreateGroupScreen.js` - Group creation
- `EditGroupScreen.js` - Group editing
- `GroupFeedScreen.js` - Group posts
- `GroupMembersScreen.js` - Member list

#### Services:

- `GroupService.js` - Group API
- `group.service.js` - Group helpers

#### Redux:

- `groupsSlice.js` - Groups state
- `userGroupsSlice.js` - User's groups

#### Key Features:

- Create/Edit/Delete groups
- Join/Leave groups
- Member management
- Group-specific posts

### 4. User Profile & Social

#### Components:

- `UserProfileScreen.js` - Profile view
- `EditProfileScreen.js` - Profile editing
- `AllFriendsScreen.js` - Friends list
- `FriendRequestsScreen.js` - Pending requests

#### Services:

- `user.service.js` - User API
- `FriendService.js` - Friends API
- `profile.service.js` - Profile helpers

#### Key Features:

- Profile customization
- Follow/Unfollow system
- Friend requests
- Mutual friends
- Block/Unblock users

### 5. Stories & Reels

#### Components:

- `StoryScreen.js` - Story viewer
- `ReelScreen.js` - Reel viewer
- `AddStoryScreen.js` - Story creation

#### Services:

- `story.service.js` - Stories API
- `Reels.service.js` - Reels API

#### Key Features:

- 24h story expiration
- Viewers list
- Story replies
- Reel creation & sharing

### 6. Swap/Trade System

#### Components:

- `SwapScreen.js` - Swap listings
- `SwapDisplayScreen.js` - Item details
- `SwapCategorySelector.js` - Category picker
- `CheckoutScreen.js` - Checkout flow

#### Services:

- `swap.service.js` - Swap API

#### Key Features:

- Item listing
- Category browsing
- Trade requests
- Shipping information

## 🔐 Security Architecture

### 1. Token Management

```javascript
// app/auth/tokenStorage.js
import EncryptedStorage from 'react-native-encrypted-storage';

export default {
  async storeToken(token) {
    await EncryptedStorage.setItem('auth_token', token);
  },
  
  async getToken() {
    return await EncryptedStorage.getItem('auth_token');
  },
  
  async removeToken() {
    await EncryptedStorage.removeItem('auth_token');
  }
};

```text

### 2. Authorization Flow

1. User logs in → JWT token received
2. Token stored in EncryptedStorage
3. Every API request includes: `Authorization: Bearer <token>`
4. Backend validates token on each request
5. On 401: Global logout triggered → User redirected to login

### 3. Secure Data Storage

- **Tokens**: EncryptedStorage (hardware-backed encryption)
- **Cache**: AsyncStorage (unencrypted, non-sensitive data only)
- **Media**: File system (public, no sensitive data)

## 📱 Navigation Architecture

### Navigation Hierarchy

```text
AppNavigator (Root)
├── AuthNavigator (Unauthenticated)
│   ├── LoginScreen
│   ├── SignUpScreen
│   ├── VerificationScreen
│   └── PasswordResetScreen
│
└── HomeNavigator (Authenticated)
    ├── BottomTabNavigator
    │   ├── NewsFeedScreen (Home Tab)
    │   ├── MessagesNavigator (Messages Tab)
    │   ├── AddPostScreen (+ Tab)
    │   ├── ActivityScreen (Notifications Tab)
    │   └── ProfileNavigator (Profile Tab)
    │
    ├── GroupNavigator (Stack)
    │   ├── GroupFeedScreen
    │   ├── CreateGroupScreen
    │   ├── EditGroupScreen
    │   └── GroupMembersScreen
    │
    ├── SwapNavigator (Stack)
    │   ├── SwapScreen
    │   ├── SwapDisplayScreen
    │   └── CheckoutScreen
    │
    └── Other Screens (Modal/Stack)
        ├── UserProfileScreen
        ├── ChatRoomScreen
        ├── StoryScreen
        └── ...

```text

### Navigation Types

1. **Stack Navigator** (7 instances)
   - AuthNavigator
   - HomeNavigator
   - MessagesNavigator
   - GroupNavigator
   - SwapNavigator
   - ProfileNavigator
   - SettingsNavigator

1. **Bottom Tab Navigator** (1 instance)
   - Main app navigation (5 tabs)

1. **Drawer Navigator** (1 instance)
   - Side menu for additional options

## 🧪 Testing Architecture

### Test Structure

```text
__tests__/
├── App-test.js           # App component tests
├── components/           # Component unit tests
├── services/             # Service layer tests
└── integration/          # Integration tests

__mocks__/
├── react-native.js
├── @react-native-async-storage/
├── @react-navigation/
├── react-native-encrypted-storage.js
└── ... (25+ mocks for native modules)

```text

### Testing Stack

- **Framework**: Jest
- **React Native**: React Test Renderer
- **Mocking**: Manual mocks for all native modules
- **Coverage**: Snapshots for UI components

## 🚀 Build & Deployment

### Development

```bash
# Install dependencies
npm ci

# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run tests
npm test

# Lint
npm run lint

```text

### Production Build

```bash
# Android APK
cd android
./gradlew assembleRelease

# iOS IPA
cd ios
pod install
xcodebuild -workspace shareup.xcworkspace -scheme shareup archive

```text

### Environment Configuration

```javascript
// .env (not in repo)
API_URL=<https://www.shareuptime.com>
NODE_ENV=production

```text

## 📊 Performance Optimization

### Strategies

1. **Code Splitting**: Feature-based lazy loading
2. **Image Optimization**: FastImage for caching
3. **List Virtualization**: FlatList with optimized rendering
4. **Redux Memoization**: Reselect for derived data
5. **Network Caching**: Cache-first strategy with stale-while-revalidate
6. **WebSocket Optimization**: Reconnection backoff, offline queue

### Key Metrics

- **App Size**: ~50MB (optimized)
- **Startup Time**: <2s (cold start)
- **Bundle Size**: Reduced 1MB after security fixes
- **Memory Usage**: <150MB average

## 🔄 Migration History

### ShareUp.qa → ShareUpTime.com (Oct 2025)

#### Major Changes:

1. Removed Backendless SDK → Direct REST API
2. Added WebSocket support (Socket.IO v4)
3. Secure token storage (EncryptedStorage)
4. Centralized HTTP client (authAxios)
5. Real-time contexts (Notifications, Messages)
6. 5 new services (Messages, Notifications, Groups, Friends, Employees)
7. Security fixes (20 vulnerabilities → 0)
8. React 17 → 18 upgrade
9. Redux Toolkit 1.8 → 2.9 upgrade

**Files Changed:** 200+  
**Lines Added:** +33,754  
**Lines Removed:** -42,291

## 📞 Support & Resources

- **Backend API**: <https://www.shareuptime.com/api>
- **Backend Repo**: <https://github.com/Shareup-dev/shareuptime-social-media>
- **API Docs**: `/backend/API_DOCUMENTATION.md`
- **Database Schema**: `/backend/DATABASE_SCHEMA.md`

---

**Architecture Version:** 2.0  
**Last Review:** October 21, 2025  
**Status:** Production Ready ✅
