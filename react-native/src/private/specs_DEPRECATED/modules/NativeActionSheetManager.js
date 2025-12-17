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
  +showActionSheetWithOptions: (
    options: {
      +title?,
      +message?,
      +options,
      +destructiveButtonIndices?,
      +cancelButtonIndex?,
      +anchor?,
      +tintColor?,
      +cancelButtonTintColor?,
      +disabledButtonTintColor?,
      +userInterfaceStyle?,
      +disabledButtonIndices?,
    },
    callback: (buttonIndex) => void,
  ) => void;
  +showShareActionSheetWithOptions: (
    options: {
      +message?,
      +url?,
      +subject?,
      +anchor?,
      +tintColor?,
      +cancelButtonTintColor?,
      +disabledButtonTintColor?,
      +excludedActivityTypes?,
      +userInterfaceStyle?,
    },
    failureCallback: (error: {
      +domain,
      +code,
      +userInfo?,
      +message,
    }) => void,
    successCallback: (completed, activityType) => void,
  ) => void;
  +dismissActionSheet?: () => void;
}

export default (TurboModuleRegistry.get<Spec>('ActionSheetManager'));
