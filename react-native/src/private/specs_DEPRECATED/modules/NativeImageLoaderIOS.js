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
  +getConstants: () => {};
  // Return [width, height] of image uri
  +getSize: (uri) => Promise<$ReadOnlyArray<number>>;
  +getSizeWithHeaders: (
    uri,
    headers) => Promise<{
    width,
    height,
    ...
  }>;
  +prefetchImage: (uri) => Promise<boolean>;
  +prefetchImageWithMetadata?: (
    uri,
    queryRootName,
    rootTag) => Promise<boolean>;
  +queryCache: (uris) => Promise<Object>;
}

export default (TurboModuleRegistry.getEnforcing<Spec>('ImageLoader'));
