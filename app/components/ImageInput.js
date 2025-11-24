import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Image,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import Video from 'react-native-video';
import {MaterialCommunityIcons} from 'react-native-vector-icons';
import * as ImagePicker from 'react-native-image-picker';

import colors from '../config/colors';
import Icon from './Icon';

export default function ImageInput({imageUri, onChangeImage, isSwap}) {
  // useEffect(() => {
  //   requestPermission();
  // }, []);

  // const requestPermission = async () => {
  //   const {granted} = await ImagePicker.requestCameraPermissionsAsync();
  //   if (!granted) alert('You need to enable permission to access the library');
  // };
  
  const onPress = () => {
    if (!imageUri) selectImage();
    else
      Alert.alert('Delete', 'Are you sure you want to delete this image?', [
        {text: 'Yes', onPress: () => onChangeImage(imageUri)},
        {text: 'No'},
      ]);
  };

  const selectImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        allowsMultipleSelection: true,
        quality: 0.5,
      });
      if (!result.cancelled) onChangeImage(result.uri);
    } catch (error) {
      console.error('Error reading an image', error);
    }
  };
  
  const type = imageUri?.split('.').pop();
  
  
  return (
    <View style={styles.container}>
      {imageUri ? (
        <>
          <Icon
            name="close"
            type="AntDesign"
            style={styles.closeIcon}
            backgroundColor={colors.LightGray}
            color={colors.white}
            backgroundSizeRatio={0.8}
            size={25}
            onPress={onPress}
          />
          { type === "image" || type === "jpg"
          ?<Image source={{uri: imageUri}} style={styles.Image} />
          :<Video
          resizeMode={'contain'}
          style={[styles.Image]}
          source={{
            uri: imageUri,
          }}
          repeat={true}
        />

          }
        </>
      ) : (
        isSwap && (
          <TouchableWithoutFeedback onPress={onPress}>
            <Image
              source={require('../assets/icons/swap-square-dashed.png')}
              style={styles.swapIcon}
            />
          </TouchableWithoutFeedback>
        )
      )} 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: 250,
    justifyContent: 'center',
    width: '100%',
  },
  Image: {
    width: '100%',
    height: '100%',
  },
  swapIcon: {
    width: 100,
    height: 100,
  },
  closeIcon: {
    position: 'absolute',
    top: 5,
    right: 5,
    zIndex: 1,
    opacity: 0.8,
  },
  backgroundMedia: {
    zIndex: -10,
    width: '100%',
    height: '100%',
    backgroundColor:'#333'
  },
});
