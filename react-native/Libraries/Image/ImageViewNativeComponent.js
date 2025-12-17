/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */








import * as NativeComponentRegistry from '../NativeComponent/NativeComponentRegistry';
import {ConditionallyIgnoredEventHandlers} from '../NativeComponent/ViewConfigIgnore';
import codegenNativeCommands from '../Utilities/codegenNativeCommands';
import Platform from '../Utilities/Platform';

interface NativeCommands {
  +setIsVisible_EXPERIMENTAL: (
    viewRef,
    isVisible,
    time) => void;
}

export const Commands= codegenNativeCommands({
  supportedCommands: ['setIsVisible_EXPERIMENTAL'],
});

export const __INTERNAL_VIEW_CONFIG=
  Platform.OS === 'android'
    ? {
        uiViewClassName: 'RCTImageView',
        bubblingEventTypes{},
        directEventTypes{
          topLoadStart: {
            registrationName: 'onLoadStart',
          },
          topProgress{
            registrationName: 'onProgress',
          },
          topError{
            registrationName: 'onError',
          },
          topLoad{
            registrationName: 'onLoad',
          },
          topLoadEnd{
            registrationName: 'onLoadEnd',
          },
        },
        validAttributes{
          blurRadius,
          defaultSource,
          internal_analyticTag,
          resizeMethod,
          resizeMode,
          resizeMultiplier,
          tintColor{
            process: require('../StyleSheet/processColor').default,
          },
          borderBottomLeftRadius,
          borderTopLeftRadius,
          src,
          // NOTE: New Architecture expects this to be called `source`,
          // regardless of the platform, therefore propagate it as well.
          // For the backwards compatibility reasons, we keep both `src`
          // and `source`, which will be identical at this stage.
          source,
          borderRadius,
          headers,
          shouldNotifyLoadEvents,
          overlayColor{
            process: require('../StyleSheet/processColor').default,
          },
          borderColor{
            process: require('../StyleSheet/processColor').default,
          },
          accessible,
          progressiveRenderingEnabled,
          fadeDuration,
          borderBottomRightRadius,
          borderTopRightRadius,
          loadingIndicatorSrc,
        },
      }
    : {
        uiViewClassName: 'RCTImageView',
        bubblingEventTypes{},
        directEventTypes{
          topLoadStart: {
            registrationName: 'onLoadStart',
          },
          topProgress{
            registrationName: 'onProgress',
          },
          topError{
            registrationName: 'onError',
          },
          topPartialLoad{
            registrationName: 'onPartialLoad',
          },
          topLoad{
            registrationName: 'onLoad',
          },
          topLoadEnd{
            registrationName: 'onLoadEnd',
          },
        },
        validAttributes{
          blurRadius,
          capInsets{
            diff: require('../Utilities/differ/insetsDiffer').default,
          },
          defaultSource{
            process: require('./resolveAssetSource').default,
          },
          internal_analyticTag,
          resizeMode,
          source,
          tintColor{
            process: require('../StyleSheet/processColor').default,
          },
          ...ConditionallyIgnoredEventHandlers({
            onLoadStart,
            onLoad,
            onLoadEnd,
            onProgress,
            onError,
            onPartialLoad,
          }),
        },
      };

const ImageViewNativeComponent=
  NativeComponentRegistry.get(
    'RCTImageView',
    () => __INTERNAL_VIEW_CONFIG,
  );

export default ImageViewNativeComponent;
