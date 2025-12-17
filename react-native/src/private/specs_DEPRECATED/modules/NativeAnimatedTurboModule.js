/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */

import shouldUseTurboAnimatedModule from '../../../../Libraries/Animated/shouldUseTurboAnimatedModule';
import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';



// The config has different keys depending on the type of the Node
// TODO(T54896888): Make these types strict


export interface Spec extends TurboModule {
  +startOperationBatch: () => void;
  +finishOperationBatch: () => void;
  +createAnimatedNode: (tag, config) => void;
  +updateAnimatedNodeConfig?: (tag, config) => void;
  +getValue: (tag, saveValueCallback) => void;
  +startListeningToAnimatedNodeValue: (tag) => void;
  +stopListeningToAnimatedNodeValue: (tag) => void;
  +connectAnimatedNodes: (parentTag, childTag) => void;
  +disconnectAnimatedNodes: (parentTag, childTag) => void;
  +startAnimatingNode: (
    animationId,
    nodeTag,
    config,
    endCallback) => void;
  +stopAnimation: (animationId) => void;
  +setAnimatedNodeValue: (nodeTag, value) => void;
  +setAnimatedNodeOffset: (nodeTag, offset) => void;
  +flattenAnimatedNodeOffset: (nodeTag) => void;
  +extractAnimatedNodeOffset: (nodeTag) => void;
  +connectAnimatedNodeToView: (nodeTag, viewTag) => void;
  +disconnectAnimatedNodeFromView: (nodeTag, viewTag) => void;
  +restoreDefaultValues: (nodeTag) => void;
  +dropAnimatedNode: (tag) => void;
  +addAnimatedEventToView: (
    viewTag,
    eventName,
    eventMapping) => void;
  +removeAnimatedEventFromView: (
    viewTag,
    eventName,
    animatedNodeTag) => void;

  // Events
  +addListener: (eventName) => void;
  +removeListeners: (count) => void;

  // All of the above in a batched mode
  +queueAndExecuteBatchedOperations?: (operationsAndArgs) => void;
}

const NativeModule= shouldUseTurboAnimatedModule()
  ? TurboModuleRegistry.get<Spec>('NativeAnimatedTurboModule');

export default NativeModule;
