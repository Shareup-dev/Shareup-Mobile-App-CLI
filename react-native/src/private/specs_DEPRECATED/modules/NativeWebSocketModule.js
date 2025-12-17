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
  +connect: (
    url,
    protocols,
    options: {headers?: Object},
    socketID) => void;
  +send: (message, forSocketID) => void;
  +sendBinary: (base64String, forSocketID) => void;
  +ping: (socketID) => void;
  +close: (code, reason, socketID) => void;

  // RCTEventEmitter
  +addListener: (eventName) => void;
  +removeListeners: (count) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>(
  'WebSocketModule',
));
