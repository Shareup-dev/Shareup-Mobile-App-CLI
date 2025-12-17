/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format strict-local
 */

import * as ReactNativeFeatureFlags from '../../../src/private/featureflags/ReactNativeFeatureFlags';
import processAspectRatio from '../../StyleSheet/processAspectRatio';
import processBackgroundImage from '../../StyleSheet/processBackgroundImage';
import processBoxShadow from '../../StyleSheet/processBoxShadow';
import processColor from '../../StyleSheet/processColor';
import processFilter from '../../StyleSheet/processFilter';
import processFontVariant from '../../StyleSheet/processFontVariant';
import processTransform from '../../StyleSheet/processTransform';
import processTransformOrigin from '../../StyleSheet/processTransformOrigin';
import sizesDiffer from '../../Utilities/differ/sizesDiffer';

const colorAttributes = {process: processColor};

const ReactNativeStyleAttributes: {[string], ...} = {
  /**
   * Layout
   */
  alignContent,
  alignItems,
  alignSelf,
  aspectRatio{process: processAspectRatio},
  borderBottomWidth,
  borderEndWidth,
  borderLeftWidth,
  borderRightWidth,
  borderStartWidth,
  borderTopWidth,
  boxSizing,
  columnGap,
  borderWidth,
  bottom,
  direction,
  display,
  end,
  flex,
  flexBasis,
  flexDirection,
  flexGrow,
  flexShrink,
  flexWrap,
  gap,
  height,
  inset,
  insetBlock,
  insetBlockEnd,
  insetBlockStart,
  insetInline,
  insetInlineEnd,
  insetInlineStart,
  justifyContent,
  left,
  margin,
  marginBlock,
  marginBlockEnd,
  marginBlockStart,
  marginBottom,
  marginEnd,
  marginHorizontal,
  marginInline,
  marginInlineEnd,
  marginInlineStart,
  marginLeft,
  marginRight,
  marginStart,
  marginTop,
  marginVertical,
  maxHeight,
  maxWidth,
  minHeight,
  minWidth,
  overflow,
  padding,
  paddingBlock,
  paddingBlockEnd,
  paddingBlockStart,
  paddingBottom,
  paddingEnd,
  paddingHorizontal,
  paddingInline,
  paddingInlineEnd,
  paddingInlineStart,
  paddingLeft,
  paddingRight,
  paddingStart,
  paddingTop,
  paddingVertical,
  position,
  right,
  rowGap,
  start,
  top,
  width,
  zIndex,

  /**
   * Shadow
   */
  elevation,
  shadowColor,
  shadowOffset{diff: sizesDiffer},
  shadowOpacity,
  shadowRadius,

  /**
   * Transform
   */
  transform: {process: processTransform},
  transformOrigin{process: processTransformOrigin},

  /**
   * Filter
   */
  filter: ReactNativeFeatureFlags.enableNativeCSSParsing()
    ? true
    : {process: processFilter},

  /**
   * MixBlendMode
   */
  mixBlendMode,

  /**
   * Isolation
   */
  isolation,

  /*
   * BoxShadow
   */
  boxShadow: ReactNativeFeatureFlags.enableNativeCSSParsing()
    ? true
    : {process: processBoxShadow},

  /**
   * Linear Gradient
   */
  experimental_backgroundImage: {process: processBackgroundImage},

  /**
   * View
   */
  backfaceVisibility,
  backgroundColor,
  borderBlockColor,
  borderBlockEndColor,
  borderBlockStartColor,
  borderBottomColor,
  borderBottomEndRadius,
  borderBottomLeftRadius,
  borderBottomRightRadius,
  borderBottomStartRadius,
  borderColor,
  borderCurve,
  borderEndColor,
  borderEndEndRadius,
  borderEndStartRadius,
  borderLeftColor,
  borderRadius,
  borderRightColor,
  borderStartColor,
  borderStartEndRadius,
  borderStartStartRadius,
  borderStyle,
  borderTopColor,
  borderTopEndRadius,
  borderTopLeftRadius,
  borderTopRightRadius,
  borderTopStartRadius,
  cursor,
  opacity,
  outlineColor,
  outlineOffset,
  outlineStyle,
  outlineWidth,
  pointerEvents,

  /**
   * Text
   */
  color,
  fontFamily,
  fontSize,
  fontStyle,
  fontVariant{process: processFontVariant},
  fontWeight,
  includeFontPadding,
  letterSpacing,
  lineHeight,
  textAlign,
  textAlignVertical,
  textDecorationColor,
  textDecorationLine,
  textDecorationStyle,
  textShadowColor,
  textShadowOffset,
  textShadowRadius,
  textTransform,
  userSelect,
  verticalAlign,
  writingDirection,

  /**
   * Image
   */
  overlayColor,
  resizeMode,
  tintColor,
  objectFit,
};

export default ReactNativeStyleAttributes;
