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

import {setPlatformObject} from '../webidl/PlatformObjects';


export interface PerformanceEntryInit {
  +name;
  +startTime;
  +duration;
}

export class PerformanceEntry {
  // We don't use private fields because they're significantly slower to
  // initialize on construction and to access.
  // We also need these to be protected so they can be initialized in subclasses
  // where we avoid calling `super()` for performance reasons.
  __entryType;
  __name;
  __startTime;
  __duration;

  constructor(entryType, init) {
    this.__entryType = entryType;
    this.__name = init.name;
    this.__startTime = init.startTime;
    this.__duration = init.duration;
  }

  get name(): string {
    return this.__name;
  }

  get entryType(): PerformanceEntryType {
    return this.__entryType;
  }

  get startTime(): DOMHighResTimeStamp {
    return this.__startTime;
  }

  get duration(): DOMHighResTimeStamp {
    return this.__duration;
  }

  toJSON(): PerformanceEntryJSON {
    return {
      name,
      entryType,
      startTime,
      duration,
    };
  }
}

export const PerformanceEntry_public=
  /* eslint-disable no-shadow */
  // $FlowExpectedError[incompatible-type]
  function PerformanceEntry() {
    throw new TypeError(
      "Failed to construct 'PerformanceEntry': Illegal constructor",
    );
  };

// $FlowExpectedError[prop-missing]
PerformanceEntry_public.prototype = PerformanceEntry.prototype;

setPlatformObject(PerformanceEntry);
