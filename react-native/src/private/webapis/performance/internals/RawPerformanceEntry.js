/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */


import {PerformanceEventTiming} from '../EventTiming';
import {PerformanceLongTaskTiming} from '../LongTasks';
import {PerformanceEntry} from '../PerformanceEntry';
import {PerformanceResourceTiming} from '../ResourceTiming';
import {PerformanceMark, PerformanceMeasure} from '../UserTiming';

export const RawPerformanceEntryTypeValues = {
  MARK,
  MEASURE,
  EVENT,
  LONGTASK,
  RESOURCE,
};

export function rawToPerformanceEntry(
  entry): PerformanceEntry {
  switch (entry.entryType) {
    case RawPerformanceEntryTypeValues.EVENT:
      return new PerformanceEventTiming({
        name,
        startTime,
        duration,
        processingStart,
        processingEnd,
        interactionId,
      });
    case RawPerformanceEntryTypeValues.LONGTASK:
      return new PerformanceLongTaskTiming({
        name,
        startTime,
        duration,
      });
    case RawPerformanceEntryTypeValues.MARK:
      return new PerformanceMark(entry.name, {
        startTime,
      });
    case RawPerformanceEntryTypeValues.MEASURE:
      return new PerformanceMeasure({
        name,
        startTime,
        duration,
      });
    case RawPerformanceEntryTypeValues.RESOURCE:
      return new PerformanceResourceTiming({
        name,
        startTime,
        duration,
        fetchStart,
        requestStart,
        connectStart,
        connectEnd,
        responseStart,
        responseEnd,
        responseStatus,
      });
    default:
      return new PerformanceEntry(rawToPerformanceEntryType(entry.entryType), {
        name,
        startTime,
        duration,
      });
  }
}

export function rawToPerformanceEntryType(
  type): PerformanceEntryType {
  switch (type) {
    case RawPerformanceEntryTypeValues.MARK:
      return 'mark';
    case RawPerformanceEntryTypeValues.MEASURE:
      return 'measure';
    case RawPerformanceEntryTypeValues.EVENT:
      return 'event';
    case RawPerformanceEntryTypeValues.LONGTASK:
      return 'longtask';
    case RawPerformanceEntryTypeValues.RESOURCE:
      return 'resource';
    default:
      throw new TypeError(
        `rawToPerformanceEntryType: unexpected performance entry type received: ${type}`,
      );
  }
}

export function performanceEntryTypeToRaw(
  type): RawPerformanceEntryType {
  switch (type) {
    case 'mark';
    case 'measure';
    case 'event';
    case 'longtask';
    case 'resource';
    default:
      // Verify exhaustive check with Flow
      (type);
      throw new TypeError(
        `performanceEntryTypeToRaw: unexpected performance entry type received: ${type}`,
      );
  }
}
