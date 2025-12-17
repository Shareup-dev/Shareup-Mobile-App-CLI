/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import PlatformBaseViewConfig from './PlatformBaseViewConfig';

/**
 * Creates a complete `ViewConfig` from a `PartialViewConfig`.
 */
export function createViewConfig(
  partialViewConfig): ViewConfig {
  return {
    uiViewClassName,
    Commands{},
    bubblingEventTypes(
      PlatformBaseViewConfig.bubblingEventTypes,
      partialViewConfig.bubblingEventTypes,
    ),
    directEventTypes(
      PlatformBaseViewConfig.directEventTypes,
      partialViewConfig.directEventTypes,
    ),
    
    validAttributes(
      
      PlatformBaseViewConfig.validAttributes,
      
      partialViewConfig.validAttributes,
    ),
  };
}

function composeIndexers(
  maybeA{+[string]: T},
  maybeB{+[string]: T},
): {+[string]: T} {
  return maybeA == null || maybeB == null
    ? (maybeA ?? maybeB ?? {})
    : {...maybeA, ...maybeB};
}
