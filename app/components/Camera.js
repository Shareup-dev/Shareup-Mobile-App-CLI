import React from 'react';

import {StyleSheet, Dimensions} from 'react-native';
// import CameraHeader from './headers/CameraHeader'; // Unused - entire component is commented out

export default function AppCamera({
  children,
  style,
  // Unused params (entire component commented out):
  // type, statusPadding, forwardRef
}) {
  // return (
  //   <Camera
  //     ratio={'16:9'}
  //     ref={forwardRef}
  //     type={type}
  //     behavior={Platform.OS === 'ios' ? 'height' : 'height'}
  //     style={[
  //       styles.camera,
  //       {paddingTop: statusPadding ? StatusBar.currentHeight : 0},
  //       style,
  //     ]}>
  //     <CameraHeader title="Story " />
  //     {children}
  //   </Camera>
  // );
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
