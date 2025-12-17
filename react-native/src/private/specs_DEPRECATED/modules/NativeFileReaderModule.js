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
  +readAsDataURL: (data) => Promise<string>;
  +readAsText: (data, encoding) => Promise<string>;
}

export default (TurboModuleRegistry.getEnforcing<Spec>(
  'FileReaderModule',
));
