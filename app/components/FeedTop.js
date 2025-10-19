import React from 'react';
import {View, StyleSheet, Text} from 'react-native';

import colors from '../config/colors';
import JoinGroupList from './lists/JoinGroupList';
import WritePost from './WritePost';

import StoriesList from './lists/StoriesList';

export default function FeedTop({navigation}) {
  return (
    <View>
      <StoriesList navigation={navigation} style={styles.storiesList} />

      <WritePost navigation={navigation} />

      <View style={styles.suggestedGroupsWrapper}>
        <JoinGroupList navigation={navigation} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shareButton: {
    color: colors.mediumGray,
    marginLeft: 10,
  },
  shareWrapper: {
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.LightGray,
    borderTopWidth: 1,
    flexDirection: 'row',
    padding: 10,
    paddingHorizontal: 15,
  },

  storiesList: {
    marginTop: 15,
  },
  suggestedGroupsWrapper: {
    marginHorizontal: 15,
    marginTop: 10,
  },
  tabsTitle: {
    fontWeight: '500',
  },
  tabsWrapper: {
    alignItems: 'center',
    borderBottomWidth: 1.5,
    borderColor: colors.LightGray,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  verticalLine: {
    backgroundColor: colors.LightGray,
    height: 25,
    width: 1.5,
  },
});
