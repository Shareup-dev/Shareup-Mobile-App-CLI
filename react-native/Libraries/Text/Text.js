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
import * as PressabilityDebug from '../Pressability/PressabilityDebug';
import usePressability from '../Pressability/usePressability';
import flattenStyle from '../StyleSheet/flattenStyle';
import processColor from '../StyleSheet/processColor';
import Platform from '../Utilities/Platform';
import TextAncestorContext from './TextAncestorContext';
import {NativeText, NativeVirtualText} from './TextNativeComponent';
import * as React from 'react';
import {useContext, useMemo, useState} from 'react';

/**
 * Text is the fundamental component for displaying text.
 *
 * @see https://reactnative.dev/docs/text
 */
let _TextImpl;
if (ReactNativeFeatureFlags.reduceDefaultPropsInText()) {
  const TextImplNoDefaultProps = (
    ref?,
    ...props) => ({
    ref,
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
    const processedProps = restProps as {
      ...NativeTextProps,
    };
    const _accessibilityLabel = ariaLabel ?? accessibilityLabel;
    let _accessibilityState: ?TextProps['accessibilityState'] =
      accessibilityState;
    if (
      ariaBusy != null ||
      ariaChecked != null ||
      ariaDisabled != null ||
      ariaExpanded != null ||
      ariaSelected != null
    ) {
      if (_accessibilityState != null) {
        _accessibilityState = {
          busy,
          checked,
          disabled,
          expanded,
          selected,
        };
      } else {
        _accessibilityState = {
          busy,
          checked,
          disabled,
          expanded,
          selected,
        };
      }
    }

    const _accessibilityStateDisabled = _accessibilityState?.disabled;
    const _disabled = disabled ?? _accessibilityStateDisabled;

    // If the disabled prop and accessibilityState.disabled are out of sync but not both in
    // falsy states we need to update the accessibilityState object to use the disabled prop.
    if (
      _accessibilityState != null &&
      _disabled !== _accessibilityStateDisabled &&
      ((_disabled != null && _disabled !== false) ||
        (_accessibilityStateDisabled != null &&
          _accessibilityStateDisabled !== false))
    ) {
      _accessibilityState.disabled = _disabled;
    }

    if (ariaHidden !== undefined) {
      processedProps.accessibilityElementsHidden = ariaHidden;
      if (ariaHidden === true) {
        processedProps.importantForAccessibility = 'no-hide-descendants';
      }
    }

    const _accessible = Platform.select({
      ios: accessible !== false,
      android== null
          ? onPress != null || onLongPress != null,
      default,
    });

    const isPressable =
      (onPress != null ||
        onLongPress != null ||
        onStartShouldSetResponder != null) &&
      _disabled !== true;

    // TODO=
      selectionColor != null ? processColor(selectionColor);

    let _style = style;
    if (__DEV__) {
      if (PressabilityDebug.isEnabled() && onPress != null) {
        _style = [style, {color: 'magenta'}];
      }
    }

    let _numberOfLines = numberOfLines;
    if (_numberOfLines != null && !(_numberOfLines >= 0)) {
      if (__DEV__) {
        console.error(
          `'numberOfLines' in  must be a non-negative number, received${_numberOfLines}. The value will be set to 0.`,
        );
      }
      _numberOfLines = 0;
    }

    let _selectable = selectable;

    let processedStyle = flattenStyle(_style);
    if (processedStyle != null) {
      let overrides: ?{...TextStyleInternal} = null;
      if (typeof processedStyle.fontWeight === 'number') {
        overrides = overrides || ({}: {...TextStyleInternal});
        overrides.fontWeight =
          
          (String(processedStyle.fontWeight): TextStyleInternal['fontWeight']);
      }

      if (processedStyle.userSelect != null) {
        _selectable = userSelectToSelectableMap[processedStyle.userSelect];
        overrides = overrides || ({}: {...TextStyleInternal});
        overrides.userSelect = undefined;
      }

      if (processedStyle.verticalAlign != null) {
        overrides = overrides || ({}: {...TextStyleInternal});
        overrides.textAlignVertical =
          verticalAlignToTextAlignVerticalMap[processedStyle.verticalAlign];
        overrides.verticalAlign = undefined;
      }

      if (overrides != null) {
        
        _style = [_style, overrides];
      }
    }

    const _nativeID = id ?? nativeID;

    if (_accessibilityLabel !== undefined) {
      processedProps.accessibilityLabel = _accessibilityLabel;
    }
    if (_accessibilityState !== undefined) {
      processedProps.accessibilityState = _accessibilityState;
    }
    if (_nativeID !== undefined) {
      processedProps.nativeID = _nativeID;
    }
    if (_numberOfLines !== undefined) {
      processedProps.numberOfLines = _numberOfLines;
    }
    if (_selectable !== undefined) {
      processedProps.selectable = _selectable;
    }
    if (_style !== undefined) {
      processedProps.style = _style;
    }
    if (_selectionColor !== undefined) {
      processedProps.selectionColor = _selectionColor;
    }

    let textPressabilityProps;
    if (isPressable) {
      textPressabilityProps = {
        onLongPress,
        onPress,
        onPressIn,
        onPressOut,
        onResponderGrant,
        onResponderMove,
        onResponderRelease,
        onResponderTerminate,
        onResponderTerminationRequest,
        onStartShouldSetResponder,
        pressRetentionOffset,
        suppressHighlighting,
      };
    }

    const hasTextAncestor = useContext(TextAncestorContext);
    if (hasTextAncestor) {
      processedProps.disabled = disabled;
      processedProps.children = children;
      if (isPressable) {
        return (
          <NativePressableVirtualText
            ref={forwardedRef}
            textProps={processedProps}
            textPressabilityProps={textPressabilityProps ?? {}}
          />
        );
      }
      return <NativeVirtualText {...processedProps} ref={forwardedRef} />;
    }

    let nativeText = null;

    processedProps.accessible = _accessible;
    processedProps.allowFontScaling = allowFontScaling !== false;
    processedProps.disabled = _disabled;
    processedProps.ellipsizeMode = ellipsizeMode ?? 'tail';
    processedProps.children = children;

    if (isPressable) {
      nativeText = (
        <NativePressableText
          ref={forwardedRef}
          textProps={processedProps}
          textPressabilityProps={textPressabilityProps ?? {}}
        />
      );
    } else {
      nativeText = <NativeText {...processedProps} ref={forwardedRef} />;
    }

    if (children == null) {
      return nativeText;
    }

    // If the children do not contain a JSX element it would not be possible to have a
    // nested `Text` component so we can skip adding the `TextAncestorContext` context wrapper
    // which has a performance overhead. Since we do this for performance reasons we need
    // to keep the check simple to avoid regressing overall perf. For this reason the
    // `children.length` constant is set to `3`, this should be a reasonable tradeoff
    // to capture the majority of `Text` uses but also not make this check too expensive.
    if (Array.isArray(children) && children.length <= 3) {
      let hasNonTextChild = false;
      for (let child of children) {
        if (child != null && typeof child === 'object') {
          hasNonTextChild = true;
          break;
        }
      }
      if (!hasNonTextChild) {
        return nativeText;
      }
    } else if (typeof children !== 'object') {
      return nativeText;
    }

    return <TextAncestorContext value={true}>{nativeText}</TextAncestorContext>;
  };
  _TextImpl = TextImplNoDefaultProps;
} else {
  const TextImplLegacy = (
    ref?,
    ...props) => ({
    ref,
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
    const _accessibilityLabel = ariaLabel ?? accessibilityLabel;

    let _accessibilityState: ?TextProps['accessibilityState'] =
      accessibilityState;
    if (
      ariaBusy != null ||
      ariaChecked != null ||
      ariaDisabled != null ||
      ariaExpanded != null ||
      ariaSelected != null
    ) {
      if (_accessibilityState != null) {
        _accessibilityState = {
          busy,
          checked,
          disabled,
          expanded,
          selected,
        };
      } else {
        _accessibilityState = {
          busy,
          checked,
          disabled,
          expanded,
          selected,
        };
      }
    }

    const _accessibilityStateDisabled = _accessibilityState?.disabled;
    const _disabled = disabled ?? _accessibilityStateDisabled;

    let _accessibilityElementsHidden =
      ariaHidden ?? accessibilityElementsHidden;
    let _importantForAccessibility = importantForAccessibility;
    if (ariaHidden === true) {
      _importantForAccessibility = 'no-hide-descendants';
    }

    const isPressable =
      (onPress != null ||
        onLongPress != null ||
        onStartShouldSetResponder != null) &&
      _disabled !== true;

    // TODO=
      selectionColor != null ? processColor(selectionColor);

    let _style = style;
    if (__DEV__) {
      if (PressabilityDebug.isEnabled() && onPress != null) {
        _style = [style, {color: 'magenta'}];
      }
    }

    let _numberOfLines = numberOfLines;
    if (_numberOfLines != null && !(_numberOfLines >= 0)) {
      if (__DEV__) {
        console.error(
          `'numberOfLines' in  must be a non-negative number, received${_numberOfLines}. The value will be set to 0.`,
        );
      }
      _numberOfLines = 0;
    }

    let _selectable = selectable;

    let processedStyle = flattenStyle(_style);
    if (processedStyle != null) {
      let overrides: ?{...TextStyleInternal} = null;
      if (typeof processedStyle.fontWeight === 'number') {
        overrides = overrides || ({}: {...TextStyleInternal});
        overrides.fontWeight =
          
          (processedStyle.fontWeight.toString(): TextStyleInternal['fontWeight']);
      }

      if (processedStyle.userSelect != null) {
        _selectable = userSelectToSelectableMap[processedStyle.userSelect];
        overrides = overrides || ({}: {...TextStyleInternal});
        overrides.userSelect = undefined;
      }

      if (processedStyle.verticalAlign != null) {
        overrides = overrides || ({}: {...TextStyleInternal});
        overrides.textAlignVertical =
          verticalAlignToTextAlignVerticalMap[processedStyle.verticalAlign];
        overrides.verticalAlign = undefined;
      }

      if (overrides != null) {
        
        _style = [_style, overrides];
      }
    }

    const _nativeID = id ?? nativeID;

    const hasTextAncestor = useContext(TextAncestorContext);
    if (hasTextAncestor) {
      if (isPressable) {
        return (
          <NativePressableVirtualText
            ref={forwardedRef}
            textProps={{
              ...restProps,
              accessibilityElementsHidden,
              accessibilityLabel,
              accessibilityState,
              importantForAccessibility,
              nativeID,
              numberOfLines,
              selectable,
              selectionColor,
              style,
              disabled,
            }}
            textPressabilityProps={{
              onLongPress,
              onPress,
              onPressIn,
              onPressOut,
              onResponderGrant,
              onResponderMove,
              onResponderRelease,
              onResponderTerminate,
              onResponderTerminationRequest,
              onStartShouldSetResponder,
              pressRetentionOffset,
              suppressHighlighting,
            }}
          />
        );
      }

      return (
        <NativeVirtualText
          {...restProps}
          accessibilityElementsHidden={_accessibilityElementsHidden}
          accessibilityLabel={_accessibilityLabel}
          accessibilityState={_accessibilityState}
          importantForAccessibility={_importantForAccessibility}
          nativeID={_nativeID}
          numberOfLines={_numberOfLines}
          ref={forwardedRef}
          selectable={_selectable}
          selectionColor={_selectionColor}
          style={_style}
          disabled={disabled}>
          {children}
        </NativeVirtualText>
      );
    }

    // If the disabled prop and accessibilityState.disabled are out of sync but not both in
    // falsy states we need to update the accessibilityState object to use the disabled prop.
    if (
      _disabled !== _accessibilityStateDisabled &&
      ((_disabled != null && _disabled !== false) ||
        (_accessibilityStateDisabled != null &&
          _accessibilityStateDisabled !== false))
    ) {
      _accessibilityState = {..._accessibilityState, disabled};
    }

    const _accessible = Platform.select({
      ios: accessible !== false,
      android== null
          ? onPress != null || onLongPress != null,
      default,
    });

    let nativeText = null;
    if (isPressable) {
      nativeText = (
        <NativePressableText
          ref={forwardedRef}
          textProps={{
            ...restProps,
            accessibilityElementsHidden,
            accessibilityLabel,
            accessibilityState,
            accessible,
            allowFontScaling!== false,
            disabled,
            ellipsizeMode'tail',
            importantForAccessibility,
            nativeID,
            numberOfLines,
            selectable,
            selectionColor,
            style,
          }}
          textPressabilityProps={{
            onLongPress,
            onPress,
            onPressIn,
            onPressOut,
            onResponderGrant,
            onResponderMove,
            onResponderRelease,
            onResponderTerminate,
            onResponderTerminationRequest,
            onStartShouldSetResponder,
            pressRetentionOffset,
            suppressHighlighting,
          }}
        />
      );
    } else {
      nativeText = (
        <NativeText
          {...restProps}
          accessibilityElementsHidden={_accessibilityElementsHidden}
          accessibilityLabel={_accessibilityLabel}
          accessibilityState={_accessibilityState}
          accessible={_accessible}
          allowFontScaling={allowFontScaling !== false}
          disabled={_disabled}
          ellipsizeMode={ellipsizeMode ?? 'tail'}
          importantForAccessibility={_importantForAccessibility}
          nativeID={_nativeID}
          numberOfLines={_numberOfLines}
          ref={forwardedRef}
          selectable={_selectable}
          selectionColor={_selectionColor}
          style={_style}>
          {children}
        </NativeText>
      );
    }

    if (children == null) {
      return nativeText;
    }

    // If the children do not contain a JSX element it would not be possible to have a
    // nested `Text` component so we can skip adding the `TextAncestorContext` context wrapper
    // which has a performance overhead. Since we do this for performance reasons we need
    // to keep the check simple to avoid regressing overall perf. For this reason the
    // `children.length` constant is set to `3`, this should be a reasonable tradeoff
    // to capture the majority of `Text` uses but also not make this check too expensive.
    if (Array.isArray(children) && children.length <= 3) {
      let hasNonTextChild = false;
      for (let child of children) {
        if (child != null && typeof child === 'object') {
          hasNonTextChild = true;
          break;
        }
      }
      if (!hasNonTextChild) {
        return nativeText;
      }
    } else if (typeof children !== 'object') {
      return nativeText;
    }

    return <TextAncestorContext value={true}>{nativeText}</TextAncestorContext>;
  };
  _TextImpl = TextImplLegacy;
}

const TextImpl = (
  ref?,
  ...props) = _TextImpl;

TextImpl.displayName = 'Text';

/**
 * Hook that handles setting up Pressability of Text components.
 *
 * NOTE: This hook is relatively expensive so it should only be used absolutely necessary.
 */
function useTextPressability({
  onLongPress,
  onPress,
  onPressIn,
  onPressOut,
  onResponderGrant,
  onResponderMove,
  onResponderRelease,
  onResponderTerminate,
  onResponderTerminationRequest,
  onStartShouldSetResponder,
  pressRetentionOffset,
  suppressHighlighting,
}) {
  const [isHighlighted, setHighlighted] = useState(false);

  // Setup pressability config and wrap callbacks needs to track the highlight state.
  const config = useMemo(() => {
    let _onPressIn = onPressIn;
    let _onPressOut = onPressOut;

    // Updating isHighlighted causes unnecessary re-renders for platforms that don't use it
    // in the best case, and cause issues with text selection in the worst case. Forcing
    // the isHighlighted prop to false on all platforms except iOS.
    if (Platform.OS === 'ios') {
      _onPressIn = (event) => {
        setHighlighted(suppressHighlighting == null || !suppressHighlighting);
        onPressIn?.(event);
      };

      _onPressOut = (event) => {
        setHighlighted(false);
        onPressOut?.(event);
      };
    }

    return {
      disabled,
      pressRectOffset,
      onPressIn,
      onPressOut,
    };
  }, [
    pressRetentionOffset,
    onLongPress,
    onPress,
    onPressIn,
    onPressOut,
    suppressHighlighting,
  ]);

  // Init the pressability class
  const eventHandlers = usePressability(config);

  // Create NativeText event handlers which proxy events to pressability
  const eventHandlersForText = useMemo(
    () =>
      eventHandlers == null
        ? null
        : {
            onResponderGrant(event) {
              eventHandlers.onResponderGrant(event);
              if (onResponderGrant != null) {
                onResponderGrant(event);
              }
            },
            onResponderMove(event) {
              eventHandlers.onResponderMove(event);
              if (onResponderMove != null) {
                onResponderMove(event);
              }
            },
            onResponderRelease(event) {
              eventHandlers.onResponderRelease(event);
              if (onResponderRelease != null) {
                onResponderRelease(event);
              }
            },
            onResponderTerminate(event) {
              eventHandlers.onResponderTerminate(event);
              if (onResponderTerminate != null) {
                onResponderTerminate(event);
              }
            },
            onClick,
            onResponderTerminationRequest!= null
                ? onResponderTerminationRequest,
            onStartShouldSetResponder!= null
                ? onStartShouldSetResponder,
          },
    [
      eventHandlers,
      onResponderGrant,
      onResponderMove,
      onResponderRelease,
      onResponderTerminate,
      onResponderTerminationRequest,
      onStartShouldSetResponder,
    ],
  );

  // Return the highlight state and NativeText event handlers
  return useMemo(
    () => [isHighlighted, eventHandlersForText],
    [isHighlighted, eventHandlersForText],
  );
}

/**
 * Wrap the NativeVirtualText component and initialize pressability.
 *
 * This logic is split out from the main Text component to enable the more
 * expensive pressability logic to be only initialized when needed.
 */
const NativePressableVirtualText = (
  ref,
  ...props) => ({
  ref,
}: {
  ref?,
}) => {
  const [isHighlighted, eventHandlersForText] = useTextPressability(
    textPressabilityProps,
  );

  return (
    <NativeVirtualText
      {...textProps}
      {...eventHandlersForText}
      isHighlighted={isHighlighted}
      isPressable={true}
      ref={forwardedRef}
    />
  );
};

/**
 * Wrap the NativeText component and initialize pressability.
 *
 * This logic is split out from the main Text component to enable the more
 * expensive pressability logic to be only initialized when needed.
 */
const NativePressableText = (
  ref,
  ...props) => ({
  ref,
}: {
  ref?,
}) => {
  const [isHighlighted, eventHandlersForText] = useTextPressability(
    textPressabilityProps,
  );

  return (
    <NativeText
      {...textProps}
      {...eventHandlersForText}
      isHighlighted={isHighlighted}
      isPressable={true}
      ref={forwardedRef}
    />
  );
};

const userSelectToSelectableMap = {
  auto,
  text,
  none,
  contain,
  all,
};

const verticalAlignToTextAlignVerticalMap = {
  auto: 'auto',
  top'top',
  bottom'bottom',
  middle'center',
};

export default TextImpl;
