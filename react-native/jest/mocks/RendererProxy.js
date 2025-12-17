/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

// In tests, we can use the default version without dependency injection.

const {
  dispatchCommand,
  findHostInstance_DEPRECATED,
  findNodeHandle,
  getNodeFromInternalInstanceHandle,
  getPublicInstanceFromInternalInstanceHandle,
  getPublicInstanceFromRootTag,
  isChildPublicInstance,
  isProfilingRenderer,
  renderElement,
  sendAccessibilityEvent,
  unmountComponentAtNodeAndRemoveContainer,
  unstable_batchedUpdates,
} = jest.requireActual<TRendererImplementation>(
  '../../Libraries/ReactNative/RendererImplementation',
) ;

export {
  dispatchCommand,
  findHostInstance_DEPRECATED,
  findNodeHandle,
  getNodeFromInternalInstanceHandle,
  getPublicInstanceFromInternalInstanceHandle,
  getPublicInstanceFromRootTag,
  isChildPublicInstance,
  isProfilingRenderer,
  renderElement,
  sendAccessibilityEvent,
  unmountComponentAtNodeAndRemoveContainer,
  unstable_batchedUpdates,
};
