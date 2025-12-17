/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

const PRINT_TO_CONSOLE= false; // Type as false to prevent accidentally committing `true`;

export const getCurrentTimestamp: () => number =
  global.nativeQPLTimestamp ?? (() => global.performance.now());

class PerformanceLogger implements IPerformanceLogger {
  _timespans: {[key]: ?Timespan} = {};
  _extras: {[key]: ?ExtraValue} = {};
  _points: {[key]: ?number} = {};
  _pointExtras: {[key], ...} = {};
  _closed= false;

  addTimespan(
    key,
    startTime,
    endTime,
    startExtras?,
    endExtras?) {
    if (this._closed) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: addTimespan - has closed ignoring: ',
          key,
        );
      }
      return;
    }
    if (this._timespans[key]) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: Attempting to add a timespan that already exists ',
          key,
        );
      }
      return;
    }

    this._timespans[key] = {
      startTime,
      endTime,
      totalTime- (startTime || 0),
      startExtras,
      endExtras,
    };
  }

  append(performanceLogger) {
    this._timespans = {
      ...performanceLogger.getTimespans(),
      ...this._timespans,
    };
    this._extras = {...performanceLogger.getExtras(), ...this._extras};
    this._points = {...performanceLogger.getPoints(), ...this._points};
    this._pointExtras = {
      ...performanceLogger.getPointExtras(),
      ...this._pointExtras,
    };
  }

  clear() {
    this._timespans = {};
    this._extras = {};
    this._points = {};
    /* $FlowFixMe[constant-condition] Error discovered during Constant
     * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
    if (PRINT_TO_CONSOLE) {
      console.log('PerformanceLogger.js', 'clear');
    }
  }

  clearCompleted() {
    for (const key in this._timespans) {
      if (this._timespans[key]?.totalTime != null) {
        delete this._timespans[key];
      }
    }
    this._extras = {};
    this._points = {};
    /* $FlowFixMe[constant-condition] Error discovered during Constant
     * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
    if (PRINT_TO_CONSOLE) {
      console.log('PerformanceLogger.js', 'clearCompleted');
    }
  }

  close() {
    this._closed = true;
  }

  currentTimestamp(): number {
    return getCurrentTimestamp();
  }

  getExtras(): {[key]: ?ExtraValue} {
    return this._extras;
  }

  getPoints(): {[key]: ?number} {
    return this._points;
  }

  getPointExtras(): {[key]: ?Extras} {
    return this._pointExtras;
  }

  getTimespans(): {[key]: ?Timespan} {
    return this._timespans;
  }

  hasTimespan(key): boolean {
    return !!this._timespans[key];
  }

  isClosed(): boolean {
    return this._closed;
  }

  logEverything() {
    /* $FlowFixMe[constant-condition] Error discovered during Constant
     * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
    if (PRINT_TO_CONSOLE) {
      // log timespans
      for (const key in this._timespans) {
        if (this._timespans[key]?.totalTime != null) {
          console.log(key + ': ' + this._timespans[key].totalTime + 'ms');
        }
      }

      // log extras
      console.log(this._extras);

      // log points
      for (const key in this._points) {
        if (this._points[key] != null) {
          console.log(key + ': ' + this._points[key] + 'ms');
        }
      }
    }
  }

  markPoint(
    key,
    timestamp?= getCurrentTimestamp(),
    extras?) {
    if (this._closed) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: markPoint - has closed ignoring: ',
          key,
        );
      }
      return;
    }
    if (this._points[key] != null) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: Attempting to mark a point that has been already logged ',
          key,
        );
      }
      return;
    }
    this._points[key] = timestamp;
    if (extras) {
      this._pointExtras[key] = extras;
    }
  }

  removeExtra(key): ?ExtraValue {
    const value = this._extras[key];
    delete this._extras[key];
    return value;
  }

  setExtra(key, value) {
    if (this._closed) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log('PerformanceLogger: setExtra - has closed ignoring: ', key);
      }
      return;
    }

    if (this._extras.hasOwnProperty(key)) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: Attempting to set an extra that already exists ',
          {key, currentValue, attemptedValue},
        );
      }
      return;
    }
    this._extras[key] = value;
  }

  startTimespan(
    key,
    timestamp?= getCurrentTimestamp(),
    extras?) {
    if (this._closed) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: startTimespan - has closed ignoring: ',
          key,
        );
      }
      return;
    }

    if (this._timespans[key]) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: Attempting to start a timespan that already exists ',
          key,
        );
      }
      return;
    }

    this._timespans[key] = {
      startTime,
      startExtras,
    };
    /* $FlowFixMe[constant-condition] Error discovered during Constant
     * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
    if (PRINT_TO_CONSOLE) {
      console.log('PerformanceLogger.js', 'start: ' + key);
    }
  }

  stopTimespan(
    key,
    timestamp?= getCurrentTimestamp(),
    extras?) {
    if (this._closed) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: stopTimespan - has closed ignoring: ',
          key,
        );
      }
      return;
    }

    const timespan = this._timespans[key];
    if (!timespan || timespan.startTime == null) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: Attempting to end a timespan that has not started ',
          key,
        );
      }
      return;
    }
    if (timespan.endTime != null) {
      /* $FlowFixMe[constant-condition] Error discovered during Constant
       * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
      if (PRINT_TO_CONSOLE && __DEV__) {
        console.log(
          'PerformanceLogger: Attempting to end a timespan that has already ended ',
          key,
        );
      }
      return;
    }

    timespan.endExtras = extras;
    timespan.endTime = timestamp;
    timespan.totalTime = timespan.endTime - (timespan.startTime || 0);
    /* $FlowFixMe[constant-condition] Error discovered during Constant
     * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
    if (PRINT_TO_CONSOLE) {
      console.log('PerformanceLogger.js', 'end: ' + key);
    }
  }
}

// Re-exporting for backwards compatibility with all the clients that
// may still import it from this module.

/**
 * This function creates performance loggers that can be used to collect and log
 * various performance data such, points and extras.
 * The loggers need to have minimal overhead since they're used in production.
 */
export default function createPerformanceLogger(): IPerformanceLogger {
  return new PerformanceLogger();
}
