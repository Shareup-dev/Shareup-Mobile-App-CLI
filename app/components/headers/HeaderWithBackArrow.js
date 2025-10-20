import React from 'react';
import {View, StyleSheet, TouchableWithoutFeedback, Text} from 'react-native';
import colors from '../../config/colors';

import Icon from '../Icon';

export default function HeaderWithBackArrow({
  onBackButton,
  title,
  component,
  leftComponent,
  rightComponent,
  titleStyle,
}) {
  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={onBackButton}>
        <Icon
          name="chevron-back"
          type="Ionicons"
          size={35}
          backgroundSizeRatio={0.8}
        />
      </TouchableWithoutFeedback>
      {leftComponent}
      {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}
      {component}
      {rightComponent && (
        <View style={styles.rightComponent}>{rightComponent}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#FFF',
    flexDirection: 'row',
    height: 60,
    paddingHorizontal: 13,
    paddingVertical: 10,
    width: '100%',
  },
  rightComponent: {
    position: 'absolute',
    right: '2%',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});
