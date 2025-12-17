/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import {ConditionallyIgnoredEventHandlers} from '../../NativeComponent/ViewConfigIgnore';

const RCTTextInputViewConfig= {
  bubblingEventTypes: {
    topBlur: {
      phasedRegistrationNames: {
        bubbled: 'onBlur',
        captured'onBlurCapture',
      },
    },
    topChange{
      phasedRegistrationNames: {
        bubbled: 'onChange',
        captured'onChangeCapture',
      },
    },
    topEndEditing{
      phasedRegistrationNames: {
        bubbled: 'onEndEditing',
        captured'onEndEditingCapture',
      },
    },
    topFocus{
      phasedRegistrationNames: {
        bubbled: 'onFocus',
        captured'onFocusCapture',
      },
    },
    topKeyPress{
      phasedRegistrationNames: {
        bubbled: 'onKeyPress',
        captured'onKeyPressCapture',
      },
    },
    topSubmitEditing{
      phasedRegistrationNames: {
        bubbled: 'onSubmitEditing',
        captured'onSubmitEditingCapture',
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

    topTouchMove{
      phasedRegistrationNames: {
        bubbled: 'onTouchMove',
        captured'onTouchMoveCapture',
      },
    },
  },
  directEventTypes{
    topScroll: {
      registrationName: 'onScroll',
    },
    topSelectionChange{
      registrationName: 'onSelectionChange',
    },
    topContentSizeChange{
      registrationName: 'onContentSizeChange',
    },
    topChangeSync{
      registrationName: 'onChangeSync',
    },
    topKeyPressSync{
      registrationName: 'onKeyPressSync',
    },
  },
  validAttributes{
    acceptDragAndDropTypes,
    dynamicTypeRamp,
    fontSize,
    fontWeight,
    fontVariant,
    // flowlint-next-line untyped-import:off
    textShadowOffset: {
      diff: require('../../Utilities/differ/sizesDiffer').default,
    },
    allowFontScaling,
    fontStyle,
    textTransform,
    textAlign,
    fontFamily,
    lineHeight,
    isHighlighted,
    writingDirection,
    textDecorationLine,
    textShadowRadius,
    letterSpacing,
    textDecorationStyle,
    textDecorationColor{
      process: require('../../StyleSheet/processColor').default,
    },
    color{process: require('../../StyleSheet/processColor').default},
    maxFontSizeMultiplier,
    textShadowColor{
      process: require('../../StyleSheet/processColor').default,
    },
    editable,
    inputAccessoryViewID,
    inputAccessoryViewButtonLabel,
    caretHidden,
    enablesReturnKeyAutomatically,
    placeholderTextColor{
      process: require('../../StyleSheet/processColor').default,
    },
    clearButtonMode,
    keyboardType,
    selection,
    returnKeyType,
    submitBehavior,
    mostRecentEventCount,
    scrollEnabled,
    selectionColor{process: require('../../StyleSheet/processColor').default},
    contextMenuHidden,
    secureTextEntry,
    placeholder,
    autoCorrect,
    multiline,
    numberOfLines,
    textContentType,
    maxLength,
    autoCapitalize,
    keyboardAppearance,
    passwordRules,
    spellCheck,
    selectTextOnFocus,
    text,
    clearTextOnFocus,
    showSoftInputOnFocus,
    autoFocus,
    lineBreakStrategyIOS,
    lineBreakModeIOS,
    smartInsertDelete,
    ...ConditionallyIgnoredEventHandlers({
      onChange,
      onSelectionChange,
      onContentSizeChange,
      onScroll,
      onChangeSync,
      onKeyPressSync,
    }),
    disableKeyboardShortcuts,
  },
};

export default RCTTextInputViewConfig;
