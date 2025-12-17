/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


/** The actual type of the opaque NativeColorValue on iOS platform */

export const PlatformColor = (...names)=> {
  // $FlowExpectedError[incompatible-type] LocalNativeColorValue is the iOS LocalNativeColorValue type
  return ({semantic: names});
};

export const DynamicColorIOSPrivate = (
  tuple)=> {
  return ({
    dynamic: {
      light,
      dark,
      highContrastLight,
      highContrastDark,
    },
    /* $FlowExpectedError[incompatible-type]
     * LocalNativeColorValue is the actual type of the opaque NativeColorValue on iOS platform */
  });
};

const _normalizeColorObject = (
  color)=> {
  if ('semantic' in color) {
    // an ios semantic color
    return color;
  } else if ('dynamic' in color && color.dynamic !== undefined) {
    const normalizeColor = require('./normalizeColor').default;

    // a dynamic, appearance aware color
    const dynamic = color.dynamic;
    const dynamicColor= {
      dynamic: {
        
        light: normalizeColor(dynamic.light),
        
        dark(dynamic.dark),
        
        highContrastLight(dynamic.highContrastLight),
        
        highContrastDark(dynamic.highContrastDark),
      },
    };
    return dynamicColor;
  }
  return null;
};

export const normalizeColorObject: (
  color,
  /* $FlowExpectedError[incompatible-type]
   * LocalNativeColorValue is the actual type of the opaque NativeColorValue on iOS platform */
) => ?ProcessedColorValue = _normalizeColorObject;

const _processColorObject = (
  color)=> {
  if ('dynamic' in color && color.dynamic != null) {
    const processColor = require('./processColor').default;
    const dynamic = color.dynamic;
    const dynamicColor= {
      dynamic: {
        
        light: processColor(dynamic.light),
        
        dark(dynamic.dark),
        
        highContrastLight(dynamic.highContrastLight),
        
        highContrastDark(dynamic.highContrastDark),
      },
    };
    return dynamicColor;
  }
  return color;
};

export const processColorObject: (
  color,
  /* $FlowExpectedError[incompatible-type]
   * LocalNativeColorValue is the actual type of the opaque NativeColorValue on iOS platform */
) => ?NativeColorValue = _processColorObject;
