/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import * as TurboModuleRegistry from '../../../../../Libraries/TurboModule/TurboModuleRegistry';

// These types are not supported by the codegen.




export interface Spec extends TurboModule {
  +observe: (options) => void;
  +unobserveAll: (mutationObserverId) => void;
  +connect: (
    notifyMutationObservers: () => void,
    // We need this to retain the public instance before React removes the
    // reference to it (which happen in mutations that remove nodes, or when
    // nodes are removed between the change and the callback is executed in JS).
    getPublicInstanceFromInstanceHandle: (
      instanceHandle) => ReadOnlyNode,
  ) => void;
  +disconnect: () => void;
  +takeRecords: () => $ReadOnlyArray<NativeMutationRecord>;
}

export default (TurboModuleRegistry.get<Spec>(
  'NativeMutationObserverCxx',
));
