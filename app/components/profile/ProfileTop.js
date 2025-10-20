import React, {useContext} from 'react';
import {View, StyleSheet, Text} from 'react-native';

import colors from '../../config/colors';
import Icon from '../Icon';
import UserProfilePicture from '../UserProfilePicture';
import Tab from '../buttons/Tab';
import IconBar from '../tab-bar/IconBar';
import routes from '../../navigation/routes';
import authContext from '../../authContext';
import Posts from './Posts';
import StoriesList from '../lists/StoriesList';

const profilePictureSize = 80;

export default function ProfileTop({
  navigation,
  currentTab,
  onIconBarTab,
  tabs,
  numberOfPosts,
}) {
  const {userData} = useContext(authContext)?.userState;

  return (
    <View style={styles.container}>
      <View style={styles.padding}>
        <View style={styles.row1}>
          <View style={styles.profilePicture}>
            <UserProfilePicture size={profilePictureSize} />
            <Icon
              name="pluscircle"
              type="AntDesign"
              color={colors.iondigoDye}
              style={styles.addProfilePictureIcon}
              backgroundSizeRatio={1}
              size={25}
            />
          </View>
          <View style={styles.counterWrapper}>
            <Text>{numberOfPosts}</Text>
            <Text>Posts</Text>
          </View>
          <View style={styles.counterWrapper}>
            <Text>0</Text>
            <Text>Followers </Text>
          </View>
          <View style={styles.counterWrapper}>
            <Text>0</Text>
            <Text>Following</Text>
          </View>
        </View>

        {/** Row 2 */}
        <View style={styles.row2}>
          <Text style={styles.username}>{userData.firstName}</Text>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Varius
            tellus placerat leo mi quis.
          </Text>
          <Tab
            title="Edit Profile"
            color={colors.LightGray}
            style={styles.editProfileButton}
            titleStyle={styles.editProfileButtonTitle}
            onPress={() => navigation.navigate(routes.EDIT_PROFILE)}
          />
        </View>
      </View>
      <StoriesList navigation={navigation} style={styles.storiesList} />

      <IconBar tabs={tabs} currentTab={currentTab} onTab={onIconBarTab} />

      {currentTab === 'posts' && <Posts navigation={navigation} />}
    </View>
  );
}

const styles = StyleSheet.create({
  addProfilePictureIcon: {
    bottom: 0,
    position: 'absolute',
    right: 0,
  },
  container: {
    marginBottom: 20,
  },
  counterWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  createStoryCard: {
    marginRight: 5,
    marginVertical: 10,
  },
  editProfileButton: {
    borderRadius: 10,
    marginTop: 20,
  },
  editProfileButtonTitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  padding: {
    paddingHorizontal: 30,
  },
  profilePicture: {
    height: profilePictureSize,
    marginRight: 20,
    width: profilePictureSize,
  },
  row1: {
    alignItems: 'flex-end',
    flexDirection: 'row',
  },
  row2: {
    marginTop: 30,
  },
  storiesContainer: {
    marginBottom: 10,
  },
  storiesList: {
    marginTop: 10,
  },
  storyCard: {
    marginRight: 10,
    marginVertical: 10,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
