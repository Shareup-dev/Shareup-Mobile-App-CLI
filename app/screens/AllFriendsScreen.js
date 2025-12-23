/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';

import {Header, HeaderTitle} from '../components/headers';
import authContext from '../contexts/authContext';
import UserService from '../services/user.service';
import defaultStyles from '../config/GlobalStyles';
//import FriendService from '../services/FriendService';
import ListItem from '../components/lists/ListItem';
import Icon from '../components/Icon';
import Screen from '../components/Screen';
import colors from '../../app/config/colors';
import routes from '../navigation/routes';
import FriendCard from '../components/lists/FriendCard';
import {Texts} from '../Materials/Text';
import {postRefreshAction} from '../redux/postRefreshSlice';
import {useDispatch} from 'react-redux';

export default function AllFriendsScreen({navigation}) {
  const [friends, setFriends] = useState([]);
  const [removed, setremoved] = useState([]);
  const {
    userState: {userData: loggedInUser},
    authActions,
  } = useContext(authContext);
  const dispatch = useDispatch();

  useEffect(() => {
    UserService.getFriends(loggedInUser.email).then(resp => {
      resp.data.forEach(dost => dost.email);
      setFriends(resp.data);
    });
  }, []);

  const UnfriendConfirmationDialog = friend => {
    return Alert.alert(
      'Confirm',
      `Are you sure you want to Unfriend ${friend.firstName} ?`,
      [
        {
          text: 'Yes',
          onPress: () => {
            // setremoved((previousState) => {
            //   return [...previousState, friend];
            // })
            UserService.deleteFriend(loggedInUser.id, friend.id).then(
              removeResp => {
                authActions.updateUserInfo({
                  ...loggedInUser,
                  numberOfFriends: loggedInUser.numberOfFriends - 1,
                });
                setFriends(previousFriends => {
                  return previousFriends.filter(
                    dost => dost.email !== friend.email,
                  );
                });
              },
            );
          },
        },
        {text: 'No', onPress: () => {}},
      ],
    );
  };
  const onClickAddFriends = () => {
    navigation.navigate(routes.Add_NEW_FRIEND);
  };

  const renderFriendsList = () => {
    if (friends.length === 0) {
      return (
        <View style={styles.noFriendsContainer}>
          <Texts style={styles.noFriendsText} size={15}>
            No Friends Found
          </Texts>
          <TouchableOpacity
            style={styles.addFriendsButton}
            color={colors.LightGray}
            onPress={() => {
              navigation.navigate(routes.Add_NEW_FRIEND);
            }}
          >
            <Texts size={15}>Add Friends</Texts>
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <View style={styles.container}>
        <FlatList
          data={friends}
          ListHeaderComponent={() => <></>}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => (
            <ListItem
              user={item}
              image={item.profilePicturePath}
              title={item.firstName}
              tabTitle={'Unfriend'}
              color={colors.iondigoDye}
              fontColor={colors.white}
              subTitle="Connected"
              showCloseButton={false}
              fullWidth={true}
              onPress={UnfriendConfirmationDialog}
              onPressProfile={_ =>
                navigation.navigate(routes.FRIEND_PROFILE, {user: item})
              }
              style={[defaultStyles.listItemStyle, defaultStyles.lightShadow]}
              displayLeft={true}
            />
          )}
        />
      </View>
    );
  };

  return (
    <Screen>
      <Header
        backgroundColor={colors.white}
        left={
          <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
            <Icon
              name="chevron-back"
              type="Ionicons"
              size={25}
              backgroundSizeRatio={1}
            />
          </TouchableWithoutFeedback>
        }
        middle={
          <HeaderTitle>
            <Text>All Friends</Text>
          </HeaderTitle>
        }
      />
      {renderFriendsList()}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
  },
  addFriendsButton: {
    backgroundColor: colors.LightGray,
    borderRadius: 7,
    padding: 12,
    paddingHorizontal: 40,
  },
  container: {
    backgroundColor: 'white',
    flex: 1,
    paddingTop: 30,
  },

  dp: {
    height: 56,
    marginRight: 20,
    width: 56,
  },
  emptyText: {
    fontSize: 18,
    marginTop: 150,
    textAlign: 'center',
  },
  friendCard: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  left: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  listItem: {
    backgroundColor: colors.white,
    borderRadius: 10,
    marginBottom: 15,
    marginHorizontal: 10,
  },
  name: {
    color: colors.dark,
    fontSize: 16,
    fontWeight: '700',
  },
  noFriendsContainer: {
    alignItems: 'center',
    backgroundColor: 'white',
    flex: 1,
    paddingTop: 125,
  },
  noFriendsText: {
    fontSize: 25,
    marginBottom: 25,
  },
  recommendation: {
    display: 'flex',
    flexDirection: 'column',
  },
  requestBtn: {
    borderRadius: 6,
    elevation: 0,
    height: 35,
    paddingHorizontal: 1,
    padding: 1,
    shadowColor: 'red',
  },
  shadowBox: {
    backgroundColor: 'coral',
    height: 50,
    shadowColor: 'red',
  },
  subTitle: {
    fontSize: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
});
