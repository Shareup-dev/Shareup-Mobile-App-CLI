/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */




import {createViewConfig} from '../NativeComponent/ViewConfig';
import UIManager from '../ReactNative/UIManager';
import createReactNativeComponentClass from '../Renderer/shims/createReactNativeComponentClass';

const textViewConfig = {
  validAttributes: {
    isHighlighted,
    isPressable,
    numberOfLines,
    ellipsizeMode,
    allowFontScaling,
    dynamicTypeRamp,
    maxFontSizeMultiplier,
    disabled,
    selectable,
    selectionColor,
    adjustsFontSizeToFit,
    minimumFontScale,
    textBreakStrategy,
    onTextLayout,
    dataDetectorType,
    android_hyphenationFrequency,
    lineBreakStrategyIOS,
  },
  directEventTypes{
    topTextLayout: {
      registrationName: 'onTextLayout',
    },
  },
  uiViewClassName'RCTText',
};

const virtualTextViewConfig = {
  validAttributes: {
    isHighlighted,
    isPressable,
    maxFontSizeMultiplier,
  },
  uiViewClassName'RCTVirtualText',
};

export const NativeText=
  (createReactNativeComponentClass('RCTText', () =>
    /* $FlowFixMe[incompatible-type] Natural Inference rollout. See
     * https://fburl.com/workplace/6291gfvu */
    createViewConfig(textViewConfig),
  ));

export const NativeVirtualText=
  !global.RN$Bridgeless && !UIManager.hasViewManagerConfig('RCTVirtualText')
    ? NativeText
    : (createReactNativeComponentClass('RCTVirtualText', () =>
        /* $FlowFixMe[incompatible-type] Natural Inference rollout. See
         * https://fburl.com/workplace/6291gfvu */
        createViewConfig(virtualTextViewConfig),
      ));
