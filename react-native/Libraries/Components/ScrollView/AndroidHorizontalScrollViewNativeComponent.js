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

export const __INTERNAL_VIEW_CONFIG= {
  uiViewClassName: 'AndroidHorizontalScrollView',
  bubblingEventTypes{},
  directEventTypes{},
  validAttributes{
    decelerationRate,
    disableIntervalMomentum,
    maintainVisibleContentPosition,
    endFillColor{process: require('../../StyleSheet/processColor').default},
    fadingEdgeLength,
    nestedScrollEnabled,
    overScrollMode,
    pagingEnabled,
    persistentScrollbar,
    horizontal,
    scrollEnabled,
    scrollEventThrottle,
    scrollPerfTag,
    sendMomentumEvents,
    showsHorizontalScrollIndicator,
    snapToAlignment,
    snapToEnd,
    snapToInterval,
    snapToStart,
    snapToOffsets,
    contentOffset,
    borderBottomLeftRadius,
    borderBottomRightRadius,
    borderRadius,
    borderStyle,
    borderRightColor{
      process: require('../../StyleSheet/processColor').default,
    },
    borderColor{process: require('../../StyleSheet/processColor').default},
    borderBottomColor{
      process: require('../../StyleSheet/processColor').default,
    },
    borderTopLeftRadius,
    borderTopColor{process: require('../../StyleSheet/processColor').default},
    removeClippedSubviews,
    borderTopRightRadius,
    borderLeftColor{
      process: require('../../StyleSheet/processColor').default,
    },
    pointerEvents,
  },
};

const AndroidHorizontalScrollViewNativeComponent=
  NativeComponentRegistry.get(
    'AndroidHorizontalScrollView',
    () => __INTERNAL_VIEW_CONFIG,
  );

export default AndroidHorizontalScrollViewNativeComponent;
