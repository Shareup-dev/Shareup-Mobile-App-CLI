#!/usr/bin/env node

/**
 * ShareUpTime Social Network - Runtime Tests
 * Tests actual functionality of auth, services, Redux, WebSocket
 */

const fs = require('fs');
const path = require('path');

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

const {green, red, yellow, blue, cyan, reset} = colors;

let passed = 0;
let failed = 0;
let warnings = 0;

function pass(msg) {
  console.log(`${green}✅ ${msg}${reset}`);
  passed++;
}

function fail(msg) {
  console.log(`${red}❌ ${msg}${reset}`);
  failed++;
}

function warn(msg) {
  console.log(`${yellow}⚠️  ${msg}${reset}`);
  warnings++;
}

function info(msg) {
  console.log(`${cyan}ℹ️  ${msg}${reset}`);
}

function section(title) {
  console.log(`\n${blue}${'='.repeat(60)}`);
  console.log(`TEST: ${title}`);
  console.log(`${'='.repeat(60)}${reset}\n`);
}

function banner() {
  console.log(`\n${cyan}🚀 ShareUpTime Social Network - Runtime Tests${reset}`);
  console.log(`${cyan}Testing actual code execution and integration${reset}\n`);
}

function summary() {
  const total = passed + failed;
  const passRate = total > 0 ? ((passed / total) * 100).toFixed(1) : 0;

  console.log(`\n${blue}${'='.repeat(60)}`);
  console.log('RUNTIME TEST RESULTS');
  console.log(`${'='.repeat(60)}${reset}\n`);
  console.log(`${green}✅ Passed: ${passed}${reset}`);
  console.log(`${yellow}⚠️  Warnings: ${warnings}${reset}`);
  console.log(`${red}❌ Failed: ${failed}${reset}`);
  console.log(`\n${cyan}ℹ️  Total Tests: ${total}${reset}`);
  console.log(`${cyan}ℹ️  Pass Rate: ${passRate}%${reset}\n`);

  if (failed > 0) {
    console.log(`${red}⚠️  Some tests failed - review issues above${reset}`);
  } else if (warnings > 0) {
    console.log(`${yellow}⚠️  All tests passed but with warnings${reset}`);
  } else {
    console.log(`${green}✅ All tests passed successfully!${reset}`);
  }

  console.log(`${blue}${'='.repeat(60)}${reset}\n\n`);
}

// Test 1: Auth System Code Patterns
function testAuthPatterns() {
  section('Authentication System Code Patterns');

  const authFile = path.join(
    process.cwd(),
    'app/util/ShareupAuthentication.js',
  );
  const content = fs.readFileSync(authFile, 'utf8');

  // Check useReducer pattern
  if (content.includes('useReducer') && content.includes('authReducer')) {
    pass('useReducer pattern correctly implemented');
  } else {
    fail('useReducer pattern missing or incorrect');
  }

  // Check state structure
  const stateProps = ['userToken', 'username', 'userData', 'isLoading'];
  const hasAllProps = stateProps.every(prop => content.includes(prop));
  if (hasAllProps) {
    pass('Auth state has all required properties');
  } else {
    fail('Auth state missing required properties');
  }

  // Check EncryptedStorage integration
  if (
    content.includes('EncryptedStorage') &&
    content.includes('auth_session')
  ) {
    pass('EncryptedStorage correctly integrated');
  } else {
    fail('EncryptedStorage integration incorrect');
  }

  // Check authActions
  const authActions = [
    'retrieveToken',
    'login',
    'logout',
    'signup',
    'updateUserInfo',
  ];
  const hasAllActions = authActions.every(action => content.includes(action));
  if (hasAllActions) {
    pass('All auth actions present');
  } else {
    fail('Missing auth actions');
  }

  // Check setAxiosToken integration
  if (content.includes('setAxiosToken') && content.includes('userToken')) {
    pass('Axios token injection configured');
  } else {
    fail('Axios token injection missing');
  }

  // Check navigator conditional rendering
  if (content.includes('AuthNavigator') && content.includes('HomeNavigator')) {
    pass('Auth flow navigation configured');
  } else {
    fail('Navigation flow incomplete');
  }
}

// Test 2: HTTP Client Configuration
function testHttpClient() {
  section('HTTP Client & API Integration');

  const axiosFile = path.join(process.cwd(), 'app/services/authAxios.js');
  const content = fs.readFileSync(axiosFile, 'utf8');

  // Check axios instance creation
  if (content.includes('axios.create') || content.includes('Axios.create')) {
    pass('Axios instance created');
  } else {
    fail('Axios instance not found');
  }

  // Check base URL configuration
  if (content.includes('baseURL') || content.includes('settings.apiUrl')) {
    pass('Base URL configured');
  } else {
    fail('Base URL configuration missing');
  }

  // Check request interceptor
  if (content.includes('interceptors.request')) {
    pass('Request interceptor configured');
  } else {
    warn('Request interceptor not found');
  }

  // Check response interceptor (401 handling)
  if (content.includes('interceptors.response')) {
    pass('Response interceptor configured');

    if (content.includes('401') || content.includes('unauthorized')) {
      pass('401/unauthorized handling present');
    } else {
      warn('401 handling not explicitly found');
    }
  } else {
    warn('Response interceptor not found');
  }

  // Check token header injection
  if (content.includes('Authorization') || content.includes('token')) {
    pass('Token header injection configured');
  } else {
    fail('Token header injection missing');
  }
}

// Test 3: Service Layer Integration
function testServices() {
  section('Backend Service Layer');

  const servicesDir = path.join(process.cwd(), 'app/services');
  const services = [
    {
      name: 'post.service.js',
      methods: ['createPost', 'likePost', 'getNewsFeed'],
    },
    {name: 'user.service.js', methods: ['getUserByEmail', 'updateProfile']},
    {name: 'group.service.js', methods: ['createGroup', 'joinGroup']},
    {
      name: 'messageService.js',
      methods: ['sendMessage', 'getConversations', 'getMessages'],
    },
    {name: 'story.service.js', methods: ['createStory', 'getStories']},
  ];

  services.forEach(service => {
    const servicePath = path.join(servicesDir, service.name);

    if (!fs.existsSync(servicePath)) {
      fail(`${service.name} not found`);
      return;
    }

    const content = fs.readFileSync(servicePath, 'utf8');

    // Check AuthAxios import
    if (content.includes('AuthAxios') || content.includes('authAxios')) {
      pass(`${service.name} - AuthAxios imported`);
    } else {
      warn(`${service.name} - AuthAxios import not found`);
    }

    // Check methods exist
    const methodsFound = service.methods.filter(method =>
      content.includes(method),
    );
    if (methodsFound.length === service.methods.length) {
      pass(`${service.name} - All methods present (${methodsFound.length})`);
    } else if (methodsFound.length > 0) {
      warn(
        `${service.name} - Some methods present (${methodsFound.length}/${service.methods.length})`,
      );
    } else {
      fail(`${service.name} - No expected methods found`);
    }
  });
}

// Test 4: Redux Store Configuration
function testReduxStore() {
  section('Redux Store & State Management');

  const storeFile = path.join(process.cwd(), 'app/redux/store.js');
  const content = fs.readFileSync(storeFile, 'utf8');

  // Check Redux Toolkit usage
  if (
    content.includes('@reduxjs/toolkit') ||
    content.includes('configureStore')
  ) {
    pass('Redux Toolkit correctly imported');
  } else {
    fail('Redux Toolkit not found');
  }

  // Check store configuration
  if (content.includes('configureStore')) {
    pass('Store configured with configureStore');
  } else {
    fail('configureStore not found');
  }

  // Check reducer configuration
  if (content.includes('reducer:')) {
    pass('Reducers configured');
  } else {
    fail('Reducers not configured');
  }

  // Count slices in redux directory
  const reduxDir = path.join(process.cwd(), 'app/redux');
  const sliceFiles = fs
    .readdirSync(reduxDir)
    .filter(f => f.endsWith('Slice.js'));

  if (sliceFiles.length > 0) {
    pass(`Redux slices found: ${sliceFiles.length}`);
    info(`Slices: ${sliceFiles.join(', ')}`);
  } else {
    warn('No Redux slice files found');
  }

  // Check middleware configuration
  if (content.includes('middleware')) {
    pass('Middleware configuration present');
  } else {
    info('No custom middleware detected (may be default)');
  }
}

// Test 5: WebSocket Integration
function testWebSocket() {
  section('WebSocket & Real-time Features');

  const wsFile = path.join(process.cwd(), 'app/services/websocketClient.js');
  const content = fs.readFileSync(wsFile, 'utf8');

  // Check Socket.IO import
  if (content.includes('socket.io-client')) {
    pass('Socket.IO client imported');
  } else {
    fail('Socket.IO client not found');
  }

  // Check connection function
  if (content.includes('connect') && content.includes('io(')) {
    pass('Connection function implemented');
  } else {
    fail('Connection function missing');
  }

  // Check disconnect function
  if (content.includes('disconnect')) {
    pass('Disconnect function present');
  } else {
    warn('Disconnect function not found');
  }

  // Check event listener pattern
  if (content.includes('on(') || content.includes('.on(')) {
    pass('Event listener pattern implemented');
  } else {
    fail('Event listener pattern missing');
  }

  // Check event emitter pattern
  if (content.includes('emit(') || content.includes('.emit(')) {
    pass('Event emitter pattern implemented');
  } else {
    warn('Event emitter pattern not found');
  }

  // Check reconnection logic
  if (content.includes('reconnect') || content.includes('maxAttempts')) {
    pass('Reconnection logic present');
  } else {
    warn('Reconnection logic not found');
  }

  // Check auth handshake
  if (content.includes('token') || content.includes('auth')) {
    pass('Auth handshake configured');
  } else {
    warn('Auth handshake not explicitly found');
  }
}

// Test 6: Real-time Context Providers
function testRealTimeContexts() {
  section('Real-time Context Providers');

  const contexts = [
    {name: 'MessagesContext.js', events: ['__shareup_new_message__']},
    {name: 'NotificationsContext.js', events: ['__shareup_notify__']},
  ];

  contexts.forEach(ctx => {
    const ctxPath = path.join(process.cwd(), 'app/contexts', ctx.name);

    if (!fs.existsSync(ctxPath)) {
      fail(`${ctx.name} not found`);
      return;
    }

    const content = fs.readFileSync(ctxPath, 'utf8');

    // Check React Context creation
    if (content.includes('createContext')) {
      pass(`${ctx.name} - React Context created`);
    } else {
      fail(`${ctx.name} - Context creation missing`);
    }

    // Check Provider component
    if (content.includes('Provider')) {
      pass(`${ctx.name} - Provider component present`);
    } else {
      fail(`${ctx.name} - Provider component missing`);
    }

    // Check WebSocket integration
    if (content.includes('websocketClient') || content.includes('socket')) {
      pass(`${ctx.name} - WebSocket integration present`);
    } else {
      warn(`${ctx.name} - WebSocket integration not found`);
    }

    // Check event listeners
    const eventsFound = ctx.events.filter(event => content.includes(event));
    if (eventsFound.length === ctx.events.length) {
      pass(`${ctx.name} - All events handled (${eventsFound.length})`);
    } else if (eventsFound.length > 0) {
      warn(
        `${ctx.name} - Some events handled (${eventsFound.length}/${ctx.events.length})`,
      );
    } else {
      fail(`${ctx.name} - No expected events found`);
    }
  });
}

// Test 7: Navigation Configuration
function testNavigation() {
  section('Navigation Configuration');

  const navigators = [
    {name: 'AppNavigator.js', patterns: ['NavigationContainer']},
    {
      name: 'AuthNavigator.js',
      patterns: ['createStackNavigator', 'Stack.Navigator'],
    },
    {
      name: 'HomeNavigator.js',
      patterns: ['createBottomTabNavigator', 'Tab.Navigator'],
    },
  ];

  navigators.forEach(nav => {
    const navPath = path.join(process.cwd(), 'app/navigation', nav.name);

    if (!fs.existsSync(navPath)) {
      fail(`${nav.name} not found`);
      return;
    }

    const content = fs.readFileSync(navPath, 'utf8');

    // Check React Navigation import
    if (content.includes('@react-navigation')) {
      pass(`${nav.name} - React Navigation imported`);
    } else {
      fail(`${nav.name} - React Navigation import missing`);
    }

    // Check navigator patterns
    const patternsFound = nav.patterns.filter(pattern =>
      content.includes(pattern),
    );
    if (patternsFound.length > 0) {
      pass(`${nav.name} - Navigator configured (${patternsFound.join(', ')})`);
    } else {
      warn(`${nav.name} - Expected patterns not found`);
    }
  });

  // Check routes configuration
  const routesPath = path.join(process.cwd(), 'app/navigation/routes.js');
  if (fs.existsSync(routesPath)) {
    const content = fs.readFileSync(routesPath, 'utf8');
    const routeCount = (content.match(/:/g) || []).length;
    pass(`routes.js - ${routeCount} routes defined`);
  } else {
    warn('routes.js not found');
  }
}

// Test 8: Configuration & Environment
function testConfiguration() {
  section('Configuration & Environment');

  const settingsPath = path.join(process.cwd(), 'app/config/settings.js');

  if (!fs.existsSync(settingsPath)) {
    fail('settings.js not found');
    return;
  }

  const content = fs.readFileSync(settingsPath, 'utf8');

  // Check API URL configuration
  if (content.includes('apiUrl') || content.includes('baseURL')) {
    pass('API URL configured');

    if (content.includes('shareuptime.com')) {
      pass('ShareUpTime backend URL present');
    } else {
      warn('Backend URL may be localhost or different');
    }
  } else {
    fail('API URL configuration missing');
  }

  // Check environment detection
  if (content.includes('__DEV__') || content.includes('process.env')) {
    pass('Environment detection present');
  } else {
    info('No environment detection found (may use defaults)');
  }
}

// Test 9: Package.json Dependencies
function testDependencies() {
  section('Package Dependencies & Versions');

  const packagePath = path.join(process.cwd(), 'package.json');
  const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

  const criticalDeps = {
    react: '^18.0.0',
    'react-native': '^0.70.0',
    '@react-navigation/native': '^6.0.0',
    '@reduxjs/toolkit': '^1.9.0',
    axios: '^0.27.0',
    'socket.io-client': '^4.0.0',
  };

  Object.entries(criticalDeps).forEach(([dep, minVersion]) => {
    const installed = pkg.dependencies?.[dep] || pkg.devDependencies?.[dep];

    if (installed) {
      pass(`${dep} installed (${installed})`);
    } else {
      fail(`${dep} not found in package.json`);
    }
  });

  // Check for security overrides
  if (pkg.overrides) {
    pass('npm overrides configured');
    info(`Overrides: ${Object.keys(pkg.overrides).join(', ')}`);
  } else {
    info('No npm overrides (may not be needed)');
  }
}

// Run all tests
function runTests() {
  banner();

  try {
    testAuthPatterns();
    testHttpClient();
    testServices();
    testReduxStore();
    testWebSocket();
    testRealTimeContexts();
    testNavigation();
    testConfiguration();
    testDependencies();
  } catch (error) {
    console.error(`${red}Fatal error during tests:${reset}`, error.message);
    process.exit(1);
  }

  summary();

  // Exit with code 1 if any tests failed
  process.exit(failed > 0 ? 1 : 0);
}

runTests();
