/* eslint-disable no-unused-vars */
import React, {useState} from 'react';
import {StyleSheet, Text, View, Image} from 'react-native';

import {Header, HeaderTitle, HeaderCloseIcon} from '../components/headers';
import Tab from '../components/buttons/Tab';
import Separator from '../components/Separator';
import LinkButton from '../components/buttons/LinkButton';
import colors from '../config/colors';
import Screen from '../components/Screen';
import {launchImageLibrary,launchCamera} from 'react-native-image-picker';
import routes from '../navigation/routes';
import constants from '../config/constants';
import { postDataSliceAction } from '../redux/postDataSlice';
import {useDispatch, useSelector} from 'react-redux';

export default function SwapScreen({navigation, route}) {
  // const [imageUri, setImageUri] = useState('');
  const dispatch = useDispatch();
  const [file, setFile] = useState({});
  const imagePickHandler = () => {
    launchImageLibrary({
      quality: 0.5,
      mediaType: 'photo',
      selectionLimit: 1,
    }).then(({didCancel, assets}) => {
      if (!didCancel) {
        const uris = assets.map(item => {
          return item.uri;
        });
       
        dispatch(postDataSliceAction.setImages(uris)),
      
       
        navigation.navigate(routes.ADD_POST,{
           postType:constants.postTypes.SWAP
        });
      }
    });
  };
  const imageCaptureHandler = () => {
    launchCamera({
      quality: 0.5,
      cameraType:'back',
      mediaType:'photo',

      
    }).then(({didCancel, assets}) => {
      if (!didCancel) {
        const uris = assets.map(item => {
          return item.uri;
        });
        
        dispatch(postDataSliceAction.setImages(uris)),
       
        
        navigation.navigate(routes.ADD_POST,{
           postType:constants.postTypes.SWAP
        });
      }
    });
  };
  return (
    <Screen>
      <Header
        left={<HeaderCloseIcon onPress={() => navigation.goBack()} />}
        middle={<HeaderTitle>Let&apos;s Swap</HeaderTitle>}
      />
      <View style={styles.content}>
        <View style={styles.upperContainer}>
          <Text style={styles.text}>
            To swap you will have to provide clear image of the object you want
            swap
          </Text>

          <Image
            source={require('../assets/icons/swap-square-dashed.png')}
            style={styles.image}
          />
        </View>

        <View style={styles.lowerContainer}>
          <Tab
            title="Let's take picture"
            color={colors.iondigoDye}
            style={styles.button}
            titleStyle={styles.buttonTitleStyle}
            onPress={imageCaptureHandler}
          />
          <Separator text="or" style={styles.separator} />
          <LinkButton
            title="Already have image?"
            fontSize={14}
            style={styles.linkButton}
          />
          <Tab
            title="Continue"
            color={colors.iondigoDye}
            style={styles.button}
            titleStyle={styles.buttonTitleStyle}
            onPress={imagePickHandler}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 50,
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginTop: 40,
  },
  lowerContainer: {
    paddingBottom: 50,
    paddingHorizontal: 20,
  },
  button: {
    height: 40,
  },
  buttonTitleStyle: {
    fontWeight: 'bold',
    color: colors.white,
  },
  linkButton: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  separator: {
    marginVertical: 20,
  },
});
