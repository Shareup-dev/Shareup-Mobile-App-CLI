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




import defineLazyObjectProperty from '../Utilities/defineLazyObjectProperty';


export interface Spec {
  +createNode: (
    reactTag,
    viewName,
    rootTag,
    props,
    instanceHandle) => Node;
  +cloneNode: (node) => Node;
  +cloneNodeWithNewChildren: (node) => Node;
  +cloneNodeWithNewProps: (node, newProps) => Node;
  +cloneNodeWithNewChildrenAndProps: (node, newProps) => Node;
  +createChildSet: (rootTag) => NodeSet;
  +appendChild: (parentNode, child) => Node;
  +appendChildToSet: (childSet, child) => void;
  +completeRoot: (rootTag, childSet) => void;
  +measure: (
    node,
    callback) => void;
  +measureInWindow: (
    node,
    callback) => void;
  +measureLayout: (
    node,
    relativeNode,
    onFail() => void,
    onSuccess) => void;
  +configureNextLayoutAnimation: (
    config,
    callback() => void, // check what is returned here
    errorCallback: () => void,
  ) => void;
  +sendAccessibilityEvent: (node, eventType) => void;
  +findShadowNodeByTag_DEPRECATED: (reactTag) => ?Node;
  +setNativeProps: (
    node,
    newProps) => void;
  +dispatchCommand: (
    node,
    commandName,
    args) => void;
  +findNodeAtPoint: (
    node,
    locationX,
    locationY,
    callback(instanceHandle) => void,
  ) => void;
  +compareDocumentPosition: (
    node,
    otherNode) => number;
  +getBoundingClientRect: (
    node,
    includeTransform) => ?[
    /* x: */ number,
    /* y: */ number,
    /* width: */ number,
    /* height: */ number,
  ];
  +unstable_DefaultEventPriority;
  +unstable_DiscreteEventPriority;
  +unstable_ContinuousEventPriority;
  +unstable_IdleEventPriority;
  +unstable_getCurrentEventPriority: () => number;
}

let nativeFabricUIManagerProxy;

// This is a list of all the methods in global.nativeFabricUIManager that we'll
// cache in JavaScript, as the current implementation of the binding
// creates a new host function every time methods are accessed.
const CACHED_PROPERTIES = [
  'createNode',
  'cloneNode',
  'cloneNodeWithNewChildren',
  'cloneNodeWithNewProps',
  'cloneNodeWithNewChildrenAndProps',
  'createChildSet',
  'appendChild',
  'appendChildToSet',
  'completeRoot',
  'measure',
  'measureInWindow',
  'measureLayout',
  'configureNextLayoutAnimation',
  'sendAccessibilityEvent',
  'findShadowNodeByTag_DEPRECATED',
  'setNativeProps',
  'dispatchCommand',
  'compareDocumentPosition',
  'getBoundingClientRect',
  'unstable_DefaultEventPriority',
  'unstable_DiscreteEventPriority',
  'unstable_ContinuousEventPriority',
  'unstable_IdleEventPriority',
  'unstable_getCurrentEventPriority',
];

// This is exposed as a getter because apps using the legacy renderer AND
// Fabric can define the binding lazily. If we evaluated the global and cached
// it in the module we might be caching an `undefined` value before it is set.
export function getFabricUIManager(): ?Spec {
  if (
    nativeFabricUIManagerProxy == null &&
    global.nativeFabricUIManager != null
  ) {
    nativeFabricUIManagerProxy = createProxyWithCachedProperties(
      global.nativeFabricUIManager,
      CACHED_PROPERTIES,
    );
  }
  return nativeFabricUIManagerProxy;
}

/**
 *
 * Returns an object that caches the specified properties the first time they
 * are accessed, and falls back to the original object for other properties.
 */
function createProxyWithCachedProperties(
  implementation,
  propertiesToCache$ReadOnlyArray,
): Spec {
  const proxy = Object.create(implementation);
  for (const propertyName of propertiesToCache) {
    defineLazyObjectProperty(proxy, propertyName, {
      // $FlowExpectedError[prop-missing]
      get: () => implementation[propertyName],
    });
  }
  return proxy;
}
