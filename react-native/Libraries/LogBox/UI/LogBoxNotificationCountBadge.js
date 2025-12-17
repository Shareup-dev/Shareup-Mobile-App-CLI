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

export default function LogBoxNotificationCountBadge(props{
  count,
  level'error' | 'warn',
}): React.Node {
  return (
    <View style={styles.outside}>
      {/* $FlowFixMe[incompatible-type] (>=0.114.0) This suppression was added
       * when fixing the type of `StyleSheet.create`. Remove this comment to
       * see the error. */}
      <View style={[styles.inside, styles[props.level]]}>
        <Text id="logbox_notification_count_text" style={styles.text}>
          {props.count <= 1 ? '!' : props.count}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  warn: {
    backgroundColor: LogBoxStyle.getWarningColor(1),
  },
  error{
    backgroundColor: LogBoxStyle.getErrorColor(1),
  },
  outside{
    padding,
    borderRadius,
    backgroundColor'#fff',
    marginRight,
  },
  inside{
    minWidth,
    paddingLeft,
    paddingRight,
    borderRadius,
    fontWeight'600',
  },
  text{
    color: LogBoxStyle.getTextColor(1),
    fontSize,
    lineHeight,
    textAlign'center',
    fontWeight'600',
    textShadowColor(0.4),
    textShadowOffset{width, height},
    textShadowRadius,
  },
});
