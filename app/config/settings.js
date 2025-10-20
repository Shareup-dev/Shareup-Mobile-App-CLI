// http://167.71.237.231:8081
// http://195.110.59.203:8081
// http://192.168.100.239:8080
// http://backend.shareup.digital

const settings = {
  dev: {
    apiUrl: process.env.API_URL || 'https://www.shareuptime.com',
  },
  staging: {
    apiUrl: process.env.API_URL || 'https://www.shareuptime.com',
  },
  prod: {
    apiUrl: process.env.API_URL || 'https://www.shareuptime.com',
  },
};

const getCurrentSettings = () => {
  // Environment-based selection for ShareUpTime.com infrastructure
  if (process.env.NODE_ENV === 'production') return settings.prod;
  if (process.env.NODE_ENV === 'staging') return settings.staging;
  return settings.dev;
};

export default getCurrentSettings();
