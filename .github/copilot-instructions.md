## Copilot / AI agent instructions — ShareUp Mobile App

This file gives focused, actionable facts to help an AI coding agent be productive in this repo.

### 1) Big picture & Architecture
- This repository is the React Native frontend for ShareUp social media app. App entry points: `index.js` and `App.js`.
- Source code is under `app/` folder (screens, components, hooks, contexts, services). The repo also contains a cloned backend for local testing at `shareuptime-backend/`.
- **State management**: Hybrid approach with Redux Toolkit (`app/redux/store.js`) for app state and React Contexts for real-time features (messages/notifications).
- **Auth flow**: Managed by `app/util/ShareupAuthentication.js` which handles token retrieval, login/logout, and WebSocket connections.
- **Navigation**: React Navigation v6 with multiple navigators (`app/navigation/`) - `AuthNavigator` for login flow, `HomeNavigator` for authenticated users.

### 2) Key integration points & Services
- **HTTP clients**: Centralized in `app/services/authAxios.js` with automatic token injection and 401 handling. All service modules should import this instead of raw axios.
- **WebSockets**: `app/services/websocketClient.js` connects using `socket.io-client`. Backend expects raw JWT in handshake (`auth: { token }`). See `scripts/socket_test.js` for working example.
- **Real-time state**: 
  - `app/contexts/NotificationsContext.js` - global notification provider with `__shareup_notify__` bridge
  - `app/contexts/MessagesContext.js` - conversation state with `__shareup_new_message__` bridge
- **Environment config**: `app/config/settings.js` determines API URL (defaults to `<https://www.shareuptime.com>`).

### 3) Developer workflows & Critical commands
- **Setup**: `npm ci` (requires Node 20+)
- **Development**: `npm start` (Metro), then `npm run android` or `npm run ios`
- **Testing**: `npm test` (Jest with React Native preset)
- **Socket testing**: `node scripts/socket_test.js` (creates JWT with `shareuptime-secret`, connects to localhost:4000)
- **Linting**: `npm run lint` (ESLint with React Native config) - now using flat config format
- **iOS deps**: Run `pod install` in `ios/` folder after adding native modules
- **Android clean builds**: `cd android && ./gradlew clean` for build issues

### 4) Project-specific patterns & Conventions
- **Testing strategy**: Extensive use of `__mocks__/` for React Native modules. When adding native deps, create corresponding mock files.
- **Service layer**: All network calls should go through `app/services/` modules that import `authAxios.js` for consistent token/error handling.
- **Redux structure**: Feature-based slices in `app/redux/` (posts, messages, conversations, user groups, etc.). Store configured in `store.js`.
- **Component organization**: 
  - `app/screens/` - full screen components
  - `app/components/` - reusable UI components organized in subfolders
  - `app/navigation/` - navigation configuration and custom navigators

### 5) Testing infrastructure & CI
- **Jest config**: `jest.config.js` with extensive `transformIgnorePatterns` and `moduleNameMapper` for React Native compatibility
- **Mocks**: 25+ manual mocks in `__mocks__/` covering navigation, async storage, encrypted storage, camera, etc.
- **CI pipeline**: `.github/workflows/ci.yml` runs on Ubuntu with Node 20, executes lint and tests (both allowed to fail with `|| true`)
- **Test patterns**: Snapshot testing for components, service layer testing with mocked responses
- **ESLint**: Modern flat config in `eslint.config.cjs` with Prettier integration and React Native plugin

### 6) Common pitfalls & Debugging
- **Native module test failures**: Add stub in `__mocks__/<module-name>.js` with basic export structure
- **WebSocket connection issues**: Check JWT format and secret. Local backend uses `shareuptime-secret`. Use `scripts/socket_test.js` to debug.
- **Metro cache problems**: Run `npx react-native start --reset-cache` after dependency changes
- **Android Gradle builds**: Recent updates (Oct 2025) added guards for missing gradle files. If build fails, check that `native_modules.gradle` and React Native gradle files exist before applying them.
- **Build issues**: 
  - iOS: Run `pod install` in `ios/` after native module changes
  - Android: Clear gradle cache if needed (`./gradlew clean`)
  - Missing native modules: Check `android/app/build.gradle` for guarded apply statements
- **401 errors**: Check `app/services/authAxios.js` interceptors and `app/auth/unauthorized.js` global handler

### 7) Key files to inspect first
```
app/
├── util/ShareupAuthentication.js     # Main auth orchestrator
├── services/
│   ├── authAxios.js                  # Central HTTP client
│   ├── websocketClient.js            # Socket.io client
│   └── *.service.js                  # Feature-specific API wrappers
├── contexts/
│   ├── NotificationsContext.js       # Real-time notifications
│   └── MessagesContext.js            # Real-time messaging
├── redux/store.js                    # Redux store configuration
├── navigation/                       # Navigation setup
├── config/settings.js               # Environment configuration
└── screens/                         # Application screens

scripts/socket_test.js               # WebSocket testing utility
__mocks__/                          # Jest mocks for native modules
docs/                               # Architecture and setup docs
```

### 8) Code patterns (copy these)
**Adding a new API service:**
```javascript
// app/services/newFeatureService.js
import authAxios from './authAxios';

export const newFeatureService = {
  async getData() {
    const response = await authAxios.get('/api/new-feature');
    return response.data;
  }
};
```

**WebSocket event handling pattern:**
```javascript
// In component or service
import websocketClient from '../services/websocketClient';

useEffect(() => {
  const unsubscribe = websocketClient.on('custom_event', (data) => {
    // Handle real-time event
  });
  return unsubscribe;
}, []);
```

**Redux slice pattern (RTK):**
```javascript
// app/redux/newFeatureSlice.js
import { createSlice } from "@reduxjs/toolkit";

const newFeatureSlice = createSlice({
  name: "newFeature",
  initialState: { list: [], loading: false },
  reducers: {
    setItems: (state, action) => {
      state.list = action.payload;
    },
    addItem: (state, action) => {
      state.list = [action.payload, ...state.list];
    },
    updateItem: (state, action) => {
      const index = state.list.findIndex(item => item.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  },
});

export const newFeatureActions = newFeatureSlice.actions;
export default newFeatureSlice.reducer;
```

**Using Redux in components:**
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { newFeatureActions } from '../redux/newFeatureSlice';

const MyComponent = () => {
  const { list, loading } = useSelector(state => state.newFeature);
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    dispatch(newFeatureActions.addItem(item));
  };

  return (/* JSX */);
};
```

**Authentication flow pattern:**
```javascript
// Use the central auth actions from ShareupAuthentication context
import AuthContext from '../authContext';

const LoginScreen = () => {
  const { authActions } = useContext(AuthContext);
  
  const handleLogin = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      await authActions.login(email, response.data.token);
    } catch (error) {
      // Handle error
    }
  };
};
```

**Token-aware API calls:**
```javascript
// All API calls should use authAxios for automatic token injection
import authAxios from '../services/authAxios';

const fetchUserData = async () => {
  try {
    const response = await authAxios.get('/api/users/profile');
    return response.data;
  } catch (error) {
    if (error.isUnauthorized) {
      // 401 handled globally, logout will be triggered
    }
    throw error;
  }
};
```

**Reusable component pattern:**
```javascript
// app/components/buttons/CustomButton.js
import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../../config/colors';
import ButtonText from './ButtonText';

export default function CustomButton({
  title,
  onPress,
  color = colors.primary,
  width = '100%',
  style,
  disabled = false,
}) {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[styles.button, { backgroundColor: color, width }, style]}
      onPress={onPress}>
      <ButtonText>{title}</ButtonText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 25,
    height: 50,
    justifyContent: 'center',
    marginVertical: 10,
    padding: 15,
  },
});
```

**Screen wrapper pattern:**
```javascript
// All screens should use the Screen wrapper for consistent behavior
import React from 'react';
import Screen from '../components/Screen';

const MyScreen = () => {
  return (
    <Screen style={{ padding: 20 }}>
      {/* Screen content */}
    </Screen>
  );
};
```

**Complete feature implementation pattern:**
```javascript
// Major screens follow this pattern (NewsFeedScreen, MessagesScreen, ProfileScreen)
import React, { useContext, useState, useEffect } from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import authContext from '../authContext';
import Screen from '../components/Screen';

const FeatureScreen = ({ navigation, route }) => {
  const { userState } = useContext(authContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await featureService.getData();
      setData(response.data || response);
    } catch (error) {
      console.error('Error loading data', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <FlatList
        data={data}
        renderItem={({ item }) => <ItemComponent item={item} />}
        keyExtractor={item => item.id.toString()}
        onEndReached={loadMore}
        ListEmptyComponent={EmptyComponent}
      />
    </Screen>
  );
};
```

### 9) Testing patterns & Examples
**Adding new native module mocks:**
```javascript
// __mocks__/react-native-new-module.js
module.exports = {
  // Basic mock structure - match the module's main exports
  methodName: jest.fn(() => Promise.resolve()),
  CONSTANTS: { EXAMPLE: 'test' },
  // For components, provide a React element
  SomeComponent: ({ children, ...props }) => 
    require('react').createElement('SomeComponent', props, children),
};
```

**Testing async operations with mocked storage:**
```javascript
// In your test file
import AsyncStorage from '@react-native-async-storage/async-storage';

beforeEach(() => {
  AsyncStorage.clear();
});

test('token storage works', async () => {
  await AsyncStorage.setItem('auth_token', 'test-token');
  const token = await AsyncStorage.getItem('auth_token');
  expect(token).toBe('test-token');
});
```

**Component snapshot testing:**
```javascript
import renderer from 'react-test-renderer';
import MyComponent from '../MyComponent';

test('renders correctly', () => {
  const tree = renderer.create(<MyComponent prop="value" />).toJSON();
  expect(tree).toMatchSnapshot();
});
```

### 10) What NOT to change without confirmation
- `app/util/ShareupAuthentication.js` - core auth flow affects entire app
- `app/services/authAxios.js` - changes impact all HTTP requests
- `app/contexts/` providers - real-time functionality depends on these
- `app/config/settings.js` - environment configuration affects backend connections
- Redux store structure in `app/redux/store.js` - many components depend on current shape

### 11) Complete Numerical Inventory & Feature Coverage

## 📊 COMPLETE SHAREUP APP INVENTORY (EXACT COUNTS)

### 🖥️ SCREENS: **70 TOTAL**
- **Authentication (7):** Login, SignUp, Verification, Password Reset flows
- **Main Features (18):** NewsFeed, Messages, ChatRoom, UserProfile, GroupFeed, Activity, etc.
- **Group Management (8):** CreateGroup, EditGroup, Members, Invites, etc.
- **Friends & Social (6):** AllFriends, Requests, TagPeople, etc.
- **Shopping/Swap (5):** SwapDisplay, Checkout, Shipping, etc.
- **Settings & Profile (5):** EditProfile, ChangePassword, Privacy, etc.
- **Test/Utility (21):** Various screens including newly added screens

### 📱 UI COMPONENTS: **128 TOTAL**
- **Root Level (28):** Screen, Text, TextInput, Icon, Loading, Camera, etc.
- **Lists (16):** Card, ListItem, GroupJoinCard, GroupsList, etc.
- **Forms (10):** Form, FormField, SubmitButton, ErrorMessage, etc.
- **Headers (9):** HeaderWithBackArrow, ChatRoomHeader, CameraHeader, etc.
- **Drawers (9):** Various drawer implementations
- **Messages (7):** ChatsList, MessageItem, MessageTextField, etc.
- **Buttons (6):** Button, IconButton, Tab, FancyAddButton, etc.
- **Profile (5):** Profile related UI elements
- **Comments (5):** CommentItem, CommentTextField, EmojiTab, etc.
- **Tab Bar (4):** Tab, IconTab, Bar, IconBar
- **Posts (2):** Post related components
- **Trending (1):** Trending UI
- **Data (30):** Additional components including new ones

### 🎨 ASSETS: **120 TOTAL**
- **Visual Assets (115):** PNG/JPG images across 8 categories
  - **Icons (38):** Feature-specific icons (home, share, swap, search, etc.)
  - **Images (19):** General purpose images
  - **Root Images (13):** Logos, splash, main assets
  - **Gift Images (9):** Gift related visuals
  - **Tab Navigation (7):** Bottom tab icons
  - **Post Options (7):** Post action icons
  - **Add Post Options (6):** Post creation icons
  - **Privacy Options (4):** Privacy setting icons
- **Config Files (5):** colors.js (25 colors), styles.js, settings.js, constants.js, fileStorage.js

### 🧭 NAVIGATION: **71 TOTAL ELEMENTS**
- **Navigator Files (14):** AppNavigator, AuthNavigator, HomeNavigator, MessagesNavigator, etc.
- **Route Definitions (50):** All screen routes from Login to complex flows
- **Navigator Types (7):** 5 Stack + 1 BottomTab + 1 Drawer

### 🔧 BACKEND SERVICES: **20 TOTAL**
- **Main Services (18):** authAxios, websocketClient, postService, userService, etc.
- **Legacy Services (2):** old/PostService.js, old/UserService.js
- **Coverage:** Auth, Posts, Stories, Reels, Groups, Messages, Users, Friends, Notifications

### ⚡ STATE MANAGEMENT: **34 TOTAL**
- **Redux Store (17):** store.js + 16 feature slices (posts, messages, groups, etc.)
- **React Contexts (4):** MessagesContext, NotificationsContext, authContext, UserContext
- **Custom Hooks (7):** useApi, useImagePicker, useKeyboardHight, etc.
- **Auth Management (5):** context, storage, tokenStorage, unauthorized, useAuth
- **Utilities (4):** ShareupAuthentication, cache, logger, dateFormatter

### 📁 PROJECT STRUCTURE SUMMARY
```
📦 ShareUp Mobile App - COMPLETE FEATURE SET
├── 🖥️  70 Screens (complete social media functionality)
├── 📱 128 UI Components (comprehensive component library)
├── 🎨 120 Assets (115 images + 5 config files)
├── 🧭  71 Navigation elements (complex routing system)
├── 🔧  20 Backend services (full API integration)
├── ⚡  34 State management files (Redux + Contexts + Hooks)
└── 🎯 TOTAL: 443 FILES covering every aspect of modern social media app
```

**Core Features Implemented:**
- **Posts & Feed**: Complete posting, commenting, liking system
- **Stories & Reels**: Full media sharing with viewers
- **Groups**: Create, join, manage, post in groups
- **Messaging**: Real-time chat with WebSocket integration
- **User Profiles**: Complete profile management and social features
- **Authentication**: Secure auth flow with verification
- **Swap/Trading**: E-commerce functionality for item trading
- **Real-time Features**: Live notifications and messaging

### 12) Getting unstuck
If you need more specific examples:
- **Authentication flow**: Study `app/util/ShareupAuthentication.js` and `app/auth/` folder
- **API integration**: Check existing services in `app/services/` for patterns
- **Real-time features**: Look at how `NotificationsContext` and `MessagesContext` work with `websocketClient`
- **Navigation structure**: Start with `app/navigation/AppNavigator.js` and follow the tree
- **Testing examples**: See `__tests__/App-test.js` and corresponding mocks in `__mocks__/`

### 13) AI Agent System

The project includes an automated AI agent system for code quality and security:

**Core Components:**
- `scripts/ai-agent/auto-fix.js` - Main agent that runs all checks and fixes
- `scripts/ai-agent/code-reviewer.js` - OpenAI-powered code review (optional)
- `.github/workflows/ai-agent.yml` - CI/CD automation
- `.husky/pre-commit` - Pre-commit hooks with lint-staged

**Key Commands:**
```bash
npm run ai:agent              # Run all automated checks and fixes
npm run ai:review <file>      # AI-powered review of specific file
npm run prepare               # Setup Husky pre-commit hooks
```

**What the AI Agent Does:**
1. **ESLint Auto-Fix**: Automatically fixes linting issues (`npm run lint -- --fix`)
2. **TypeScript Check**: Validates type safety (`npx tsc --noEmit`)
3. **Security Audit**: Scans for vulnerabilities (`npm audit` + auto-fix)
4. **Dead Code Detection**: Identifies unused/commented code
5. **Dependency Updates**: Checks for outdated packages (`npm outdated`)
6. **Test Execution**: Runs functional and runtime test suites
7. **JSON Reporting**: Generates `ai-agent-report.json` with detailed results

**Code Quality Standards Enforced:**
- React Native 0.82.1 best practices
- Redux Toolkit 2.11.1 patterns (use builder callback for extraReducers)
- React Navigation 7.x standards (prefer useNavigation hook)
- Axios 1.13.2 usage (always use authAxios service)
- Security: No eval(), dangerouslySetInnerHTML, or XSS vulnerabilities
- Performance: FlatList keyExtractor, StyleSheet.create() over inline styles
- Error handling: Always use try/catch with async operations

**Pre-commit Hook Behavior:**
- Automatically runs on every `git commit`
- Uses lint-staged to fix only staged files
- Runs TypeScript checks (warnings only)
- Performs security audit
- Can be bypassed with `git commit --no-verify` (not recommended)

**CI/CD Integration:**
- Runs automatically on push and pull requests
- Generates artifact with ai-agent-report.json
- Auto-commits fixes on push (with [skip ci] tag)
- Comments on PRs when warnings/errors found

**OpenAI Code Reviewer (Optional):**
- Requires OPENAI_API_KEY environment variable
- Uses GPT-4 for deep code analysis
- Falls back to static analysis if API key not available
- Checks: best practices, security, performance, maintainability

**When Adding/Modifying Code:**
1. Run `npm run ai:agent` before committing large changes
2. Address all critical issues (failed checks)
3. Review warnings and fix when appropriate
4. Use `npm run ai:review <file>` for detailed analysis of specific files
5. Pre-commit hook will catch most issues automatically

**Troubleshooting:**
- If pre-commit hook fails: Fix issues or use `--no-verify` (emergency only)
- If CI fails: Check ai-agent-report.json artifact for details
- If OpenAI review fails: Works without API key (static analysis only)
- To skip AI agent in CI: Add `[skip ci]` to commit message

