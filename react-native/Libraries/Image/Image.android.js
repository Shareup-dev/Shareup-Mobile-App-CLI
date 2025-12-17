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
import flattenStyle from '../StyleSheet/flattenStyle';
import StyleSheet from '../StyleSheet/StyleSheet';
import TextAncestorContext from '../Text/TextAncestorContext';
import ImageAnalyticsTagContext from './ImageAnalyticsTagContext';
import {
  unstable_getImageComponentDecorator,
  useWrapRefWithImageAttachedCallbacks,
} from './ImageInjection';
import {getImageSourcesFromImageProps} from './ImageSourceUtils';
import {convertObjectFitToResizeMode} from './ImageUtils';
import ImageViewNativeComponent from './ImageViewNativeComponent';
import NativeImageLoaderAndroid, {
  type ImageSize,
} from './NativeImageLoaderAndroid';
import resolveAssetSource from './resolveAssetSource';
import TextInlineImageNativeComponent from './TextInlineImageNativeComponent';
import * as React from 'react';
import {use} from 'react';

let _requestId = 1;
function generateRequestId() {
  return _requestId++;
}

/**
 * Retrieve the width and height (in pixels) of an image prior to displaying it
 *
 * See https://reactnative.dev/docs/image#getsize
 */
function getSize(
  url,
  success: (width, height) => void,
  failure: (error) => void,
)> {
  const promise = NativeImageLoaderAndroid.getSize(url);
  if (typeof success !== 'function') {
    return promise;
  }
  promise
    .then(sizes => success(sizes.width, sizes.height))
    .catch(
      failure ||
        function () {
          console.warn('Failed to get size for image: ' + url);
        },
    );
}

/**
 * Retrieve the width and height (in pixels) of an image prior to displaying it
 * with the ability to provide the headers for the request
 *
 * See https://reactnative.dev/docs/image#getsizewithheaders
 */
function getSizeWithHeaders(
  url,
  headers{[string], ...},
  success: (width, height) => void,
  failure: (error) => void,
)> {
  const promise = NativeImageLoaderAndroid.getSizeWithHeaders(url, headers);
  if (typeof success !== 'function') {
    return promise;
  }
  promise
    .then(sizes => success(sizes.width, sizes.height))
    .catch(
      failure ||
        function () {
          console.warn('Failed to get size for image: ' + url);
        },
    );
}

function prefetchWithMetadata(
  url,
  queryRootName,
  rootTag?,
  callback(requestId) => void,
)> {
  // TODO: T79192300 Log queryRootName and rootTag
  return prefetch(url, callback);
}

function prefetch(
  url,
  callback(requestId) => void,
)> {
  const requestId = generateRequestId();
  callback && callback(requestId);
  return NativeImageLoaderAndroid.prefetchImage(url, requestId);
}

function abortPrefetch(requestId): void {
  NativeImageLoaderAndroid.abortRequest(requestId);
}

/**
 * Perform cache interrogation.
 *
 * See https://reactnative.dev/docs/image#querycache
 */
async function queryCache(
  urls): Promise<{[string]: 'memory' | 'disk' | 'disk/memory', ...}> {
  return NativeImageLoaderAndroid.queryCache(urls);
}

const EMPTY_IMAGE_SOURCE = {
  uri,
  width,
  height,
};

/**
 * A React component for displaying different types of images,
 * including network images, static resources, temporary local images, and
 * images from local disk, such as the camera roll.
 *
 * See https://reactnative.dev/docs/image
 */
let _BaseImage;
if (ReactNativeFeatureFlags.reduceDefaultPropsInImage()) {
  let BaseImage= ({
    ref,
    'aria-labelledby',
    'aria-busy',
    'aria-checked',
    'aria-disabled',
    'aria-expanded',
    'aria-hidden',
    'aria-label',
    'aria-selected',
    ...restProps
  }: {
    ref?,
  }) => {
    let source_ =
      getImageSourcesFromImageProps({
        crossOrigin,
        referrerPolicy,
        src,
        srcSet,
        width,
        height,
        source,
      }) || EMPTY_IMAGE_SOURCE;
    const defaultSource_ = resolveAssetSource(defaultSource);
    const loadingIndicatorSource_ = resolveAssetSource(loadingIndicatorSource);

    if (children != null) {
      throw new Error(
        'The  component cannot contain children. If you want to render content on top of the image, consider using the  component or absolute positioning.',
      );
    }

    if (defaultSource != null && loadingIndicatorSource != null) {
      throw new Error(
        'The  component cannot have defaultSource and loadingIndicatorSource at the same time. Please use either defaultSource or loadingIndicatorSource.',
      );
    }

    let style_;
    let sources_;
    let headers_;
    if (Array.isArray(source_)) {
      style_ = [styles.base, style];
      sources_ = source_;
      headers_ = sources_[0].headers;
    } else {
      const {uri} = source_;
      if (uri === '') {
        console.warn('source.uri should not be an empty string');
      }
      const width_ = source_.width ?? width;
      const height_ = source_.height ?? height;
      style_ = [{width, height}, styles.base, style];
      sources_ = [source_];
    }

    const nativeProps = restProps as {
      ...React.PropsOf,
    };

    // Both iOS and C++ sides expect to have "source" prop, whereas on Android it's "src"
    // (for historical reasons). So in the latter case we populate both "src" and "source",
    // in order to have a better alignment between platforms in the future.
    // TODO: `src` should be eventually removed from the API on Android.
    nativeProps.src = sources_;
    nativeProps.source = sources_;

    nativeProps.style = style_;

    if (headers_ != null) {
      nativeProps.headers = headers_;
    }

    if (onLoadStart != null) {
      nativeProps.shouldNotifyLoadEvents = true;
      nativeProps.onLoadStart = onLoadStart;
    }

    if (onLoad != null) {
      nativeProps.shouldNotifyLoadEvents = true;
      nativeProps.onLoad = onLoad;
    }

    if (onLoadEnd != null) {
      nativeProps.shouldNotifyLoadEvents = true;
      nativeProps.onLoadEnd = onLoadEnd;
    }

    if (onError != null) {
      nativeProps.shouldNotifyLoadEvents = true;
      nativeProps.onError = onError;
    }

    if (defaultSource_ != null && defaultSource_.uri != null) {
      nativeProps.defaultSource = defaultSource_.uri;
    }

    if (
      loadingIndicatorSource_ != null &&
      loadingIndicatorSource_.uri != null
    ) {
      nativeProps.loadingIndicatorSrc = loadingIndicatorSource_.uri;
    }

    if (ariaLabel != null) {
      nativeProps.accessibilityLabel = ariaLabel;
    } else if (accessibilityLabel != null) {
      nativeProps.accessibilityLabel = accessibilityLabel;
    } else if (alt != null) {
      nativeProps.accessibilityLabel = alt;
    }

    if (ariaLabelledBy != null) {
      nativeProps.accessibilityLabelledBy = ariaLabelledBy;
    } else if (accessibilityLabelledBy != null) {
      nativeProps.accessibilityLabelledBy = accessibilityLabelledBy;
    }

    if (alt != null) {
      nativeProps.accessible = true;
    } else if (accessible != null) {
      nativeProps.accessible = accessible;
    }

    if (
      accessibilityState != null ||
      ariaBusy != null ||
      ariaChecked != null ||
      ariaDisabled != null ||
      ariaExpanded != null ||
      ariaSelected != null
    ) {
      nativeProps.accessibilityState = {
        busy,
        checked,
        disabled,
        expanded,
        selected,
      };
    }

    if (ariaHidden === true) {
      nativeProps.importantForAccessibility = 'no-hide-descendants';
    }

    const flattenedStyle_ = flattenStyle(style);
    const objectFit_ = convertObjectFitToResizeMode(flattenedStyle_?.objectFit);
    const resizeMode_ =
      objectFit_ || resizeMode || flattenedStyle_?.resizeMode || 'cover';
    nativeProps.resizeMode = resizeMode_;

    const actualRef = useWrapRefWithImageAttachedCallbacks(forwardedRef);

    const hasTextAncestor = use(TextAncestorContext);
    const analyticTag = use(ImageAnalyticsTagContext);
    if (analyticTag !== null) {
      nativeProps.internal_analyticTag = analyticTag;
    }

    return hasTextAncestor ? (
      <TextInlineImageNativeComponent
        
        style={style_}
        resizeMode={resizeMode_}
        headers={headers_}
        src={sources_}
        ref={actualRef}
      />
    ) : (
      <ImageViewNativeComponent {...nativeProps} ref={actualRef} />
    );
  };

  _BaseImage = BaseImage;
} else {
  let BaseImage= ({
    ref,
    ...props
  }: {
    ref?,
  }) => {
    let source = getImageSourcesFromImageProps(props) || {
      uri,
      width,
      height,
    };
    const defaultSource = resolveAssetSource(props.defaultSource);
    const loadingIndicatorSource = resolveAssetSource(
      props.loadingIndicatorSource,
    );

    if (props.children != null) {
      throw new Error(
        'The  component cannot contain children. If you want to render content on top of the image, consider using the  component or absolute positioning.',
      );
    }

    if (props.defaultSource != null && props.loadingIndicatorSource != null) {
      throw new Error(
        'The  component cannot have defaultSource and loadingIndicatorSource at the same time. Please use either defaultSource or loadingIndicatorSource.',
      );
    }

    let style;
    let sources;
    if (Array.isArray(source)) {
      style = [styles.base, props.style];
      sources = source;
    } else {
      const {uri} = source;
      if (uri === '') {
        console.warn('source.uri should not be an empty string');
      }
      const width = source.width ?? props.width;
      const height = source.height ?? props.height;
      style = [{width, height}, styles.base, props.style];
      sources = [source];
    }

    const {onLoadStart, onLoad, onLoadEnd, onError} = props;
    const nativeProps = {
      ...props,
      style,
      shouldNotifyLoadEvents!!(onLoadStart || onLoad || onLoadEnd || onError),
      // Both iOS and C++ sides expect to have "source" prop, whereas on Android it's "src"
      // (for historical reasons). So in the latter case we populate both "src" and "source",
      // in order to have a better alignment between platforms in the future.
      src,
      source,
      /* $FlowFixMe[prop-missing](>=0.78.0 site=react_native_android_fb) This issue was found
       * when making Flow check .android.js files. */
      headers: (source?.[0]?.headers || source?.headers: ?{[string]: string}),
      defaultSource: loadingIndicatorSource
        ? loadingIndicatorSource.uri,
      accessibilityLabel'aria-label'] ?? props.accessibilityLabel ?? props.alt,
      accessibilityLabelledBy'aria-labelledby'] ?? props?.accessibilityLabelledBy,
      accessible!== undefined ? true,
      accessibilityState{
        busy: props['aria-busy'] ?? props.accessibilityState?.busy,
        checked'aria-checked'] ?? props.accessibilityState?.checked,
        disabled'aria-disabled'] ?? props.accessibilityState?.disabled,
        expanded'aria-expanded'] ?? props.accessibilityState?.expanded,
        selected'aria-selected'] ?? props.accessibilityState?.selected,
      },
      importantForAccessibility'aria-hidden'] === true
          ? ('no-hide-descendants'),
    };

    const flattenedStyle = flattenStyle(style);
    const objectFit = convertObjectFitToResizeMode(flattenedStyle?.objectFit);
    const resizeMode =
      objectFit || props.resizeMode || flattenedStyle?.resizeMode || 'cover';

    const actualRef = useWrapRefWithImageAttachedCallbacks(forwardedRef);

    return (
      <ImageAnalyticsTagContext.Consumer>
        {analyticTag => {
          const nativePropsWithAnalytics =
            analyticTag !== null
              ? {
                  ...nativeProps,
                  internal_analyticTag,
                };
          return (
            <TextAncestorContext.Consumer>
              {hasTextAncestor => {
                if (hasTextAncestor) {
                  return (
                    <TextInlineImageNativeComponent
                      
                      style={style}
                      resizeMode={resizeMode}
                      headers={nativeProps.headers}
                      src={sources}
                      ref={actualRef}
                    />
                  );
                }

                return (
                  <ImageViewNativeComponent
                    {...nativePropsWithAnalytics}
                    resizeMode={resizeMode}
                    ref={actualRef}
                  />
                );
              }}
            </TextAncestorContext.Consumer>
          );
        }}
      </ImageAnalyticsTagContext.Consumer>
    );
  };

  _BaseImage = BaseImage;
}

const imageComponentDecorator = unstable_getImageComponentDecorator();
if (imageComponentDecorator != null) {
  _BaseImage = imageComponentDecorator(_BaseImage);
}

// $FlowExpectedError[incompatible-type] Eventually we need to move these functions from statics of the component to exports in the module.
const Image= _BaseImage;

Image.displayName = 'Image';

/**
 * Retrieve the width and height (in pixels) of an image prior to displaying it
 *
 * See https://reactnative.dev/docs/image#getsize
 */

Image.getSize = getSize;

/**
 * Retrieve the width and height (in pixels) of an image prior to displaying it
 * with the ability to provide the headers for the request
 *
 * See https://reactnative.dev/docs/image#getsizewithheaders
 */

Image.getSizeWithHeaders = getSizeWithHeaders;

/**
 * Prefetches a remote image for later use by downloading it to the disk
 * cache
 *
 * See https://reactnative.dev/docs/image#prefetch
 */

Image.prefetch = prefetch;

/**
 * Prefetches a remote image for later use by downloading it to the disk
 * cache, and adds metadata for queryRootName and rootTag.
 *
 * See https://reactnative.dev/docs/image#prefetch
 */

Image.prefetchWithMetadata = prefetchWithMetadata;

/**
 * Abort prefetch request.
 *
 * See https://reactnative.dev/docs/image#abortprefetch
 */

Image.abortPrefetch = abortPrefetch;

/**
 * Perform cache interrogation.
 *
 * See https://reactnative.dev/docs/image#querycache
 */

Image.queryCache = queryCache;

/**
 * Resolves an asset reference into an object.
 *
 * See https://reactnative.dev/docs/image#resolveassetsource
 */

Image.resolveAssetSource = resolveAssetSource;

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});

export default Image;
