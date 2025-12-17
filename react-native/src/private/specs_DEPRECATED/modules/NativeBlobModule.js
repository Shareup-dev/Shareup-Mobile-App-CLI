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
  +getConstants: () => Constants;
  +addNetworkingHandler: () => void;
  +addWebSocketHandler: (id) => void;
  +removeWebSocketHandler: (id) => void;
  +sendOverSocket: (blob, socketID) => void;
  +createFromParts: (parts, withId) => void;
  +release: (blobId) => void;
}

const NativeModule = TurboModuleRegistry.get<Spec>('BlobModule');

let constants = null;
let NativeBlobModule = null;

if (NativeModule != null) {
  NativeBlobModule = {
    getConstants(): Constants {
      if (constants == null) {
        constants = NativeModule.getConstants();
      }
      return constants;
    },
    addNetworkingHandler(): void {
      NativeModule.addNetworkingHandler();
    },
    addWebSocketHandler(id): void {
      NativeModule.addWebSocketHandler(id);
    },
    removeWebSocketHandler(id): void {
      NativeModule.removeWebSocketHandler(id);
    },
    sendOverSocket(blob, socketID): void {
      NativeModule.sendOverSocket(blob, socketID);
    },
    createFromParts(parts, withId): void {
      NativeModule.createFromParts(parts, withId);
    },
    release(blobId): void {
      NativeModule.release(blobId);
    },
  };
}

export default (NativeBlobModule);
