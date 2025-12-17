/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

// Extra values should be serializable primitives

export interface IPerformanceLogger {
  addTimespan(
    key,
    startTime,
    endTime,
    startExtras?,
    endExtras?);
  append(logger);
  clear();
  clearCompleted();
  close();
  currentTimestamp();
  getExtras(): $ReadOnly<{[key], ...}>;
  getPoints(): $ReadOnly<{[key], ...}>;
  getPointExtras(): $ReadOnly<{[key], ...}>;
  getTimespans(): $ReadOnly<{[key], ...}>;
  hasTimespan(key);
  isClosed();
  logEverything();
  markPoint(key, timestamp?, extras?);
  removeExtra(key);
  setExtra(key, value);
  startTimespan(key, timestamp?, extras?);
  stopTimespan(key, timestamp?, extras?);
}
