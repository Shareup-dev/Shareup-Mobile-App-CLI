import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  StatusBar,
} from 'react-native';

import Icon from './Icon';
import colors from '../config/colors';

/**
 * @param {*} onPickFile: required
 * @param {*} onCapture: required
 * @param {*} onRevertCamera: required
 */
export default function CameraBottomActions({
  onPickFile,
  onCapture,
  onRevertCamera,
  mode,
  setMode,
  title,
  capturing = false,
  navigation,
  onlyVideo = false,
}) {
  const styles = StyleSheet.create({
    Header: {
      backgroundColor: '#33333325',
      borderBottomColor: '#cacaca',
      borderBottomWidth: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 15,
      paddingVertical: 10,
    },
    HeaderText: {
      color: '#fff',
      fontSize: 25,
      fontWeight: '600',
    },
    bottomBtn: {
      alignItems: 'center',
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      paddingVertical: 10,
    },
    captureButton: {
      backgroundColor: mode === 'video' ? 'darkred' : colors.white,
      borderRadius: capturing && mode === 'video' ? 5 : 60,
      height: capturing && mode === 'video' ? 50 : 76,
      width: capturing && mode === 'video' ? 50 : 76,
    },
    captureButtonContainer: {
      alignItems: 'center',
      backgroundColor: colors.LightGray,
      borderRadius: 60,
      height: 86,
      justifyContent: 'center',
      width: 86,
    },
    container: {
      alignItems:'baseline',
      bottom: 0,
      flexDirection: 'row',
      height: 120,
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      position: 'absolute',
      width: '100%',
      zIndex: 1,
    },
    iconContainer: {
      flexDirection: 'row',
    },
    modeActive: {
      color: 'darkred',
      fontSize: 18,
      fontWeight: '800',
    },

    modeContainer: {
      backgroundColor: '#00000035',
      flexDirection: 'row',
      justifyContent: 'space-between',
      // width: '100%',
      // position: 'absolute',
      // bottom: 0,
    },
    modeText: {
      color: '#fdfdfd',
      fontSize: 17,
      fontWeight: '700',
      marginHorizontal: 5,
    },
    recordingContainer: {
      alignItems: 'center',
      backgroundColor: '#000',
      flexDirection: 'row',
    },
    recordingIcon: {
      backgroundColor: 'crimson',
      borderRadius: 10,
      height: 15,
      marginHorizontal: 10,
      marginVertical: 10,
      width: 15,
    },
    recordingText: {
      color: '#fdfdfd',
      fontSize: 17,
      fontWeight: '500',
    },
  });

  return (
    <>
      <StatusBar backgroundColor="#000" barStyle="light-content" />

      <View style={styles.container}>
        <TouchableOpacity onPress={onPickFile}>
          <Icon type={'FontAwesome'} name={'file-photo-o'} size={64} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.captureButtonContainer}
          onPress={onCapture}>
          <View style={styles.captureButton} />
        </TouchableOpacity>

        <TouchableOpacity onPress={onRevertCamera}>
          <Icon type={'Ionicons'} name={'camera-reverse-outline'} size={64} />
        </TouchableOpacity>
      </View>
      <View style={styles.Header}>
        <Text style={styles.HeaderText}>{title}</Text>
        <View style={styles.iconContainer}>
         
          <TouchableOpacity onPress={_ => navigation.goBack()}>
            <Icon
              noBackground
              type="MaterialCommunityIcons"
              size={35}
              backgroundSizeRatio={1}
              name={'close'}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </View>
      {capturing ? (
        <View style={styles.recordingContainer}>
          {/* <View style={styles.recordingIcon} /> */}
          {/* <Text style={styles.recordingText}>{` Recording..`}</Text> */}
        </View>
      ) : !onlyVideo && (

        <View style={styles.modeContainer}>
          <TouchableOpacity
            style={styles.bottomBtn}
            onPress={() => setMode('photo')}>
            <Icon
              style={styles.icon}
              name={'camera'}
              noBackground
              color={mode === 'photo' ? 'crimson' : '#fff'}
              type="Entypo"></Icon>
            <Text
              style={[
                styles.modeText,
                {color: mode === 'photo' ? 'crimson' : '#fff'},
              ]}>
              Photo
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setMode('video')}
            style={styles.bottomBtn}>
            <Icon
              style={styles.icon}
              name={'video-camera'}
              noBackground
              color={mode === 'video' ? 'crimson' : '#fff'}
              type="Entypo"
            />
            <Text
              style={[
                styles.modeText,
                {color: mode === 'video' ? 'crimson' : '#fff'},
              ]}>
              Video
            </Text>
          </TouchableOpacity>
        </View>
      )}

    </>
  );
}
