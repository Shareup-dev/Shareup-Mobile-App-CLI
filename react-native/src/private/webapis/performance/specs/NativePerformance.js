/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as TurboModuleRegistry from '../../../../../Libraries/TurboModule/TurboModuleRegistry';

export opaque type OpaqueNativeObserverHandle = mixed;


export type NativePerformanceMeasureResult = $ReadOnlyArray<number>; // [startTime, duration]

export interface Spec extends TurboModule {
  +now: () => number;
  +timeOrigin?: () => number;

  +reportMark: (name, startTime, entry) => void;
  +reportMeasure: (
    name,
    startTime,
    duration,
    entry) => void;
  +getMarkTime: (name) => ?number;
  +clearMarks: (entryName?) => void;
  +clearMeasures: (entryName?) => void;
  +getEntries: () => $ReadOnlyArray<RawPerformanceEntry>;
  +getEntriesByName: (
    entryName,
    entryType?) => $ReadOnlyArray<RawPerformanceEntry>;
  +getEntriesByType: (
    entryType) => $ReadOnlyArray<RawPerformanceEntry>;
  +getEventCounts: () => $ReadOnlyArray<[string, number]>;
  +getSimpleMemoryInfo: () => NativeMemoryInfo;
  +getReactNativeStartupTiming: () => ReactNativeStartupTiming;

  +createObserver: (
    callback) => OpaqueNativeObserverHandle;
  +getDroppedEntriesCount: (observer) => number;

  +observe: (
    observer,
    options) => void;
  +disconnect: (observer) => void;
  +takeRecords: (
    observer,
    sort) => $ReadOnlyArray<RawPerformanceEntry>;

  +getSupportedPerformanceEntryTypes: () => $ReadOnlyArray<RawPerformanceEntryType>;

  +clearEventCountsForTesting: () => void;
}

export default (TurboModuleRegistry.get<Spec>('NativePerformanceCxx'));
