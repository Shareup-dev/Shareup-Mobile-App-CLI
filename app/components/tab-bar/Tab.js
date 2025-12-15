import React from 'react';
import {StyleSheet, View} from 'react-native';

import colors from '../../config/colors';
import TabButton from '../buttons/Tab';

export default function Tab({
  text,
  tabbed = false,
  onPress,
  activeUnderLineColor = colors.primary,
  fontSize = 14,
  underLineWidth = 35,
  underLineHight = 4,
}) {
  return (
    <>
      <TabButton
        title={text}
        onPress={onPress}
        textFontSize={fontSize}
        style={[styles.tabButton, tabbed ? styles.active : styles.inactive]}
      />

      {tabbed && (
        <View
          style={[
            styles.underLine,
            {
              backgroundColor: activeUnderLineColor,
              width: underLineWidth,
              height: underLineHight,
            },
          ]}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  active: {
    backgroundColor: colors.LightGray,
  },
  inactive: {
    backgroundColor: 'transparent',
  },
  tabButton: {
    alignItems: 'center',
    borderRadius: 5,
    height: 30,
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginHorizontal: 4,
  },
  underLine: {
    alignSelf: 'center',
    borderRadius: 15,
    marginTop: 4,
  },
});
