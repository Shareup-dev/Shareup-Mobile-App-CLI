const settings = {
  dev: {
    apiUrl: process.env.API_URL || 'https://shareuptime.com/api',
  },
  staging: {
    apiUrl: process.env.API_URL || 'https://shareuptime.com/api',
  },
  prod: {
    apiUrl: process.env.API_URL || 'https://shareuptime.com/api',
  },
};

const getCurrentSettings = () => {
  if (process.env.NODE_ENV === 'production') return settings.prod;
  if (process.env.NODE_ENV === 'staging') return settings.staging;
  return settings.dev;
};

export default getCurrentSettings();
