/**
 * @format
 */

// Basic smoke test - just check if App can be imported
describe('App', () => {
  it('should be importable', () => {
    const App = require('../App.js');
    expect(App).toBeDefined();
  });
});
