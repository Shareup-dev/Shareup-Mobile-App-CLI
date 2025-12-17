/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


class ReactNativeDocumentElementInstanceHandleImpl {
  publicInstance;
  nativeElementReference;
}

export opaque type ReactNativeDocumentElementInstanceHandle = ReactNativeDocumentElementInstanceHandleImpl;

export function createReactNativeDocumentElementInstanceHandle(): ReactNativeDocumentElementInstanceHandle {
  return new ReactNativeDocumentElementInstanceHandleImpl();
}

export function getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle(
  instanceHandle): ?NativeElementReference {
  return instanceHandle.nativeElementReference;
}

export function setNativeElementReferenceForReactNativeDocumentElementInstanceHandle(
  instanceHandle,
  nativeElementReference): void {
  instanceHandle.nativeElementReference = nativeElementReference;
}

export function getPublicInstanceFromReactNativeDocumentElementInstanceHandle(
  instanceHandle): ?ReadOnlyNode {
  return instanceHandle.publicInstance;
}

export function setPublicInstanceForReactNativeDocumentElementInstanceHandle(
  instanceHandle,
  publicInstance): void {
  instanceHandle.publicInstance = publicInstance;
}

export function isReactNativeDocumentElementInstanceHandle(
  instanceHandle): instanceHandle is ReactNativeDocumentElementInstanceHandle {
  return instanceHandle instanceof ReactNativeDocumentElementInstanceHandleImpl;
}
