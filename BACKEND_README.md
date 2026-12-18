# ShareUpTime Mobile App Backend

## Overview

ShareUpTime Mobile App is a comprehensive React Native application integrated with ShareUpTime.com backend infrastructure. This document outlines the backend architecture, API endpoints, and integration specifications for the mobile application.

## Architecture

### Backend Infrastructure

- **Base URL**: `<https://shareuptime.com/api`>
- **Authentication**: JWT Token-based authentication
- **Real-time Communication**: WebSocket integration
- **Deep Links**: `shareuptime://` protocol support

### Mobile App Statistics (new_dev branch)

- **Screens**: 70 total screens
- **Components**: 132 reusable components
- **Assets**: 140 media assets (images, icons, emojis)
- **Services**: 20 API service modules

## Authentication System

### JWT Token Management

- Secure token storage using EncryptedStorage
- Automatic token refresh mechanism
- 401 error handling with re-authentication
- Token injection in all authenticated requests

### Auth Endpoints

````http
POST /auth/login
POST /auth/register
POST /auth/refresh
POST /auth/logout
GET  /auth/profile
PUT  /auth/profile

```http

## API Services

### Core Services

1. **AuthService** - User authentication and session management
2. **UserService** - User profile and account operations
3. **MessageService** - Chat and messaging functionality
4. **NotificationService** - Push notifications and alerts
5. **FriendService** - Friend requests and social connections
6. **GroupService** - Group management and collaboration
7. **EmployeeService** - Employee data and time tracking
8. **TimeService** - Time entry and tracking operations
9. **LocationService** - GPS and location-based features
10. **ChatService** - Real-time chat implementation
11. **HangShareService** - Social sharing features
12. **Share** - General sharing capabilities

### API Base Configuration

```javascript
const API_CONFIG = {
  development: {
    baseURL: '<https://shareuptime.com/api',>
    timeout: 30000,
    websocketURL: 'wss://shareuptime.com/ws'
  },
  production: {
    baseURL: '<https://shareuptime.com/api',>
    timeout: 30000,
    websocketURL: 'wss://shareuptime.com/ws'
  }
};

```text

## Real-time Features

### WebSocket Integration

- Connection management with exponential backoff
- Event-driven architecture for real-time updates
- Automatic reconnection on connection loss
- Message queuing during offline periods

### Supported Events

- `message_received` - New chat messages
- `friend_request` - Friend request notifications
- `time_update` - Time tracking updates
- `location_update` - Location sharing updates
- `group_activity` - Group-related activities

## Mobile App Structure

### Screen Categories

1. **Authentication** (8 screens)
   - Login, Register, Password Reset, Profile Setup
2. **Dashboard** (12 screens)
   - Home, Stats, Quick Actions, Settings
3. **Time Tracking** (15 screens)
   - Timer, History, Reports, Projects
4. **Social** (18 screens)
   - Friends, Groups, Chat, Sharing
5. **Profile** (10 screens)
   - User Profile, Settings, Preferences
6. **Utilities** (7 screens)
   - Camera, Map, Notifications, Help

### Component Library

- **UI Components**: 45 reusable UI elements
- **Form Components**: 23 input and validation components
- **Navigation**: 18 navigation-related components
- **Media**: 12 image and video handling components
- **Utility**: 34 helper and utility components

### Asset Management

- **Images**: 85 PNG/JPG files
- **Icons**: 32 vector icons
- **Emojis**: 15 custom emoji sets
- **Player Icons**: 8 game/activity icons

## Deep Link Configuration

### Android Intent Filters

```xml
<intent-filter android:autoVerify="true">
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="shareuptime" />
</intent-filter>

```text

### Supported Deep Links

- `shareuptime://login` - Direct to login screen
- `shareuptime://profile/{userId}` - User profile view
- `shareuptime://chat/{conversationId}` - Chat conversation
- `shareuptime://group/{groupId}` - Group details
- `shareuptime://timer` - Time tracking interface

## Security Features

### Data Protection

- Encrypted storage for sensitive data
- JWT token security with refresh mechanism
- HTTPS-only communication
- Input validation and sanitization

### Privacy Controls

- Location sharing permissions
- Chat message encryption
- Friend request privacy settings
- Data export and deletion options

## Development Environment

### Prerequisites

- Node.js 18+
- React Native 0.82.0
- Android SDK 34
- iOS 14+ support

### Environment Configuration

```javascript
// app/config/settings.js
export const API_SETTINGS = {
  BASE_URL: '<https://shareuptime.com/api',>
  WS_URL: 'wss://shareuptime.com/ws',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3
};

```text

### Key Dependencies

- `@react-navigation/native` - Navigation system
- `react-native-encrypted-storage` - Secure storage
- `react-native-gifted-chat` - Chat interface
- `react-native-vector-icons` - Icon library
- `react-native-reanimated` - Animations

## Testing

### Test Coverage

- Unit tests for all service modules
- Integration tests for API endpoints
- UI component testing with Jest
- End-to-end testing for critical flows

### Mock Services

- Complete mock implementations for development
- Offline testing capabilities
- Automated testing pipelines

## Deployment

### Build Configuration

- Environment-specific builds
- Code signing for iOS/Android
- Automated CI/CD pipeline
- Performance monitoring integration

### Release Process

1. Code review and testing
2. Build generation for both platforms
3. Internal testing and QA
4. App store submission
5. Production deployment monitoring

## Support and Maintenance

### Monitoring

- Crash reporting and analytics
- Performance metrics tracking
- User engagement analytics
- API response time monitoring

### Updates

- Over-the-air updates for minor changes
- App store updates for major releases
- Backward compatibility maintenance
- Security patch management

---

## Contact Information

For technical support or integration questions, please contact the ShareUpTime development team.

**Last Updated**: January 2025
**Version**: 2.0.0 (new_dev branch)
**Backend**: ShareUpTime.com Infrastructure
````
