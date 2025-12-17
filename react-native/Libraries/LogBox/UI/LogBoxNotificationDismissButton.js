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
import Image from '../../Image/Image';
import StyleSheet from '../../StyleSheet/StyleSheet';
import LogBoxButton from './LogBoxButton';
import * as LogBoxStyle from './LogBoxStyle';
import * as React from 'react';

export default function LogBoxNotificationDismissButton(props{
  id,
  onPress() => void,
}): React.Node {
  return (
    <View style={styles.container}>
      <LogBoxButton
        id={props.id}
        backgroundColor={{
          default: LogBoxStyle.getTextColor(0.3),
          pressed(0.5),
        }}
        hitSlop={{
          top,
          right,
          bottom,
          left,
        }}
        onPress={props.onPress}
        style={styles.press}>
        <Image
          source={require('./LogBoxImages/close.png')}
          style={styles.image}
        />
      </LogBoxButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    flexDirection'row',
    flexGrow,
    flexShrink,
    flexBasis'auto',
    marginLeft,
  },
  press{
    height,
    width,
    borderRadius,
    alignSelf'flex-end',
    alignItems'center',
    justifyContent'center',
  },
  image{
    height,
    width,
    tintColor(1),
  },
});
