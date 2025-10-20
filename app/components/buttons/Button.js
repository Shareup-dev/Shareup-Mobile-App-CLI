import React from 'react';
import {StyleSheet, TouchableOpacity, Dimensions} from 'react-native';

import colors from '../../config/colors';
import ButtonText from './ButtonText';

export default function AppButton({
  title,
  onPress,
  color = colors.iondigoDye,
  width = '100%',
  style,
  fontSize,
  fontColor,
  icon,
  disabled = false,
}) {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[styles.button, { backgroundColor: color, width }, style]}
      onPress={onPress}
    >
      {icon}
      <ButtonText fontSize={fontSize} fontColor={fontColor}>
        {title}
      </ButtonText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 25,
    elevation: 6,
    height: 50,
    justifyContent: 'center',
    marginVertical: 10,
    padding: 15,
    paddingHorizontal: 40,
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: { width: 1, height: 13 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
  },
});
