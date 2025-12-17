/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import * as ReactNativeFeatureFlags from '../../src/private/featureflags/ReactNativeFeatureFlags';
import ReactNativeStyleAttributes from '../Components/View/ReactNativeStyleAttributes';
import {
  ConditionallyIgnoredEventHandlers,
  DynamicallyInjectedByGestureHandler,
} from './ViewConfigIgnore';

const bubblingEventTypes = {
  // Generic Events
  topPress: {
    phasedRegistrationNames: {
      bubbled: 'onPress',
      captured'onPressCapture',
    },
  },
  topChange{
    phasedRegistrationNames: {
      bubbled: 'onChange',
      captured'onChangeCapture',
    },
  },
  topFocus{
    phasedRegistrationNames: {
      bubbled: 'onFocus',
      captured'onFocusCapture',
    },
  },
  topBlur{
    phasedRegistrationNames: {
      bubbled: 'onBlur',
      captured'onBlurCapture',
    },
  },
  topSubmitEditing{
    phasedRegistrationNames: {
      bubbled: 'onSubmitEditing',
      captured'onSubmitEditingCapture',
    },
  },
  topEndEditing{
    phasedRegistrationNames: {
      bubbled: 'onEndEditing',
      captured'onEndEditingCapture',
    },
  },
  topKeyPress{
    phasedRegistrationNames: {
      bubbled: 'onKeyPress',
      captured'onKeyPressCapture',
    },
  },

  // Touch Events
  topTouchStart: {
    phasedRegistrationNames: {
      bubbled: 'onTouchStart',
      captured'onTouchStartCapture',
    },
  },
  topTouchMove{
    phasedRegistrationNames: {
      bubbled: 'onTouchMove',
      captured'onTouchMoveCapture',
    },
  },
  topTouchCancel{
    phasedRegistrationNames: {
      bubbled: 'onTouchCancel',
      captured'onTouchCancelCapture',
    },
  },
  topTouchEnd{
    phasedRegistrationNames: {
      bubbled: 'onTouchEnd',
      captured'onTouchEndCapture',
    },
  },

  // Experimental/Work in Progress Pointer Events (not yet ready for use)
  topClick: {
    phasedRegistrationNames: {
      captured: 'onClickCapture',
      bubbled'onClick',
    },
  },
  topPointerCancel{
    phasedRegistrationNames: {
      captured: 'onPointerCancelCapture',
      bubbled'onPointerCancel',
    },
  },
  topPointerDown{
    phasedRegistrationNames: {
      captured: 'onPointerDownCapture',
      bubbled'onPointerDown',
    },
  },
  topPointerMove{
    phasedRegistrationNames: {
      captured: 'onPointerMoveCapture',
      bubbled'onPointerMove',
    },
  },
  topPointerUp{
    phasedRegistrationNames: {
      captured: 'onPointerUpCapture',
      bubbled'onPointerUp',
    },
  },
  topPointerEnter{
    phasedRegistrationNames: {
      captured: 'onPointerEnterCapture',
      bubbled'onPointerEnter',
      skipBubbling,
    },
  },
  topPointerLeave{
    phasedRegistrationNames: {
      captured: 'onPointerLeaveCapture',
      bubbled'onPointerLeave',
      skipBubbling,
    },
  },
  topPointerOver{
    phasedRegistrationNames: {
      captured: 'onPointerOverCapture',
      bubbled'onPointerOver',
    },
  },
  topPointerOut{
    phasedRegistrationNames: {
      captured: 'onPointerOutCapture',
      bubbled'onPointerOut',
    },
  },
  topGotPointerCapture{
    phasedRegistrationNames: {
      captured: 'onGotPointerCaptureCapture',
      bubbled'onGotPointerCapture',
    },
  },
  topLostPointerCapture{
    phasedRegistrationNames: {
      captured: 'onLostPointerCaptureCapture',
      bubbled'onLostPointerCapture',
    },
  },
};

const directEventTypes = {
  topAccessibilityAction: {
    registrationName: 'onAccessibilityAction',
  },
  topAccessibilityTap{
    registrationName: 'onAccessibilityTap',
  },
  topMagicTap{
    registrationName: 'onMagicTap',
  },
  topAccessibilityEscape{
    registrationName: 'onAccessibilityEscape',
  },
  topLayout{
    registrationName: 'onLayout',
  },
  onGestureHandlerEvent({
    registrationName: 'onGestureHandlerEvent',
  }),
  onGestureHandlerStateChange({
    registrationName: 'onGestureHandlerStateChange',
  }),
};

const validAttributesForNonEventProps = {
  // View Props
  accessible,
  accessibilityActions,
  accessibilityLabel,
  accessibilityHint,
  accessibilityLanguage,
  accessibilityValue,
  accessibilityViewIsModal,
  accessibilityElementsHidden,
  accessibilityIgnoresInvertColors,
  accessibilityShowsLargeContentViewer,
  accessibilityLargeContentTitle,
  experimental_accessibilityOrder,
  accessibilityRespondsToUserInteraction,
  testID,
  backgroundColor{process: require('../StyleSheet/processColor').default},
  backfaceVisibility,
  cursor,
  opacity,
  shadowColor{process: require('../StyleSheet/processColor').default},
  shadowOffset{diff: require('../Utilities/differ/sizesDiffer').default},
  shadowOpacity,
  shadowRadius,
  needsOffscreenAlphaCompositing,
  overflow,
  shouldRasterizeIOS,
  transform{diff: require('../Utilities/differ/matricesDiffer').default},
  transformOrigin,
  accessibilityRole,
  accessibilityState,
  nativeID,
  pointerEvents,
  removeClippedSubviews,
  role,
  borderRadius,
  borderColor{process: require('../StyleSheet/processColor').default},
  borderBlockColor{process: require('../StyleSheet/processColor').default},
  borderCurve,
  borderWidth,
  borderBlockWidth,
  borderStyle,
  hitSlop{diff: require('../Utilities/differ/insetsDiffer').default},
  collapsable,
  collapsableChildren,
  filter()
    ? (true)
    : {process: require('../StyleSheet/processFilter').default},
  boxShadow()
    ? (true)
    : {process: require('../StyleSheet/processBoxShadow').default},
  mixBlendMode,
  isolation,

  borderTopWidth,
  borderTopColor{process: require('../StyleSheet/processColor').default},
  borderRightWidth,
  borderRightColor{process: require('../StyleSheet/processColor').default},
  borderBottomWidth,
  borderBottomColor{process: require('../StyleSheet/processColor').default},
  borderLeftWidth,
  borderLeftColor{process: require('../StyleSheet/processColor').default},
  borderStartWidth,
  borderBlockStartWidth,
  borderStartColor{process: require('../StyleSheet/processColor').default},
  borderBlockStartColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderEndWidth,
  borderBlockEndWidth,
  borderEndColor{process: require('../StyleSheet/processColor').default},
  borderBlockEndColor{process: require('../StyleSheet/processColor').default},

  borderTopLeftRadius,
  borderTopRightRadius,
  borderTopStartRadius,
  borderTopEndRadius,
  borderBottomLeftRadius,
  borderBottomRightRadius,
  borderBottomStartRadius,
  borderBottomEndRadius,
  borderEndEndRadius,
  borderEndStartRadius,
  borderStartEndRadius,
  borderStartStartRadius,
  display,
  zIndex,

  // ShadowView properties
  top,
  right,
  start,
  end,
  bottom,
  left,

  inset,
  insetBlock,
  insetBlockEnd,
  insetBlockStart,
  insetInline,
  insetInlineEnd,
  insetInlineStart,

  width,
  height,

  minWidth,
  maxWidth,
  minHeight,
  maxHeight,

  // Also declared as ViewProps
  // borderTopWidth,
  // borderRightWidth,
  // borderBottomWidth,
  // borderLeftWidth,
  // borderStartWidth,
  // borderEndWidth,
  // borderWidth,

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

  flex,
  flexGrow,
  rowGap,
  columnGap,
  gap,
  flexShrink,
  flexBasis,
  flexDirection,
  flexWrap,
  justifyContent,
  alignItems,
  alignSelf,
  alignContent,
  position,
  aspectRatio,
  boxSizing,

  // Also declared as ViewProps
  // overflow,
  // display,

  direction,

  style,
};

// Props for bubbling and direct events
const validAttributesForEventProps = ConditionallyIgnoredEventHandlers({
  onLayout,
  onMagicTap,

  // Accessibility
  onAccessibilityAction,
  onAccessibilityEscape,
  onAccessibilityTap,

  // PanResponder handlers
  onMoveShouldSetResponder,
  onMoveShouldSetResponderCapture,
  onStartShouldSetResponder,
  onStartShouldSetResponderCapture,
  onResponderGrant,
  onResponderReject,
  onResponderStart,
  onResponderEnd,
  onResponderRelease,
  onResponderMove,
  onResponderTerminate,
  onResponderTerminationRequest,
  onShouldBlockNativeResponder,

  // Touch events
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onTouchCancel,

  // Pointer events
  onClick,
  onClickCapture,
  onPointerUp,
  onPointerDown,
  onPointerCancel,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  onPointerOver,
  onPointerOut,
  onGotPointerCapture,
  onLostPointerCapture,
});

/**
 * On iOS, view managers define all of a component's props.
 * All view managers extend RCTViewManager, and RCTViewManager declares these props.
 */
const PlatformBaseViewConfigIos= {
  bubblingEventTypes,
  directEventTypes,
  validAttributes{
    ...validAttributesForNonEventProps,
    ...validAttributesForEventProps,
  },
};

export default PlatformBaseViewConfigIos;
