/* eslint-disable no-unused-vars */
import React from 'react';

import {StyleSheet, Dimensions} from 'react-native';

export default function AppCamera({
  children,
  style,
}) {
  // Note: Entire Camera component is commented out
  // Removed unused params: type, statusPadding, forwardRef
  return <></>;
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
    height: Dimensions.get('screen').height,
    padding: 0,
    width: Dimensions.get('screen').width,
  },
  screen: {
    padding: 0,
    // paddingTop: StatusBar.currentHeight,
    // to add a top padding same as the hight of the statusbar hight of any device
    // and it will not add extra padding with SafeAreaView in ios
    flex: 1,
  },
});
