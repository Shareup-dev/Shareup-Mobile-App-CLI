// Minimal mock for the 'npm' package used in some files during tests.
module.exports = {
  load: async () => Promise.resolve({}),
};
