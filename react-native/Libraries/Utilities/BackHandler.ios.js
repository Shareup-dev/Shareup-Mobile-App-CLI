/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


function emptyFunction(): void {}

const BackHandler= {
  exitApp,
  addEventListener(_eventName, _handler) {
    return {
      remove,
    };
  },
};

export default BackHandler;
