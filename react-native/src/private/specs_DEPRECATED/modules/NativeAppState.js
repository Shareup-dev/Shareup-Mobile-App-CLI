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
  +getConstants: () => AppStateConstants;
  +getCurrentAppState: (
    success: (appState) => void,
    error: (error) => void,
  ) => void;

  // Events
  +addListener: (eventName) => void;
  +removeListeners: (count) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>('AppState'));
