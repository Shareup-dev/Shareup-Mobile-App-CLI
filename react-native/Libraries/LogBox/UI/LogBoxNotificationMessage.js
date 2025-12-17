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

export default function LogBoxNotificationMessage(props{
  message,
}): React.Node {
  return (
    <View style={styles.container}>
      <Text
        id="logbox_notification_message_text"
        numberOfLines={1}
        style={styles.text}>
        {props.message && (
          <LogBoxMessage
            plaintext
            message={props.message}
            style={styles.substitutionText}
          />
        )}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    flexGrow,
    flexShrink,
    flexBasis'auto',
    borderLeftColor(0.2),
    borderLeftWidth,
    paddingLeft,
  },
  text{
    color: LogBoxStyle.getTextColor(1),
    flex,
    fontSize,
    lineHeight,
  },
  substitutionText{
    color: LogBoxStyle.getTextColor(0.6),
  },
});
