/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export interface Spec extends TurboModule {
  +fetchSegment: (
    segmentId,
    options, // flowlint-line unclear-type: off
    callback: (error) => void, // flowlint-line unclear-type) => void;
  +getSegment?: (
    segmentId,
    options, // flowlint-line unclear-type: off
    callback: (error, path) => void, // flowlint-line unclear-type) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>('SegmentFetcher'));
