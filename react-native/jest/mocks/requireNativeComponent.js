/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */


const mockNativeComponent = jest.requireActual<TmockNativeComponent>(
  '../mockNativeComponent',
).default;

export default function requireNativeComponent<T: {...}>(
  uiViewClassName)> {
  return mockNativeComponent<T>(uiViewClassName);
}
