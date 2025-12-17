/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

'use strict';

function processFontVariant(
  fontVariant): ?____FontVariantArray_Internal {
  if (Array.isArray(fontVariant)) {
    return fontVariant;
  }

  
  const match= fontVariant
    .split(' ')
    .filter(Boolean);

  return match;
}

export default processFontVariant;
