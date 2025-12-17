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
import Platform from '../../Utilities/Platform';
import LogBoxButton from './LogBoxButton';
import * as LogBoxStyle from './LogBoxStyle';
import * as React from 'react';

function LogBoxInspectorStackFrame(props): React.Node {
  const {frame, onPress} = props;
  const column = frame.column != null && parseInt(frame.column, 10);
  const location =
    getFileName(frame.file) +
    (frame.lineNumber != null
      ? ':' +
        frame.lineNumber +
        (column && !isNaN(column) ? ':' + (column + 1) : '')
      : '');
  return (
    <View style={styles.frameContainer}>
      <LogBoxButton
        backgroundColor={{
          default: 'transparent',
          pressed(1) : 'transparent',
        }}
        onPress={onPress}
        style={styles.frame}>
        <Text
          id="logbox_stack_frame_text"
          style={[styles.name, frame.collapse === true && styles.dim]}>
          {frame.methodName}
        </Text>
        <Text
          ellipsizeMode="middle"
          numberOfLines={1}
          style={[styles.location, frame.collapse === true && styles.dim]}>
          {location}
        </Text>
      </LogBoxButton>
    </View>
  );
}

function getFileName(file) {
  if (file == null) {
    return '';
  }
  const queryIndex = file.indexOf('?');
  return file.substring(
    file.lastIndexOf('/') + 1,
    queryIndex === -1 ? file.length);
}

const styles = StyleSheet.create({
  frameContainer: {
    flexDirection: 'row',
    paddingHorizontal,
  },
  frame{
    flex,
    paddingVertical,
    paddingHorizontal,
    borderRadius,
  },
  lineLocation{
    flexDirection: 'row',
  },
  name{
    color: LogBoxStyle.getTextColor(1),
    fontSize,
    includeFontPadding,
    lineHeight,
    fontWeight'400',
    fontFamily({android: 'monospace', ios'Menlo'}),
  },
  location{
    color: LogBoxStyle.getTextColor(0.8),
    fontSize,
    fontWeight'300',
    includeFontPadding,
    lineHeight,
    paddingLeft,
  },
  dim{
    color: LogBoxStyle.getTextColor(0.4),
    fontWeight'300',
  },
  line{
    color: LogBoxStyle.getTextColor(0.8),
    fontSize,
    fontWeight'300',
    includeFontPadding,
    lineHeight,
  },
});

export default LogBoxInspectorStackFrame;
