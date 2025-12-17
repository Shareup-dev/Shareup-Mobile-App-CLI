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

// Linter doesn't speak Flow's `Partial` type

export interface Spec extends TurboModule {
  +setReloadAndProfileConfig: (config) => void;
  +getReloadAndProfileConfig: () => ReloadAndProfileConfig;
}

export default (TurboModuleRegistry.get<Spec>(
  'ReactDevToolsRuntimeSettingsModule',
));
