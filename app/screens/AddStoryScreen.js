import React, {useContext, useRef, useState} from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Image,
  Animated,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
  Keyboard,
  // KeyboardAvoidingView, TouchableWithoutFeedback, Text not used in this screen
  Platform,
} from 'react-native';

import colors from '../config/colors';

import {RNCamera} from 'react-native-camera';
import CameraBottomActions from '../components/CameraBottomActions';
import CameraHeader from '../components/headers/CameraHeader';
import Icon from '../components/Icon';
import {launchImageLibrary} from 'react-native-image-picker';
import AuthContext from '../contexts/authContext';
import Video from 'react-native-video';
import storyService from '../services/story.service';
import {ProgressBar} from 'react-native-paper';
import {storiesAction} from '../redux/stories';
import Screen from '../components/Screen';
import store from '../redux/store';

const {width} = Dimensions.get('window');

export default function AddStoryScreen({navigation}) {
  const cameraRef = useRef(null);

  const windowWidth = Dimensions.get('screen').width;

  const {userData} = useContext(AuthContext)?.userState || {};

  const [isUploading, setIsUploading] = useState(false);
  const [screen, setScreen] = useState('capture');
  const [mode, setMode] = useState('image');
  const [cameraType, setCameraType] = useState('back');
  const [capturing, setCapturing] = useState(false);
  const [story, setStory] = useState({});
  // eslint-disable-next-line react-hooks/refs
  const scale = useRef(new Animated.Value(0)).current;

  const [duration] = useState(10000);
  const [caption, setCaption] = useState('');

  // const options = {
  //   onUploadProgress: e => {
  //     const {loaded, total} = e;
  //     const percentage = Math.floor((loaded * 1) / total);

  //     setProgress(percentage - 0.1);
  //   },
  // };

  // startTime timing variable was unused and removed
  // let pauseTime;

  async function StopRecording() {
    if (cameraRef.current && cameraRef.current.stopRecording) {
      await cameraRef.current.stopRecording();
    }
    StopProgress();
    setCapturing(false);
  }

  const startProgress = () => {
    Animated.timing(scale, {
      toValue: windowWidth,
      useNativeDriver: true,
      duration: duration,
    }).start(() => {
      StopProgress();
      setCapturing(false);
    });
  };

  const StopProgress = () => {
    Animated.timing(scale).reset();
  };

  async function onCapture() {
    if (mode === 'image') {
      let photo = await cameraRef.current.takePictureAsync({
        skipProcessing: true,
        quality: 0.5,
      });
      setStory(photo);
    } else if (mode === 'video') {
      if (capturing) {
        return StopRecording();
      }
      setCapturing(true);
      startProgress();

      const video = await cameraRef.current.recordAsync({
        maxDuration: 10,
        quality: RNCamera.Constants.VideoQuality['288p'],
      });

      setStory(video);
    }
    setScreen('view');
  }

  const imagePickHandler = () => {
    launchImageLibrary({
      quality: 0.5,
      mediaType: mode,
      durationLimit: 1,
      selectionLimit: 1,
      maxHeight: 500,
      maxWidth: 320,
      videoQuality: 'medium',
    })
      .then(res => {
        if (res.didCancel) return;
        else if (res.assets[0].duration > 30) {
          Alert.alert('Ops..', "Sorry you can't upload this video", [null], {
            cancelable: true,
          });
        } else {
          setStory(res.assets[0]);
          setScreen('view');
        }
      })
      .catch(e => {
        console.error('Error reading an image', e.message);
      });

    // if (result.didCancel === true) {
    //   return;
    // }
  };

  const handelRevertCamera = () => {
    setCameraType(prev => (prev === 'back' ? 'front' : 'back'));
  };

  const addStoryHandler = async () => {
    setIsUploading(true);

    let storyData = new FormData();

    const uniId = new Date().valueOf();
    storyData.append('caption', caption);
    storyData.append('story_type', mode);
    storyData.append('stryfiles', {
      name:
        mode === 'image'
          ? `story-image-${uniId}.jpg`
          : `story-video-${uniId}.mp4`,
      type: mode === 'image' ? 'image/jpg' : 'video/mp4',
      uri: story.uri,
    });

    storyService
      .addStory(userData.id, storyData)
      .then(async ({data}) => {
        await store.dispatch(storiesAction.addNewStory(data));
      })
      .catch(e => console.error(e.message))
      .finally(() => {
        setIsUploading(false);
        navigation.goBack();
      });
  };

  return (
    <Screen style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />
      {screen === 'capture' ? (
        <RNCamera
          style={[styles.camera]}
          ratio={'16:9'}
          captureAudio={true}
          ref={ref => {
            cameraRef.current = ref;
          }}
          type={cameraType}
        >
          <CameraBottomActions
            title={'Story'}
            onPickFile={imagePickHandler}
            onCapture={onCapture}
            onRevertCamera={handelRevertCamera}
            mode={mode}
            capturing={capturing}
            setMode={setMode}
            navigation={navigation}
          />
          <Animated.View
            style={{
              backgroundColor: 'crimson',
              position: 'absolute',
              bottom: 0,
              transform: [
                {
                  scaleX: scale,
                },
              ],
              width: 2.1,
              height: 6,
            }}
          />
        </RNCamera>
      ) : (
        <TouchableOpacity activeOpacity={1} onPress={() => Keyboard.dismiss()}>
          <View>
            <ProgressBar
              indeterminate={isUploading}
              color={colors.iondigoDye}
              style={{height: 1.5}}
            />
            <CameraHeader
              title="Story"
              onClosePress={() => setScreen('capture')}
            />
          </View>

          <View style={styles.forwardArrow}>
            <View style={styles.caption}>
              <TextInput
                placeholder="Caption"
                value={caption}
                onChangeText={e => setCaption(e)}
                multiline
              />
            </View>
            <TouchableOpacity
              activeOpacity={0.6}
              disabled={isUploading}
              onPress={addStoryHandler}
            >
              <Icon
                type={'AntDesign'}
                color={'#333'}
                name={'arrowright'}
                size={50}
                style={{
                  marginLeft: 5,
                }}
              />
            </TouchableOpacity>
          </View>

          {mode === 'image' ? (
            <Image
              source={story}
              resizeMode={'contain'}
              style={styles.backgroundMedia}
            />
          ) : (
            <Video
              resizeMode={'contain'}
              style={[styles.backgroundMedia]}
              source={{
                uri: story.uri,
              }}
              repeat
            />
          )}
        </TouchableOpacity>
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({
  backgroundMedia: {
    zIndex: -10,
    width: '100%',
    height: '100%',
    backgroundColor: '#333',
  },
  caption: {
    paddingHorizontal: 15,
    backgroundColor: colors.white,
    borderRadius: 30,
    justifyContent: 'center',
    fontSize: 18,
    maxHeight: 100,
    height: '100%',
    width: '85%',
  },

  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
    height: Dimensions.get('screen').height,
    width: Dimensions.get('screen').width,
  },
  storyImgViewer: {
    flex: 1,
  },
  forwardArrow: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 45 : 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    justifyContent: 'space-between',
    width: width,
  },
  title: {
    fontSize: 32,
    fontWeight: '500',
    color: colors.white,
  },
});
