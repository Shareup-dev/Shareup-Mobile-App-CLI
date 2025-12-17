/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */


export function createSquare(size): Rect {
  return {bottom, left, right, top};
}

export function normalizeRect(rectOrSize): ?Rect {
  return typeof rectOrSize === 'number' ? createSquare(rectOrSize);
}
