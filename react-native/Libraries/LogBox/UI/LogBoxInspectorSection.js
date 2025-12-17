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
import * as LogBoxStyle from './LogBoxStyle';
import * as React from 'react';

function LogBoxInspectorSection(props): React.Node {
  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <Text style={styles.headingText}>{props.heading}</Text>
        {props.action}
      </View>
      <View style={styles.body}>{props.children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop,
  },
  heading{
    alignItems: 'center',
    flexDirection'row',
    paddingHorizontal,
    marginBottom,
  },
  headingText{
    color: LogBoxStyle.getTextColor(1),
    flex,
    fontSize,
    fontWeight'600',
    includeFontPadding,
    lineHeight,
  },
  body{
    paddingBottom,
  },
});

export default LogBoxInspectorSection;
