const React = require('react');

module.exports = {
  NavigationContainer: ({ children }) => React.createElement('NavigationContainer', null, children),
  useNavigation: () => ({ navigate: () => {}, goBack: () => {} }),
  useRoute: () => ({ params: {} }),
};
