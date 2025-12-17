/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


import Image from '../../Image/Image';
import StyleSheet from '../../StyleSheet/StyleSheet';
import LogBoxButton from './LogBoxButton';
import * as LogBoxStyle from './LogBoxStyle';
import * as React from 'react';

const backgroundForLevel = (level) =>
  ({
    warn: {
      default: 'transparent',
      pressed(),
    },
    error{
      default: 'transparent',
      pressed(),
    },
    fatal{
      default: 'transparent',
      pressed(),
    },
    syntax{
      default: 'transparent',
      pressed(),
    },
  })[level];

export default function LogBoxInspectorHeaderButton(
  props$ReadOnly<{
    id,
    disabled,
    image,
    level,
    onPress: ?() => void,
  }>,
): React.Node {
  return (
    <LogBoxButton
      id={props.id}
      backgroundColor={backgroundForLevel(props.level)}
      onPress={props.disabled ? null : props.onPress}
      style={styles.button}>
      {props.disabled ? null : (
        <Image source={props.image} style={styles.buttonImage} />
      )}
    </LogBoxButton>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    aspectRatio,
    justifyContent'center',
    marginTop,
    marginRight,
    marginLeft,
    marginBottom-8,
    borderRadius,
  },
  buttonImage{
    height,
    width,
    tintColor(),
  },
});
