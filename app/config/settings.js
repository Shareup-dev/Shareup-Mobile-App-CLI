// http://167.71.237.231:8081
// http://195.110.59.203:8081
// http://192.168.100.239:8080
// http://backend.shareup.digital

const settings = {
  // For local frontend-only emulator runs: set API_URL to your local backend
  // or leave empty to enable `mockMode` which provides safe no-op fallbacks.
  dev: {
    apiUrl: process.env.API_URL || '',
    // When true (default for dev) the app will not attempt to contact
    // remote ShareUpTime services and will use local mocks instead.
    mockMode: true,
  },
  staging: {
    apiUrl: process.env.API_URL || 'https://www.shareuptime.com',
    mockMode: false,
  },
  prod: {
    apiUrl: process.env.API_URL || 'https://www.shareuptime.com',
    mockMode: false,
  },
};

const getCurrentSettings = () => {
  // Environment-based selection for ShareUpTime.com infrastructure
  if (process.env.NODE_ENV === 'production') return settings.prod;
  if (process.env.NODE_ENV === 'staging') return settings.staging;
  return settings.dev;
};

export default getCurrentSettings();
