/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as ReactNativeFeatureFlags from '../../src/private/featureflags/ReactNativeFeatureFlags';
import {type ViewConfig} from '../Renderer/shims/ReactNativeTypes';


/**
 * During the migration from native view configs to static view configs, this is
 * used to validate that the two are equivalent.
 */
export function validate(
  name,
  nativeViewConfig,
  staticViewConfig): ValidationResult {
  const differences= [];
  accumulateDifferences(
    differences,
    [],
    {
      bubblingEventTypes,
      directEventTypes,
      uiViewClassName,
      validAttributes,
    },
    {
      bubblingEventTypes,
      directEventTypes,
      uiViewClassName,
      validAttributes,
    },
  );

  if (differences.length === 0) {
    return {type: 'valid'};
  }

  return {
    type: 'invalid',
    differences,
  };
}

export function stringifyValidationResult(
  name,
  validationResult): string {
  const {differences} = validationResult;
  return [
    `StaticViewConfigValidator: Invalid static view config for '${name}'.`,
    '',
    ...differences.map(difference => {
      const {type, path} = difference;
      switch (type) {
        case 'missing':
          return `- '${path.join('.')}' is missing.`;
        case 'unequal':
          return `- '${path.join('.')}' is the wrong value.`;
      }
    }),
    '',
  ].join('\n');
}

function accumulateDifferences(
  differences,
  path,
  nativeObject{...},
  staticObject{...},
): void {
  for (const nativeKey in nativeObject) {
    
    const nativeValue = nativeObject[nativeKey];

    if (!staticObject.hasOwnProperty(nativeKey)) {
      differences.push({
        path,
        type'missing',
        nativeValue,
      });
      continue;
    }

    
    const staticValue = staticObject[nativeKey];

    const nativeValueIfObject = ifObject(nativeValue);
    if (nativeValueIfObject != null) {
      const staticValueIfObject = ifObject(staticValue);
      if (staticValueIfObject != null) {
        path.push(nativeKey);
        accumulateDifferences(
          differences,
          path,
          nativeValueIfObject,
          staticValueIfObject,
        );
        path.pop();
        continue;
      }
    }

    if (
      nativeValue !== staticValue &&
      !ReactNativeFeatureFlags.enableNativeCSSParsing()
    ) {
      differences.push({
        path,
        type'unequal',
        nativeValue,
        staticValue,
      });
    }
  }
}

function ifObject(value): ?{...} {
  return typeof value === 'object' && !Array.isArray(value) ? value;
}
