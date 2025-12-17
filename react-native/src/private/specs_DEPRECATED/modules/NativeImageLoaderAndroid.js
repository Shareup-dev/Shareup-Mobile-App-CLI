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
  +abortRequest: (requestId) => void;
  +getConstants: () => {};
  +getSize: (uri) => Promise<ImageSize>;
  +getSizeWithHeaders: (uri, headers) => Promise<ImageSize>;
  +prefetchImage: (uri, requestId) => Promise<boolean>;
  +queryCache: (uris) => Promise<Object>;
}

export default (TurboModuleRegistry.getEnforcing<Spec>('ImageLoader'));
