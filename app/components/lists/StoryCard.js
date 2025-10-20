import React from 'react';
import {View, StyleSheet, Text, Image, TouchableOpacity} from 'react-native';

import colors from '../../config/colors';
import routes from '../../navigation/routes';

import fileStorage from '../../config/fileStorage';

export default function StoryCard({style, navigation, data}) {
  const addStoryHandler = () => {
    navigation.navigate(routes.STORY_VIEW_SCREEN, data);
  };
  const {stories_List, firstName} = data;

  return (
    <TouchableOpacity onPress={addStoryHandler} activeOpacity={0.8}>
      <View style={[styles.container, style]}>
        <Image
          source={{uri: fileStorage.baseUrl + stories_List[0]?.image}}
          style={{height: '100%', width: '100%',backgroundColor:'#34343460'}}
        />
        <Text style={styles.userName}>{firstName}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  addIcon: {
    alignSelf: 'center',
    top: -5,
  },
  container: {
    borderColor: colors.lighterGray,
    borderRadius: 15,
    borderWidth: 1.5,
    height: 150,
    marginLeft: 2,
    overflow: 'hidden',
    width: 100,
  },
  iconWrapper: {
    alignItems: 'center',
    backgroundColor: colors.grayX11Gray,
    height: '60%',
    justifyContent: 'center',
  },
  text: {
    fontSize: 9,
  },
  textWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    top: -8,
  },
  userName: {
    bottom: 3,
    color: colors.white,
    fontSize: 10,
    left: 10,
    position: 'absolute',
    zIndex: 2,
  },
});
