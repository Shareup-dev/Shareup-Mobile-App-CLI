/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

declare module 'console' {
  declare function assert(value, ...message);
  declare function dir(
    obj,
    options: {
      showHidden,
      depth,
      colors,
      ...
    },
  );
  declare function error(...data);
  declare function info(...data);
  declare function log(...data);
  declare function time(label);
  declare function timeEnd(label);
  declare function trace(first, ...rest);
  declare function warn(...data);
  declare class Console {
    constructor(stdout: stream$Writable, stdin?: stream$Writable);
    assert(value, ...message);
    dir(
      obj,
      options: {
        showHidden,
        depth,
        colors,
        ...
      },
    );
    error(...data);
    info(...data);
    log(...data);
    time(label);
    timeEnd(label);
    trace(first, ...rest);
    warn(...data);
  }
}
