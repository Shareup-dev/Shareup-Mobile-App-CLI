import React from 'react';
import {
  StatusBar,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import colors from '../../config/colors';
import Icon from '../Icon';

export default function CameraHeader({title, style, onClosePress}) {
  return (
    <View
      style={[styles.container, {paddingTop: StatusBar.currentHeight}, style]}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity onPress={onClosePress}>
        <Icon
          name="close"
          type="AntDesign"
          size={25}
          color={colors.dark}
          style={styles.icon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 2,
    borderColor: colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 5,
    paddingHorizontal: 20,
    position: 'absolute',
    width: '100%',
    zIndex: 1,
  // ...
  },
  icon: {
    marginTop: 10,
  },
  title: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '500',
  },
});
