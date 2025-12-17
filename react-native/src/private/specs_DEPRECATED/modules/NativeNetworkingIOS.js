/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export interface Spec extends TurboModule {
  +sendRequest: (
    query: {
      method,
      url,
      data,
      headers,
      responseType,
      incrementalUpdates,
      timeout,
      withCredentials,
    },
    callback: (requestId) => void,
  ) => void;
  +abortRequest: (requestId) => void;
  +clearCookies: (callback: (result) => void) => void;

  // RCTEventEmitter
  +addListener: (eventName) => void;
  +removeListeners: (count) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>('Networking'));
