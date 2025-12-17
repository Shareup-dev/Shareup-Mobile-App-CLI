/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */


import {PerformanceEventTiming} from './EventTiming';
import {
  performanceEntryTypeToRaw,
  rawToPerformanceEntry,
  rawToPerformanceEntryType,
} from './internals/RawPerformanceEntry';
import MaybeNativePerformance from './specs/NativePerformance';
import nullthrows from 'nullthrows';

export {PerformanceEntry} from './PerformanceEntry';

const NativePerformance = nullthrows(MaybeNativePerformance);

export class PerformanceObserverEntryList {
  #entries;

  constructor(entries) {
    this.#entries = entries;
  }

  getEntries(): PerformanceEntryList {
    return this.#entries;
  }

  getEntriesByType(type): PerformanceEntryList {
    return this.#entries.filter(entry => entry.entryType === type);
  }

  getEntriesByName(
    name,
    type?): PerformanceEntryList {
    if (type === undefined) {
      return this.#entries.filter(entry => entry.name === name);
    } else {
      return this.#entries.filter(
        entry => entry.name === name && entry.entryType === type,
      );
    }
  }
}

export const PerformanceObserverEntryList_public=
  /* eslint-disable no-shadow */
  // $FlowExpectedError[incompatible-type]
  function PerformanceObserverEntryList() {
    throw new TypeError(
      "Failed to construct 'PerformanceObserverEntryList': Illegal constructor",
    );
  };

// $FlowExpectedError[prop-missing]
PerformanceObserverEntryList_public.prototype =
  PerformanceObserverEntryList.prototype;

export interface PerformanceObserverInit {
  +entryTypes?;
  +type?;
  +buffered?;
  +durationThreshold?;
}

function getSupportedPerformanceEntryTypes(): $ReadOnlyArray<PerformanceEntryType> {
  return Object.freeze(
    NativePerformance.getSupportedPerformanceEntryTypes().map(
      rawToPerformanceEntryType,
    ),
  );
}

/**
 * Implementation of the PerformanceObserver interface for RN,
 * corresponding to the standard in https://www.w3.org/TR/performance-timeline/
 *
 * @example
 * const observer = new PerformanceObserver((list, _observer) => {
 *   const entries = list.getEntries();
 *   entries.forEach(entry => {
 *     reportEvent({
 *       eventName,
 *       startTime,
 *       endTime: entry.startTime + entry.duration,
 *       processingStart,
 *       processingEnd,
 *       interactionId,
 *     });
 *   });
 * });
 * observer.observe({ type: "event" });
 */
export class PerformanceObserver {
  #nativeObserverHandle= null;
  #callback;
  #type: 'single' | 'multiple' | void;
  #calledAtLeastOnce = false;

  constructor(callback) {
    this.#callback = callback;
  }

  observe(options): void {
    this.#validateObserveOptions(options);

    if (this.#nativeObserverHandle == null) {
      this.#nativeObserverHandle = this.#createNativeObserver();
    }

    const observerHandle = nullthrows(this.#nativeObserverHandle);

    if (options.entryTypes) {
      this.#type = 'multiple';
      NativePerformance.observe(observerHandle, {
        entryTypes: options.entryTypes.map(performanceEntryTypeToRaw),
      });
    } else if (options.type) {
      this.#type = 'single';
      NativePerformance.observe(observerHandle, {
        type: performanceEntryTypeToRaw(options.type),
        buffered,
        durationThreshold,
      });
    }
  }

  disconnect(): void {
    if (this.#nativeObserverHandle == null) {
      return;
    }

    NativePerformance.disconnect(this.#nativeObserverHandle);
  }

  takeRecords(): PerformanceEntryList {
    let entries= [];

    if (this.#nativeObserverHandle != null) {
      const rawEntries = NativePerformance.takeRecords(
        this.#nativeObserverHandle,
        true,
      );
      if (rawEntries && rawEntries.length > 0) {
        entries = rawEntries.map(rawToPerformanceEntry);
      }
    }

    return entries;
  }

  #createNativeObserver(): OpaqueNativeObserverHandle | null {
    this.#calledAtLeastOnce = false;

    const observerHandle=
      NativePerformance.createObserver(() => {
        const rawEntries = NativePerformance.takeRecords(
          observerHandle,
          true, // sort records
        );
        if (!rawEntries || rawEntries.length === 0) {
          return;
        }

        const entries = rawEntries.map(rawToPerformanceEntry);
        const entryList = new PerformanceObserverEntryList(entries);

        let droppedEntriesCount = 0;
        if (!this.#calledAtLeastOnce) {
          droppedEntriesCount =
            NativePerformance.getDroppedEntriesCount(observerHandle);
          this.#calledAtLeastOnce = true;
        }

        this.#callback(entryList, this, {droppedEntriesCount});
      });

    return observerHandle;
  }

  #validateObserveOptions(options): void {
    const {type, entryTypes, durationThreshold} = options;

    if (!type && !entryTypes) {
      throw new TypeError(
        "Failed to execute 'observe' on 'PerformanceObserver': An observe() call must not include both entryTypes and type arguments.",
      );
    }

    if (entryTypes && type) {
      throw new TypeError(
        "Failed to execute 'observe' on 'PerformanceObserver': An observe() call must include either entryTypes or type arguments.",
      );
    }

    if (this.#type === 'multiple' && type) {
      throw new Error(
        "Failed to execute 'observe' on 'PerformanceObserver': This observer has performed observe({entryTypes:...}, therefore it cannot perform observe({type:...})",
      );
    }

    if (this.#type === 'single' && entryTypes) {
      throw new Error(
        "Failed to execute 'observe' on 'PerformanceObserver': This PerformanceObserver has performed observe({type:...}, therefore it cannot perform observe({entryTypes:...})",
      );
    }

    if (entryTypes && durationThreshold != null) {
      throw new TypeError(
        "Failed to execute 'observe' on 'PerformanceObserver': An observe() call must not include both entryTypes and durationThreshold arguments.",
      );
    }
  }

  static supportedEntryTypes: $ReadOnlyArray<PerformanceEntryType> =
    getSupportedPerformanceEntryTypes();
}

export {PerformanceEventTiming};
