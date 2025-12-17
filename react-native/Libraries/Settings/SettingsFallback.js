/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */

'use strict';

const Settings = {
  get(key): any {
    console.warn('Settings is not yet supported on this platform.');
    return null;
  },

  set(settings) {
    console.warn('Settings is not yet supported on this platform.');
  },

  watchKeys(keys, callback() => void): number {
    console.warn('Settings is not yet supported on this platform.');
    return -1;
  },

  clearWatch(watchId) {
    console.warn('Settings is not yet supported on this platform.');
  },
};

export default Settings;
