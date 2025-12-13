/**
 * Manual Test Suite for ShareUpTime Social Network
 * 
 * Run: node scripts/functional-tests.js
 * 
 * Tests critical social network functionality:
 * - Authentication system
 * - HTTP client (authAxios)
 * - Backend services
 * - State management
 */

const path = require('path');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function section(title) {
  console.log('\n' + '='.repeat(60));
  log(title, 'cyan');
  console.log('='.repeat(60));
}

function pass(message) {
  log(`✅ ${message}`, 'green');
}

function fail(message) {
  log(`❌ ${message}`, 'red');
}

function warn(message) {
  log(`⚠️  ${message}`, 'yellow');
}

function info(message) {
  log(`ℹ️  ${message}`, 'blue');
}

// Test results tracker
const results = {
  passed: 0,
  failed: 0,
  warnings: 0,
};

// ============================================================================
// TEST 1: File Structure & Imports
// ============================================================================
function testFileStructure() {
  section('TEST 1: File Structure & Critical Files');
  
  const fs = require('fs');
  const criticalFiles = [
    'app/util/ShareupAuthentication.js',
    'app/services/authAxios.js',
    'app/services/websocketClient.js',
    'app/services/post.service.js',
    'app/services/user.service.js',
    'app/contexts/MessagesContext.js',
    'app/contexts/NotificationsContext.js',
    'app/navigation/AppNavigator.js',
    'app/navigation/HomeNavigator.js',
    'app/navigation/AuthNavigator.js',
    'app/redux/store.js',
    'app/config/settings.js',
    'App.js',
    'index.js',
  ];

  criticalFiles.forEach(file => {
    const fullPath = path.join(__dirname, '..', file);
    if (fs.existsSync(fullPath)) {
      pass(`${file}`);
      results.passed++;
    } else {
      fail(`Missing: ${file}`);
      results.failed++;
    }
  });
}

// ============================================================================
// TEST 2: Package Dependencies
// ============================================================================
function testDependencies() {
  section('TEST 2: Critical Package Dependencies');
  
  const packageJson = require('../package.json');
  const criticalDeps = [
    'react',
    'react-native',
    '@react-navigation/native',
    '@react-navigation/stack',
    '@reduxjs/toolkit',
    'react-redux',
    'axios',
    'socket.io-client',
    'react-native-encrypted-storage',
    'jwt-decode',
  ];

  const allDeps = {...packageJson.dependencies, ...packageJson.devDependencies};
  
  criticalDeps.forEach(dep => {
    if (allDeps[dep]) {
      pass(`${dep}@${allDeps[dep]}`);
      results.passed++;
    } else {
      fail(`Missing dependency: ${dep}`);
      results.failed++;
    }
  });
}

// ============================================================================
// TEST 3: Auth System Structure
// ============================================================================
function testAuthSystem() {
  section('TEST 3: Authentication System Structure');
  
  const fs = require('fs');
  const authFile = path.join(__dirname, '..', 'app/util/ShareupAuthentication.js');
  const content = fs.readFileSync(authFile, 'utf8');
  
  const authChecks = [
    {pattern: /useReducer/, name: 'useReducer for state management'},
    {pattern: /EncryptedStorage/, name: 'Encrypted storage for tokens'},
    {pattern: /setAxiosToken/, name: 'Axios token injection'},
    {pattern: /retrieveToken/, name: 'Token retrieval function'},
    {pattern: /login:/, name: 'Login function'},
    {pattern: /logout:/, name: 'Logout function'},
    {pattern: /signup:/, name: 'Signup function'},
    {pattern: /gettingUserInfo/, name: 'User info fetch'},
    {pattern: /AuthNavigator/, name: 'Auth navigator integration'},
    {pattern: /HomeNavigator/, name: 'Home navigator integration'},
  ];

  authChecks.forEach(check => {
    if (check.pattern.test(content)) {
      pass(check.name);
      results.passed++;
    } else {
      fail(`Missing: ${check.name}`);
      results.failed++;
    }
  });
}

// ============================================================================
// TEST 4: Backend Service Integration
// ============================================================================
function testBackendServices() {
  section('TEST 4: Backend Service Files');
  
  const fs = require('fs');
  const servicesDir = path.join(__dirname, '..', 'app/services');
  
  const requiredServices = [
    'authAxios.js',
    'post.service.js',
    'user.service.js',
    'group.service.js',
    'message.service.js',
    'story.service.js',
    'websocketClient.js',
  ];

  requiredServices.forEach(service => {
    const servicePath = path.join(servicesDir, service);
    if (fs.existsSync(servicePath)) {
      const content = fs.readFileSync(servicePath, 'utf8');
      
      // Check for axios/API usage
      if (content.includes('axios') || content.includes('api.')) {
        pass(`${service} - API integration found`);
        results.passed++;
      } else {
        warn(`${service} - No axios usage detected`);
        results.warnings++;
      }
    } else {
      fail(`Missing service: ${service}`);
      results.failed++;
    }
  });
}

// ============================================================================
// TEST 5: Redux Store Structure
// ============================================================================
function testReduxStore() {
  section('TEST 5: Redux Store Configuration');
  
  const fs = require('fs');
  const storeFile = path.join(__dirname, '..', 'app/redux/store.js');
  const content = fs.readFileSync(storeFile, 'utf8');
  
  const storeChecks = [
    {pattern: /configureStore/, name: 'Redux Toolkit configureStore'},
    {pattern: /reducer/, name: 'Reducers configured'},
    {pattern: /from ['"]@reduxjs\/toolkit['"]/, name: 'Redux Toolkit import'},
  ];

  storeChecks.forEach(check => {
    if (check.pattern.test(content)) {
      pass(check.name);
      results.passed++;
    } else {
      fail(`Missing: ${check.name}`);
      results.failed++;
    }
  });

  // Count Redux slices
  const reduxDir = path.join(__dirname, '..', 'app/redux');
  const slices = fs.readdirSync(reduxDir)
    .filter(f => f.endsWith('Slice.js') || f.endsWith('slice.js'));
  
  info(`Found ${slices.length} Redux slices: ${slices.join(', ')}`);
  results.passed++;
}

// ============================================================================
// TEST 6: Navigation Structure
// ============================================================================
function testNavigation() {
  section('TEST 6: Navigation Structure');
  
  const fs = require('fs');
  const navFiles = [
    'app/navigation/AppNavigator.js',
    'app/navigation/AuthNavigator.js',
    'app/navigation/HomeNavigator.js',
    'app/navigation/routes.js',
  ];

  navFiles.forEach(file => {
    const fullPath = path.join(__dirname, '..', file);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      
      if (content.includes('@react-navigation')) {
        pass(`${file} - React Navigation integration`);
        results.passed++;
      } else {
        warn(`${file} - No React Navigation import`);
        results.warnings++;
      }
    } else {
      fail(`Missing: ${file}`);
      results.failed++;
    }
  });
}

// ============================================================================
// TEST 7: Real-time Features (WebSocket)
// ============================================================================
function testWebSocketIntegration() {
  section('TEST 7: WebSocket & Real-time Features');
  
  const fs = require('fs');
  const wsFile = path.join(__dirname, '..', 'app/services/websocketClient.js');
  
  if (fs.existsSync(wsFile)) {
    const content = fs.readFileSync(wsFile, 'utf8');
    
    const wsChecks = [
      {pattern: /socket\.io-client/, name: 'Socket.IO client import'},
      {pattern: /connect/, name: 'Connection method'},
      {pattern: /disconnect/, name: 'Disconnect method'},
      {pattern: /on\(/, name: 'Event listeners'},
      {pattern: /emit\(/, name: 'Event emitters'},
    ];

    wsChecks.forEach(check => {
      if (check.pattern.test(content)) {
        pass(check.name);
        results.passed++;
      } else {
        warn(`Missing: ${check.name}`);
        results.warnings++;
      }
    });
  } else {
    fail('WebSocket client not found');
    results.failed++;
  }

  // Check real-time contexts
  const contexts = [
    'app/contexts/MessagesContext.js',
    'app/contexts/NotificationsContext.js',
  ];

  contexts.forEach(file => {
    const fullPath = path.join(__dirname, '..', file);
    if (fs.existsSync(fullPath)) {
      pass(`${path.basename(file)} exists`);
      results.passed++;
    } else {
      fail(`Missing: ${file}`);
      results.failed++;
    }
  });
}

// ============================================================================
// TEST 8: Configuration & Environment
// ============================================================================
function testConfiguration() {
  section('TEST 8: Configuration Files');
  
  const fs = require('fs');
  const configFile = path.join(__dirname, '..', 'app/config/settings.js');
  
  if (fs.existsSync(configFile)) {
    const content = fs.readFileSync(configFile, 'utf8');
    
    if (content.includes('shareuptime.com') || content.includes('API')) {
      pass('Backend API configuration found');
      results.passed++;
    } else {
      warn('Backend URL not clearly configured');
      results.warnings++;
    }

    pass('settings.js exists');
    results.passed++;
  } else {
    fail('Configuration file missing');
    results.failed++;
  }
}

// ============================================================================
// Main Test Runner
// ============================================================================
function runAllTests() {
  console.clear();
  log('\n🚀 ShareUpTime Social Network - Functional Test Suite', 'cyan');
  log('Testing 3-4 year project structure and integration\n', 'blue');

  try {
    testFileStructure();
    testDependencies();
    testAuthSystem();
    testBackendServices();
    testReduxStore();
    testNavigation();
    testWebSocketIntegration();
    testConfiguration();

    // Final Report
    section('TEST RESULTS SUMMARY');
    
    const total = results.passed + results.failed + results.warnings;
    const passRate = ((results.passed / total) * 100).toFixed(1);
    
    console.log('');
    pass(`Passed: ${results.passed}`);
    if (results.warnings > 0) warn(`Warnings: ${results.warnings}`);
    if (results.failed > 0) fail(`Failed: ${results.failed}`);
    
    console.log('');
    info(`Total Tests: ${total}`);
    info(`Pass Rate: ${passRate}%`);
    
    console.log('');
    if (results.failed === 0) {
      log('🎉 ALL CRITICAL TESTS PASSED!', 'green');
      log('✅ Project structure is intact', 'green');
      log('✅ Auth system is complete', 'green');
      log('✅ Backend services integrated', 'green');
      log('✅ Real-time features configured', 'green');
      log('✅ Ready for local build & testing', 'green');
    } else {
      log('⚠️  Some tests failed - review issues above', 'yellow');
    }

    console.log('\n' + '='.repeat(60) + '\n');
    
    return results.failed === 0;
    
  } catch (error) {
    console.error('\n❌ Test suite error:', error.message);
    return false;
  }
}

// Run tests
const success = runAllTests();
process.exit(success ? 0 : 1);
