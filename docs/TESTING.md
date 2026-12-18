# Testing

- Run unit tests:

````bash
npm test

```text

- Jest is configured for react-native and several manual mocks exist under `__mocks__` to stabilize tests in Node environment.

- If tests fail due to native modules parsing, ensure `jest.config.js` has appropriate `transformIgnorePatterns` and `moduleNameMapper` entries, and add manual mocks to `__mocks__` when necessary.
````
