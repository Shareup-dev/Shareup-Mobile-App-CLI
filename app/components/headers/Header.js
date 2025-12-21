/* eslint-disable no-unused-vars */
import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import colors from '../../config/colors';
/**
 * pass a component for {left, middle, right} props
 */
export default function Header({
  left,
  middle,
  right,
  backgroundColor = colors.lighterGray,
  headerContainerStyle,
}) {
  return (
    <SafeAreaView>
      <View
        style={[
          styles.container,
          {backgroundColor: backgroundColor},
          headerContainerStyle,
        ]}
      >
        <View>{left}</View>
        <View>{middle}</View>
        <View>{right}</View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.LightGray,
    display: 'flex',
    flexDirection: 'row',
    height: 60,
    justifyContent: 'space-between',
    paddingHorizontal: 13,
    width: '100%',
  },
});
