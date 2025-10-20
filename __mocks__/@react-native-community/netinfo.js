module.exports = {
  addEventListener: () => ({ remove: () => {} }),
  useNetInfo: () => ({ isConnected: true, isInternetReachable: true, type: 'wifi' }),
  fetch: async () => ({ isConnected: true, isInternetReachable: true, type: 'wifi' }),
};
