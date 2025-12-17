/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import invariant from 'invariant';

const NativeModules = require('../BatchedBridge/NativeModules').default;

const turboModuleProxy = global.__turboModuleProxy;

function requireModule(name): ?T {
  if (turboModuleProxy != null) {
    const module= turboModuleProxy(name);
    if (module != null) {
      return module;
    }
  }

  if (
    global.RN$Bridgeless !== true ||
    global.RN$TurboInterop === true ||
    global.RN$UnifiedNativeModuleProxy === true
  ) {
    const legacyModule= NativeModules[name];
    if (legacyModule != null) {
      return legacyModule;
    }
  }

  return null;
}

export function get(name): ?T {
  return requireModule(name);
}

export function getEnforcing(name): T {
  const module = requireModule(name);
  invariant(
    module != null,
    `TurboModuleRegistry.getEnforcing(...): '${name}' could not be found. ` +
      'Verify that a module by this name is registered in the native binary.',
  );
  return module;
}
