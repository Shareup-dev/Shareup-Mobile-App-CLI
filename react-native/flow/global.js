/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

/**
 * `global` is a object containing all the global variables for React Native.
 *
 * NOTE: Consider cross-platform as well as JS environments compatibility
 * when defining the types here. Consider both presence (`?`) as well as
 * writeability (`+`) when defining types.
 */

declare var global: {
  // setUpGlobals
  +window,
  +self,
  +process: {
    +env: {
      +NODE_ENV: 'development' | 'production',
    },
    +argv?: $ReadOnlyArray<string>,
  },

  // setUpPerformance
  +performance,

  // setUpXHR
  +XMLHttpRequest,
  +FormData,
  +fetch,
  +Headers,
  +Request,
  +Response,
  +WebSocket,
  +Blob,
  +File,
  +FileReader,
  +URL,
  +URLSearchParams,
  +AbortController,
  +AbortSignal,

  // setUpAlert
  +alert,

  // setUpNavigator
  +navigator: {
    +product: 'ReactNative',
    +appName?,
    ...
  },

  // setUpTimers
  +setInterval,
  +clearInterval,
  +setTimeout,
  +clearTimeout,
  +requestAnimationFrame,
  +cancelAnimationFrame,
  +requestIdleCallback,
  +cancelIdleCallback,
  +queueMicrotask,
  +setImmediate,
  +clearImmediate,

  // Polyfills
  +console,

  // JavaScript environments specific
  +HermesInternal: ?$HermesInternalType,

  // Internal-specific
  +__DEV__?,
  +RN$Bridgeless?,

  // setupDOM
  +DOMRect,
  +DOMRectReadOnly,

  // Undeclared properties are implicitly `any`.
  [string | symbol],
};
