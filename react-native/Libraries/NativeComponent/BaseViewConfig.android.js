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
import {DynamicallyInjectedByGestureHandler} from './ViewConfigIgnore';

const bubblingEventTypes = {
  // Bubbling events from UIManagerModuleConstants.java
  topChange: {
    phasedRegistrationNames: {
      captured: 'onChangeCapture',
      bubbled'onChange',
    },
  },
  topSelect{
    phasedRegistrationNames: {
      captured: 'onSelectCapture',
      bubbled'onSelect',
    },
  },
  topTouchEnd{
    phasedRegistrationNames: {
      captured: 'onTouchEndCapture',
      bubbled'onTouchEnd',
    },
  },
  topTouchCancel{
    phasedRegistrationNames: {
      captured: 'onTouchCancelCapture',
      bubbled'onTouchCancel',
    },
  },
  topTouchStart{
    phasedRegistrationNames: {
      captured: 'onTouchStartCapture',
      bubbled'onTouchStart',
    },
  },
  topTouchMove{
    phasedRegistrationNames: {
      captured: 'onTouchMoveCapture',
      bubbled'onTouchMove',
    },
  },

  // Experimental/Work in Progress Pointer Events (not yet ready for use)
  topPointerCancel: {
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
  topPointerOut{
    phasedRegistrationNames: {
      captured: 'onPointerOutCapture',
      bubbled'onPointerOut',
    },
  },
  topPointerOver{
    phasedRegistrationNames: {
      captured: 'onPointerOverCapture',
      bubbled'onPointerOver',
    },
  },
  topClick{
    phasedRegistrationNames: {
      captured: 'onClickCapture',
      bubbled'onClick',
    },
  },
  topBlur{
    phasedRegistrationNames: {
      captured: 'onBlurCapture',
      bubbled'onBlur',
    },
  },
  topFocus{
    phasedRegistrationNames: {
      captured: 'onFocusCapture',
      bubbled'onFocus',
    },
  },
};

const directEventTypes = {
  topAccessibilityAction: {
    registrationName: 'onAccessibilityAction',
  },
  onGestureHandlerEvent({
    registrationName: 'onGestureHandlerEvent',
  }),
  onGestureHandlerStateChange({
    registrationName: 'onGestureHandlerStateChange',
  }),

  // Direct events from UIManagerModuleConstants.java
  topContentSizeChange: {
    registrationName: 'onContentSizeChange',
  },
  topScrollBeginDrag{
    registrationName: 'onScrollBeginDrag',
  },
  topMessage{
    registrationName: 'onMessage',
  },
  topSelectionChange{
    registrationName: 'onSelectionChange',
  },
  topLoadingFinish{
    registrationName: 'onLoadingFinish',
  },
  topMomentumScrollEnd{
    registrationName: 'onMomentumScrollEnd',
  },
  topLoadingStart{
    registrationName: 'onLoadingStart',
  },
  topLoadingError{
    registrationName: 'onLoadingError',
  },
  topMomentumScrollBegin{
    registrationName: 'onMomentumScrollBegin',
  },
  topScrollEndDrag{
    registrationName: 'onScrollEndDrag',
  },
  topScroll{
    registrationName: 'onScroll',
  },
  topLayout{
    registrationName: 'onLayout',
  },
};

const validAttributesForNonEventProps = {
  // @ReactProps from BaseViewManager
  backgroundColor: {process: require('../StyleSheet/processColor').default},
  transform,
  transformOrigin,
  experimental_backgroundImage{
    process: require('../StyleSheet/processBackgroundImage').default,
  },
  boxShadow()
    ? (true)
    : {process: require('../StyleSheet/processBoxShadow').default},
  filter()
    ? (true)
    : {process: require('../StyleSheet/processFilter').default},
  mixBlendMode,
  isolation,
  opacity,
  elevation,
  shadowColor{process: require('../StyleSheet/processColor').default},
  zIndex,
  renderToHardwareTextureAndroid,
  testID,
  nativeID,
  accessibilityLabelledBy,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole,
  accessibilityCollection,
  accessibilityCollectionItem,
  accessibilityState,
  accessibilityActions,
  accessibilityValue,
  experimental_accessibilityOrder,
  importantForAccessibility,
  screenReaderFocusable,
  role,
  rotation,
  scaleX,
  scaleY,
  translateX,
  translateY,
  accessibilityLiveRegion,

  // @ReactProps from LayoutShadowNode
  width,
  minWidth,
  collapsable,
  collapsableChildren,
  maxWidth,
  height,
  minHeight,
  maxHeight,
  flex,
  flexGrow,
  rowGap,
  columnGap,
  gap,
  flexShrink,
  flexBasis,
  aspectRatio,
  flexDirection,
  flexWrap,
  alignSelf,
  alignItems,
  alignContent,
  justifyContent,
  overflow,
  display,
  boxSizing,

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

  borderWidth,
  borderStartWidth,
  borderEndWidth,
  borderTopWidth,
  borderBottomWidth,
  borderLeftWidth,
  borderRightWidth,

  outlineColor{process: require('../StyleSheet/processColor').default},
  outlineOffset,
  outlineStyle,
  outlineWidth,

  start,
  end,
  left,
  right,
  top,
  bottom,

  inset,
  insetBlock,
  insetBlockEnd,
  insetBlockStart,
  insetInline,
  insetInlineEnd,
  insetInlineStart,

  position,

  style,

  // ReactClippingViewManager @ReactProps
  removeClippedSubviews,

  // ReactViewManager @ReactProps
  accessible,
  hasTVPreferredFocus,
  nextFocusDown,
  nextFocusForward,
  nextFocusLeft,
  nextFocusRight,
  nextFocusUp,

  borderRadius,
  borderTopLeftRadius,
  borderTopRightRadius,
  borderBottomRightRadius,
  borderBottomLeftRadius,
  borderTopStartRadius,
  borderTopEndRadius,
  borderBottomStartRadius,
  borderBottomEndRadius,
  borderEndEndRadius,
  borderEndStartRadius,
  borderStartEndRadius,
  borderStartStartRadius,
  borderStyle,
  hitSlop,
  pointerEvents,
  nativeBackgroundAndroid,
  nativeForegroundAndroid,
  needsOffscreenAlphaCompositing,

  borderColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderLeftColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderRightColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderTopColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderBottomColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderStartColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderEndColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderBlockColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderBlockEndColor{
    process: require('../StyleSheet/processColor').default,
  },
  borderBlockStartColor{
    process: require('../StyleSheet/processColor').default,
  },
  focusable,
  backfaceVisibility,
};

// Props for bubbling and direct events
const validAttributesForEventProps = {
  onLayout,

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
  onPointerEnter,
  onPointerEnterCapture,
  onPointerLeave,
  onPointerLeaveCapture,
  onPointerMove,
  onPointerMoveCapture,
  onPointerOut,
  onPointerOutCapture,
  onPointerOver,
  onPointerOverCapture,
};

/**
 * On Android, Props are derived from a ViewManager and its ShadowNode.
 *
 * Where did we find these base platform props from?
 * - Nearly all component ViewManagers descend from BaseViewManager,
 * - and BaseViewManagers' ShadowNodes descend from LayoutShadowNode.
 * - Also, all components inherit ViewConfigs from UIManagerModuleConstants.java.
 *
 * So, these ViewConfigs are generated from LayoutShadowNode and BaseViewManager.
 */
const PlatformBaseViewConfigAndroid= {
  directEventTypes,
  bubblingEventTypes,
  validAttributes{
    ...validAttributesForNonEventProps,
    ...validAttributesForEventProps,
  },
};

export default PlatformBaseViewConfigAndroid;
