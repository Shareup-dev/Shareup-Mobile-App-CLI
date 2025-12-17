/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

/**
 * This module is meant to be used by the React renderers to create public
 * instances and get some data from them (like their instance handle / fiber).
 */








import * as ReactNativeFeatureFlags from '../../../src/private/featureflags/ReactNativeFeatureFlags';

export opaque type PublicRootInstance = mixed;

// Lazy loaded to avoid evaluating the module when using the legacy renderer.
let ReactNativeDocumentModuleObject;
let ReactFabricHostComponentClass;
let ReactNativeElementClass;
let ReadOnlyTextClass;
let RendererProxy;

function getReactNativeDocumentModule(): ReactNativeDocumentModuleT {
  if (ReactNativeDocumentModuleObject == null) {
    // We initialize this lazily to avoid a require cycle.
    ReactNativeDocumentModuleObject = require('../../../src/private/webapis/dom/nodes/ReactNativeDocument');
  }

  return ReactNativeDocumentModuleObject;
}

function getReactNativeElementClass()> {
  if (ReactNativeElementClass == null) {
    ReactNativeElementClass =
      require('../../../src/private/webapis/dom/nodes/ReactNativeElement').default;
  }
  return ReactNativeElementClass;
}

function getReactFabricHostComponentClass()> {
  if (ReactFabricHostComponentClass == null) {
    ReactFabricHostComponentClass =
      require('./ReactFabricHostComponent').default;
  }
  return ReactFabricHostComponentClass;
}

function getReadOnlyTextClass()> {
  if (ReadOnlyTextClass == null) {
    ReadOnlyTextClass =
      require('../../../src/private/webapis/dom/nodes/ReadOnlyText').default;
  }
  return ReadOnlyTextClass;
}

export function createPublicRootInstance(rootTag): PublicRootInstance {
  if (ReactNativeFeatureFlags.enableAccessToHostTreeInFabric()) {
    const ReactNativeDocumentModule = getReactNativeDocumentModule();

    // $FlowExpectedError[incompatible-return]
    return ReactNativeDocumentModule.createReactNativeDocument(rootTag);
  }

  // $FlowExpectedError[incompatible-return]
  return null;
}

export function createPublicInstance(
  tag,
  viewConfig,
  internalInstanceHandle,
  ownerDocument): ReactFabricHostComponentT | ReactNativeElementT {
  if (ReactNativeFeatureFlags.enableAccessToHostTreeInFabric()) {
    const ReactNativeElement = getReactNativeElementClass();
    return new ReactNativeElement(
      tag,
      viewConfig,
      internalInstanceHandle,
      ownerDocument,
    );
  } else {
    const ReactFabricHostComponent = getReactFabricHostComponentClass();
    return new ReactFabricHostComponent(
      tag,
      viewConfig,
      internalInstanceHandle,
    );
  }
}

export function createPublicTextInstance(
  internalInstanceHandle,
  ownerDocument): ReadOnlyTextT {
  const ReadOnlyText = getReadOnlyTextClass();
  return new ReadOnlyText(internalInstanceHandle, ownerDocument);
}

export function getNativeTagFromPublicInstance(
  publicInstance): number {
  return publicInstance.__nativeTag;
}

export function getNodeFromPublicInstance(
  publicInstance): ?Node {
  // Avoid loading ReactFabric if using an instance from the legacy renderer.
  if (publicInstance.__internalInstanceHandle == null) {
    return null;
  }

  if (RendererProxy == null) {
    RendererProxy = require('../../ReactNative/RendererProxy');
  }
  return RendererProxy.getNodeFromInternalInstanceHandle(
    // $FlowExpectedError[incompatible-type] __internalInstanceHandle is always an InternalInstanceHandle from React when we get here.
    publicInstance.__internalInstanceHandle,
  );
}

export function getInternalInstanceHandleFromPublicInstance(
  publicInstance): InternalInstanceHandle {
  // TODO(T174762768): Remove this once OSS versions of renderers will be synced.
  // $FlowExpectedError[prop-missing] Keeping this for backwards-compatibility with the renderers versions in open source.
  if (publicInstance._internalInstanceHandle != null) {
    // $FlowExpectedError[incompatible-type] Keeping this for backwards-compatibility with the renderers versions in open source.
    return publicInstance._internalInstanceHandle;
  }

  // $FlowExpectedError[incompatible-type] __internalInstanceHandle is always an InternalInstanceHandle from React when we get here.
  return publicInstance.__internalInstanceHandle;
}
