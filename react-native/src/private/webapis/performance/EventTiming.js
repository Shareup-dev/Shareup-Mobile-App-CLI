/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

// flowlint unsafe-getters-setters:off

import {PerformanceEntry} from './PerformanceEntry';
import MaybeNativePerformance from './specs/NativePerformance';
import nullthrows from 'nullthrows';

const NativePerformance = nullthrows(MaybeNativePerformance);

export interface PerformanceEventTimingInit extends PerformanceEntryInit {
  +processingStart?;
  +processingEnd?;
  +interactionId?;
}

export class PerformanceEventTiming extends PerformanceEntry {
  #processingStart;
  #processingEnd;
  #interactionId;

  constructor(init) {
    super('event', init);

    this.#processingStart = init.processingStart ?? 0;
    this.#processingEnd = init.processingEnd ?? 0;
    this.#interactionId = init.interactionId ?? 0;
  }

  get processingStart(): DOMHighResTimeStamp {
    return this.#processingStart;
  }

  get processingEnd(): DOMHighResTimeStamp {
    return this.#processingEnd;
  }

  get interactionId(): number {
    return this.#interactionId;
  }

  toJSON(): PerformanceEventTimingJSON {
    return {
      ...super.toJSON(),
      processingStart: this.#processingStart,
      processingEnd: this.#processingEnd,
      interactionId: this.#interactionId,
    };
  }
}

export const PerformanceEventTiming_public=
  /* eslint-disable no-shadow */
  // $FlowExpectedError[incompatible-type]
  function PerformanceEventTiming() {
    throw new TypeError(
      "Failed to construct 'PerformanceEventTiming': Illegal constructor",
    );
  };

// $FlowExpectedError[prop-missing]
PerformanceEventTiming_public.prototype = PerformanceEventTiming.prototype;

let cachedEventCounts;

function getCachedEventCounts()> {
  if (cachedEventCounts) {
    return cachedEventCounts;
  }

  const eventCounts = new Map<string, number>(
    NativePerformance.getEventCounts() ?? [],
  );
  cachedEventCounts = eventCounts;

  
  global.queueMicrotask(() => {
    // To be consistent with the calls to the API from the same task,
    // but also not to refetch the data from native too often,
    // schedule to invalidate the cache later,
    // after the current task is guaranteed to have finished.
    cachedEventCounts = null;
  });

  return eventCounts;
}

/**
 * Implementation of the EventCounts Web Performance API
 * corresponding to the standard in
 * https://www.w3.org/TR/event-timing/#eventcounts
 */
export class EventCounts {
  get size(): number {
    return getCachedEventCounts().size;
  }

  entries()> {
    return getCachedEventCounts().entries();
  }

  forEach(callback): void {
    return getCachedEventCounts().forEach(callback);
  }

  get(key): ?number {
    return getCachedEventCounts().get(key);
  }

  has(key): boolean {
    return getCachedEventCounts().has(key);
  }

  keys()> {
    return getCachedEventCounts().keys();
  }

  values()> {
    return getCachedEventCounts().values();
  }
}

export const EventCounts_public=
  /* eslint-disable no-shadow */
  // $FlowExpectedError[incompatible-type]
  function EventCounts() {
    throw new TypeError(
      "Failed to construct 'EventCounts': Illegal constructor",
    );
  };

// $FlowExpectedError[prop-missing]
EventCounts_public.prototype = EventCounts.prototype;
