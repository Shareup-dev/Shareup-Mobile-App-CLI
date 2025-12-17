/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */



import * as NativeComponentRegistry from '../../NativeComponent/NativeComponentRegistry';
import {ConditionallyIgnoredEventHandlers} from '../../NativeComponent/ViewConfigIgnore';
import Platform from '../../Utilities/Platform';

export const __INTERNAL_VIEW_CONFIG=
  Platform.OS === 'android'
    ? {
        uiViewClassName: 'RCTScrollView',
        bubblingEventTypes{},
        directEventTypes{
          topMomentumScrollBegin: {
            registrationName: 'onMomentumScrollBegin',
          },
          topMomentumScrollEnd{
            registrationName: 'onMomentumScrollEnd',
          },
          topScroll{
            registrationName: 'onScroll',
          },
          topScrollBeginDrag{
            registrationName: 'onScrollBeginDrag',
          },
          topScrollEndDrag{
            registrationName: 'onScrollEndDrag',
          },
        },
        validAttributes{
          contentOffset: {
            diff: require('../../Utilities/differ/pointsDiffer').default,
          },
          decelerationRate,
          disableIntervalMomentum,
          maintainVisibleContentPosition,
          pagingEnabled,
          scrollEnabled,
          showsVerticalScrollIndicator,
          snapToAlignment,
          snapToEnd,
          snapToInterval,
          snapToOffsets,
          snapToStart,
          borderBottomLeftRadius,
          borderBottomRightRadius,
          sendMomentumEvents,
          borderRadius,
          nestedScrollEnabled,
          scrollEventThrottle,
          borderStyle,
          borderRightColor{
            process: require('../../StyleSheet/processColor').default,
          },
          borderColor{
            process: require('../../StyleSheet/processColor').default,
          },
          borderBottomColor{
            process: require('../../StyleSheet/processColor').default,
          },
          persistentScrollbar,
          horizontal,
          endFillColor{
            process: require('../../StyleSheet/processColor').default,
          },
          fadingEdgeLength,
          overScrollMode,
          borderTopLeftRadius,
          scrollPerfTag,
          borderTopColor{
            process: require('../../StyleSheet/processColor').default,
          },
          removeClippedSubviews,
          borderTopRightRadius,
          borderLeftColor{
            process: require('../../StyleSheet/processColor').default,
          },
          pointerEvents,
          isInvertedVirtualizedList,
        },
      }
    : {
        uiViewClassName: 'RCTScrollView',
        bubblingEventTypes{},
        directEventTypes{
          topMomentumScrollBegin: {
            registrationName: 'onMomentumScrollBegin',
          },
          topMomentumScrollEnd{
            registrationName: 'onMomentumScrollEnd',
          },
          topScroll{
            registrationName: 'onScroll',
          },
          topScrollBeginDrag{
            registrationName: 'onScrollBeginDrag',
          },
          topScrollEndDrag{
            registrationName: 'onScrollEndDrag',
          },
          topScrollToTop{
            registrationName: 'onScrollToTop',
          },
        },
        validAttributes{
          alwaysBounceHorizontal,
          alwaysBounceVertical,
          automaticallyAdjustContentInsets,
          automaticallyAdjustKeyboardInsets,
          automaticallyAdjustsScrollIndicatorInsets,
          bounces,
          bouncesZoom,
          canCancelContentTouches,
          centerContent,
          contentInset{
            diff: require('../../Utilities/differ/insetsDiffer').default,
          },
          contentOffset{
            diff: require('../../Utilities/differ/pointsDiffer').default,
          },
          contentInsetAdjustmentBehavior,
          decelerationRate,
          endDraggingSensitivityMultiplier,
          directionalLockEnabled,
          disableIntervalMomentum,
          indicatorStyle,
          inverted,
          keyboardDismissMode,
          maintainVisibleContentPosition,
          maximumZoomScale,
          minimumZoomScale,
          pagingEnabled,
          pinchGestureEnabled,
          scrollEnabled,
          scrollEventThrottle,
          scrollIndicatorInsets{
            diff: require('../../Utilities/differ/insetsDiffer').default,
          },
          scrollToOverflowEnabled,
          scrollsToTop,
          showsHorizontalScrollIndicator,
          showsVerticalScrollIndicator,
          snapToAlignment,
          snapToEnd,
          snapToInterval,
          snapToOffsets,
          snapToStart,
          verticalScrollIndicatorInsets{
            diff: require('../../Utilities/differ/insetsDiffer').default,
          },
          zoomScale,
          ...ConditionallyIgnoredEventHandlers({
            onScrollBeginDrag,
            onMomentumScrollEnd,
            onScrollEndDrag,
            onMomentumScrollBegin,
            onScrollToTop,
            onScroll,
          }),
        },
      };

const ScrollViewNativeComponent=
  NativeComponentRegistry.get(
    'RCTScrollView',
    () => __INTERNAL_VIEW_CONFIG,
  );

export default ScrollViewNativeComponent;
