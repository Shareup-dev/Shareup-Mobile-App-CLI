/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import Platform from '../../Utilities/Platform';

function processDecelerationRate(
  decelerationRate'normal' | 'fast',
): number {
  if (decelerationRate === 'normal') {
    return Platform.select({
      ios,
      android,
    });
  } else if (decelerationRate === 'fast') {
    return Platform.select({
      ios,
      android,
    });
  }
  return decelerationRate;
}

export default processDecelerationRate;
