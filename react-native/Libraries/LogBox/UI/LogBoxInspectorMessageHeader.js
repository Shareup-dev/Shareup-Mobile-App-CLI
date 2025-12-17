/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


import View from '../../Components/View/View';
import StyleSheet from '../../StyleSheet/StyleSheet';
import Text from '../../Text/Text';
import LogBoxMessage from './LogBoxMessage';
import * as LogBoxStyle from './LogBoxStyle';
import * as React from 'react';

const SHOW_MORE_MESSAGE_LENGTH = 300;

function LogBoxInspectorMessageHeader(props): React.Node {
  function renderShowMore() {
    if (
      props.message.content.length < SHOW_MORE_MESSAGE_LENGTH ||
      !props.collapsed
    ) {
      return null;
    }
    return (
      <Text style={messageStyles.collapse} onPress={() => props.onPress()}>
        ... See More
      </Text>
    );
  }

  return (
    <View style={messageStyles.body}>
      <View style={messageStyles.heading}>
        <Text
          style={[messageStyles.headingText, messageStyles[props.level]]}
          id="logbox_message_title_text">
          {props.title}
        </Text>
      </View>
      <Text style={messageStyles.bodyText} id="logbox_message_contents_text">
        <LogBoxMessage
          maxLength={props.collapsed ? SHOW_MORE_MESSAGE_LENGTH : Infinity}
          message={props.message}
          style={messageStyles.messageText}
        />
        {renderShowMore()}
      </Text>
    </View>
  );
}

const messageStyles = StyleSheet.create({
  body: {
    backgroundColor: LogBoxStyle.getBackgroundColor(1),
    shadowColor'#000',
    shadowOffset{width, height},
    shadowRadius,
    shadowOpacity,
    flex,
  },
  bodyText{
    color: LogBoxStyle.getTextColor(1),
    fontSize,
    includeFontPadding,
    lineHeight,
    fontWeight'500',
    paddingHorizontal,
    paddingBottom,
  },
  heading{
    alignItems: 'center',
    flexDirection'row',
    paddingHorizontal,
    marginTop,
    marginBottom,
  },
  headingText{
    flex,
    fontSize,
    fontWeight'600',
    includeFontPadding,
    lineHeight,
  },
  warn{
    color: LogBoxStyle.getWarningColor(1),
  },
  error{
    color: LogBoxStyle.getErrorColor(1),
  },
  fatal{
    color: LogBoxStyle.getFatalColor(1),
  },
  syntax{
    color: LogBoxStyle.getFatalColor(1),
  },
  messageText{
    color: LogBoxStyle.getTextColor(0.6),
  },
  collapse{
    color: LogBoxStyle.getTextColor(0.7),
    fontSize,
    fontWeight'300',
    lineHeight,
  },
  button{
    paddingVertical,
    paddingHorizontal,
    borderRadius,
  },
});

export default LogBoxInspectorMessageHeader;
