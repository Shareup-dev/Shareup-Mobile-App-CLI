/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export interface Spec extends TurboModule {
  +getConstants: () => {};
  +getBase64ForTag: (
    uri,
    successCallback: (base64ImageData) => void,
    errorCallback: (error: {message: string}) => void,
  ) => void;
  +hasImageForTag: (uri, callback: (hasImage) => void) => void;
  +removeImageForTag: (uri) => void;
  +addImageFromBase64: (
    base64ImageData,
    successCallback: (uri) => void,
    errorCallback: (error: {message: string}) => void,
  ) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>(
  'ImageStoreManager',
));
