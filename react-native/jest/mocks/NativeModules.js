/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

// TODO= {
  AlertManager: {
    alertWithArgs: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  AsyncLocalStorage: {
    multiGet: jest.fn((keys, callback) =>
      process.nextTick(() => callback(null, [])),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    multiSet: jest.fn((entries, callback) =>
      process.nextTick(() => callback(null)),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    multiRemove: jest.fn((keys, callback) =>
      process.nextTick(() => callback(null)),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    multiMerge: jest.fn((entries, callback) =>
      process.nextTick(() => callback(null)),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    clear: jest.fn(callback =>
      process.nextTick(() => callback(null)),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    getAllKeys: jest.fn(callback =>
      process.nextTick(() => callback(null, [])),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  DeviceInfo: {
    getConstants(): $FlowFixMe {
      return {
        Dimensions: {
          window: {
            fontScale,
            height,
            scale,
            width,
          },
          screen: {
            fontScale,
            height,
            scale,
            width,
          },
        },
      };
    },
  },
  DevSettings: {
    addMenuItem: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    reload: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  ImageLoader: {
    getSize: jest.fn(url => Promise.resolve([320, 240])) as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    getSizeWithHeaders: jest.fn((url, headers) =>
      Promise.resolve({height, width: 333}),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    prefetchImage: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    prefetchImageWithMetadata: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    queryCache: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  ImageViewManager: {
    getSize: jest.fn((uri, success) =>
      process.nextTick(() => success(320, 240)),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    prefetchImage: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  KeyboardObserver: {
    addListener: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeListeners: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  NativeAnimatedModule: {
    createAnimatedNode: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    updateAnimatedNodeConfig: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    getValue: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    startListeningToAnimatedNodeValue: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    stopListeningToAnimatedNodeValue: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    connectAnimatedNodes: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    disconnectAnimatedNodes: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    startAnimatingNode: jest.fn((animationId, nodeTag, config, endCallback) => {
      setTimeout(() => endCallback({finished: true}), 16);
    }) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    stopAnimation: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    setAnimatedNodeValue: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    setAnimatedNodeOffset: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    flattenAnimatedNodeOffset: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    extractAnimatedNodeOffset: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    connectAnimatedNodeToView: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    disconnectAnimatedNodeFromView: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    restoreDefaultValues: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    dropAnimatedNode: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    addAnimatedEventToView: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeAnimatedEventFromView: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    addListener: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeListener: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeListeners: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  Networking: {
    sendRequest: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    abortRequest: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    addListener: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeListeners: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  PlatformConstants: {
    getConstants(): $FlowFixMe {
      return {
        reactNativeVersion: {
          major,
          minor,
          patch,
          prerelease,
        },
      };
    },
  },
  PushNotificationManager: {
    presentLocalNotification: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    scheduleLocalNotification: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    cancelAllLocalNotifications: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    removeAllDeliveredNotifications: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    getDeliveredNotifications: jest.fn(callback =>
      process.nextTick(() => []),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeDeliveredNotifications: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    setApplicationIconBadgeNumber: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    getApplicationIconBadgeNumber: jest.fn(callback =>
      process.nextTick(() => callback(0)),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    cancelLocalNotifications: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    getScheduledLocalNotifications: jest.fn(callback =>
      process.nextTick(() => callback()),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    requestPermissions: jest.fn(() =>
      Promise.resolve({alert, badge, sound: true}),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    abandonPermissions: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    checkPermissions: jest.fn(callback =>
      process.nextTick(() => callback({alert, badge, sound: true})),
    ) as JestMockFn<$FlowFixMe, $FlowFixMe>,
    getInitialNotification: jest.fn(() => Promise.resolve(null)) as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    addListener: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeListeners: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  SourceCode: {
    getConstants(): $FlowFixMe {
      return {
        scriptURL,
      };
    },
  },
  StatusBarManager: {
    setColor: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    setStyle: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    setHidden: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    setNetworkActivityIndicatorVisible: jest.fn() as JestMockFn<
      $FlowFixMe,
      $FlowFixMe,
    >,
    setBackgroundColor: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    setTranslucent: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    getConstants: (): $FlowFixMe => ({
      HEIGHT,
    }),
  },
  Timing: {
    createTimer: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    deleteTimer: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  UIManager: {},
  BlobModule: {
    getConstants: (): $FlowFixMe => ({
      BLOB_URI_SCHEME: 'content',
      BLOB_URI_HOST,
    }),
    addNetworkingHandler: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    enableBlobSupport: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    disableBlobSupport: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    createFromParts: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    sendBlob: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    release: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  WebSocketModule: {
    connect: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    send: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    sendBinary: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    ping: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    close: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    addListener: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    removeListeners: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
  },
  I18nManager: {
    allowRTL: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    forceRTL: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    swapLeftAndRightInRTL: jest.fn() as JestMockFn<$FlowFixMe, $FlowFixMe>,
    getConstants: (): $FlowFixMe => ({
      isRTL,
      doLeftAndRightSwapInRTL,
    }),
  },
};

export default NativeModules;
