import React, {useContext, useEffect, useState, useCallback} from 'react';
import {StyleSheet, Text, View, FlatList, Image, Alert} from 'react-native';

import Screen from '../components/Screen';
import TextField from '../components/TextField';
import Tab from '../components/buttons/Tab';
import Separator from '../components/Separator';
import ListItem from '../components/lists/ListItem';
import defaultStyles from '../config/styles';
import ListHeader from '../components/lists/ListHeader';
import colors from '../config/colors';
import {HeaderWithBackArrow} from '../components/headers';
import UserProfilePicture from '../components/UserProfilePicture';
import routes from '../navigation/routes';
import authContext from '../authContext';
import UserService from '../services/user.service';
import FriendService from '../services/FriendService';
import notificationService from '../services/notificationService';
import store from '../redux/store';
import {sentRequestsActions} from '../redux/sentRequests';
import {receivedRequestsAction} from '../redux/receivedRequest';
import {useSelector} from 'react-redux';
import Toast from 'react-native-toast-message';
import userService from '../services/user.service';
import {useFocusEffect} from '@react-navigation/native';
import NotificationsContext from '../contexts/NotificationsContext';

export default function ActivityScreen({navigation}) {
  const [users, setusers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [sentto, setSentto] = useState([]);
  const {userState} = useContext(authContext);
  const notificationsCtx = useContext(NotificationsContext);
  const [searchResult, setSearchResult] = useState([]);
  const [isSearch, setIsSearch] = useState(false);
  const {user: loggedInUser} = useContext(authContext).userState;
  let alreadySentTo = useSelector(state => state.sentRequests);
  let receivedReq = useSelector(state => state.receivedRequests);

  useFocusEffect(
    useCallback(() => {
      // load users + notifications when screen is focused
      UserService.getUsers()
        .then(resp => {
          let allUsers = resp.data.filter(
            person => person.id !== userState?.userData?.id,
          );
          UserService.getFriendRequestSent(userState?.userData?.email)
            .then(resp => {
              let sentRequests = resp.data;
              store.dispatch(sentRequestsActions.setList(sentRequests));
              let sendFiltered = allUsers.filter(
                ({id: id1}) => !sentRequests.some(({id: id2}) => id2 === id1),
              );
              UserService.getFriendRequestRecieved(userState?.userData?.email)
                .then(resp => {
                  let receivedReq = resp.data;
                  //store.dispatch(receivedRequestsAction.setList(receivedReq));
                  let receiveFiltered = sendFiltered.filter(
                    ({id: id1}) =>
                      !receivedReq.some(({id: id2}) => id2 === id1),
                  );
                  UserService.getFriends(userState?.userData?.email)
                    .then(res => {
                      let friends = res.data;
                      let notFriends = receiveFiltered.filter(
                        ({id: id1}) =>
                          !friends.some(({id: id2}) => id2 === id1),
                      );
                      setusers(notFriends);
                    })
                    .catch(e => console.error('error', e));
                })
                .catch(e => console.error('error', e));
              // differedReqs.forEach(user => {});
              setSentto(resp.data);
            })
            .catch(e => console.error('error', e));
        })
        .catch(e => console.error('error', e));

      // fetch notifications for the logged in user (no UI mutation)
      (async () => {
        try {
          const notifs = await notificationService.getUserNotifications();
          setNotifications(notifs || []);
        } catch (err) {
          console.debug('ActivityScreen: failed to load notifications', err);
        }

        try {
          const countRes = await notificationService.getUnreadCount();
          // backend returns { count: number } or a number directly depending on implementation
          const count = typeof countRes === 'object' && countRes !== null ? (countRes.count ?? countRes.total ?? 0) : (Number(countRes) || 0);
          setUnreadCount(count);
        } catch (err) {
          console.debug('ActivityScreen: failed to load unread count', err);
        }
      })();
      return;
    }, []),
  );

  // Merge real-time notifications from NotificationsContext into local list
  useEffect(() => {
    try {
      const live = notificationsCtx?.notifications || [];
      if (!live || live.length === 0) return;

      setNotifications(prev => {
        const existingIds = new Set(prev.map(i => i.id || i.notificationId));
        const newOnes = live.filter(n => !(existingIds.has(n.id || n.notificationId)));
        if (newOnes.length === 0) return prev;
        return [...newOnes, ...prev];
      });
    } catch (e) {
      // swallow
    }
  }, [notificationsCtx && notificationsCtx.notifications]);

  // const redirectToProfile = (userEmail) => {

  //   navigation.navigate(routes.USER_PROFILE, {userEmail:userEmail} )
  // }
  const onSearchFriend = searchKey => {
    if (searchKey == '') {
      setIsSearch(false);
    } else {
      UserService.search(searchKey).then(resp => {
        let filteredResult = resp.data.filter(
          person => person.id !== userState?.userData?.id,
        );
        setSearchResult(filteredResult);
        setIsSearch(true);
      });
    }
    return;
  };
  const onSendRequest = recievedUser => {
    if (!recievedUser.firstName) {
      return;
    }
    if (sentto.filter(user => user.email === recievedUser.email)[0]) {
      // Toast.show({
      //   position: 'bottom',
      //   visibilityTime: 5000,
      //   type: 'error',
      //   text1: 'Error',
      //   text2: 'Already sent to this user',
      // });
      alreadySentTo = alreadySentTo.filter(
        dost => dost.email !== recievedUser.email,
      );

      setSentto(alreadySentTo);
      store.dispatch(sentRequestsActions.setList(alreadySentTo));
      userService
        .declineFriendRequest(userState?.userData?.id, recievedUser.id)
        .then(resp => resp.data);
      return;
    } else {
      UserService.sendFriendRequest(
        userState?.userData?.id,
        recievedUser.id,
      ).then(resp => {});

      setSentto(previousState => {
        return [...previousState, recievedUser];
      });
      store.dispatch(sentRequestsActions.setList([...sentto, recievedUser]));
    }
  };
  return (
    <Screen>
      <HeaderWithBackArrow
        onBackButton={() => navigation.navigate(routes.FEED)}
        title="Activity"
        rightComponent={<UserProfilePicture size={35} />}
      />
      {/* Notifications list (minimal, non-invasive) */}
      {notifications && notifications.length > 0 && (
        <View style={{ paddingHorizontal: 20, paddingTop: 10 }}>
          <ListHeader title={`Notifications (${unreadCount})`} />
          <FlatList
            data={notifications}
            keyExtractor={item => item.id?.toString() || item.notificationId || Math.random().toString()}
            renderItem={({ item }) => (
              <ListItem
                title={item.message || item.activity || item.type || 'Notification'}
                subTitle={item.created_at || item.createdAt}
                image={item.actor_profile_picture || item.actor?.profilePicturePath}
                onPress={() => {
                  // minimal behavior: mark as read and navigate to post/user if payload exists
                  if (item.id) {
                    notificationService.markAsRead(item.id).catch(() => {});
                  }
                  if (item.post_id || item.postId) {
                    navigation.navigate(routes.POST_DETAIL, { postId: item.post_id || item.postId });
                  } else if (item.actor_id || item.actor?.id) {
                    navigation.navigate(routes.USER_PROFILE, item.actor?.email || item.actor_email || item.actor?.id);
                  }
                }}
                style={[defaultStyles.listItemStyle, defaultStyles.lightShadow]}
                displayLeft={false}
              />
            )}
          />
        </View>
      )}
      <View style={styles.searchContainer}>
        <TextField
          placeholder="Search Friends"
          iconName="search1"
          iconType="AntDesign"
          style={styles.searchbar}
          onChangeText={text => {
            onSearchFriend(text);
          }}
        />

        <View style={styles.tabs}>
          <Tab
            title="Requests"
            onPress={() => {
              navigation.navigate(routes.RECEIVED_REQUESTS);
            }}
            style={styles.tab}
            sizeRatio={0.8}
          />
          <Tab
            title="All Friends"
            style={styles.tab}
            sizeRatio={0.8}
            onPress={() => {
              navigation.navigate(routes.ALL_FRIENDS);
            }}
          />
          <Tab
            title="Sent Requests"
            style={styles.tab}
            sizeRatio={0.8}
            onPress={() => {
              navigation.navigate(routes.SENT_REQUESTS);
            }}
          />
        </View>
      </View>

      <Separator style={styles.separator} />

      <FlatList
        contentContainerStyle={styles.groupsList}
        ListHeaderComponent={
          !isSearch
            ? () => (
                <ListHeader
                  title="There no activity yet !"
                  subtitle="Add new friends to know more about them"
                />
              )
            : () => {
                return null;
              }
        }
        data={!isSearch ? users : searchResult}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          // <ListItem
          //   email={item.email}
          //   user={item}
          //   image={item.profilePicturePath}
          //   title={item.firstName}
          //   tabTitle={
          //     //  sentto.filter(user => user.email === item.email)[0]
          //     alreadySentTo.filter(user => user.email === item.email)[0]
          //       ? 'Cancel Request'
          //       : 'Send Request'
          //   }
          //   color={
          //     alreadySentTo.filter(user => user.email === item.email)[0]
          //       ? colors.iondigoDye
          //       : colors.lighterGray
          //   }
          //   fontColor={
          //     alreadySentTo.filter(user => user.email === item.email)[0]
          //       ? colors.white
          //       : colors.dark
          //   }
          //   subTitle={
          //     alreadySentTo.filter(user => user.email === item.email)[0]
          //       ? 'Request send'
          //       : 'Recommended'
          //   }
          //   onPress={onSendRequest}
          //   showCloseButton={false}
          //   secondBtn={false}
          //   fullWidth={true}
          //   style={[defaultStyles.listItemStyle, defaultStyles.lightShadow]}
          //   displayLeft={!isSearch ? true : false}
          //   onPressProfile={() =>
          //     navigation.navigate(routes.USER_PROFILE, item.email)
          //   }
          // />
          <ListItem
            email={item.email}
            user={item}
            image={item.profilePicturePath}
            title={item.firstName}
            tabTitle={
              sentto.filter((user) => user.email === item.email)[0]
                ? "Sent"
                : "Send Request"
            }
            color={
              sentto.filter((user) => user.email === item.email)[0]
                ? colors.iondigoDye
                : colors.lighterGray
            }
            fontColor={
              sentto.filter((user) => user.email === item.email)[0]
                ? colors.white
                : colors.dark
            }
            subTitle="Recommended"
            onPress={onSendRequest}
            style={[defaultStyles.listItemStyle, defaultStyles.lightShadow]}
            displayLeft={true}
            onPressProfile={() =>
                  navigation.navigate(routes.USER_PROFILE, item.email)
                }
          />
        )}
      />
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
    padding: 15,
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

  groupsList: {paddingTop: 20},
  left: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  listItem: {
    backgroundColor: colors.white,
    borderRadius: 10,
    marginBottom: 13,
    marginHorizontal: 28,
  },

  name: {
    color: colors.dark,
    fontSize: 16,
    fontWeight: '700',
  },
  noFriendsContainer: {
    alignItems: 'center',
    marginTop: 125,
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
  searchContainer: {
    paddingHorizontal: 30,
  },
  searchbar: {
    marginBottom: 10,
  },
  separator: {
    backgroundColor: colors.LightGray,
    marginTop: 20,
  },
  shadowBox: {
    backgroundColor: 'coral',
    height: 50,
    shadowColor: 'red',
  },
  subTitle: {
    fontSize: 12,
  },
  tab: {
    height: 30,
    marginRight: 10,
    width: '30%',
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
});
