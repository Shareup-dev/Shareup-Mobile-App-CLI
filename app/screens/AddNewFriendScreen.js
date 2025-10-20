import React, {useEffect, useState, useContext} from 'react';
import {FlatList, StyleSheet, Text} from 'react-native';
import {useSelector} from 'react-redux';

import Screen from '../components/Screen';
import {Header, HeaderTitle} from '../components/headers';
import Icon from '../components/Icon';
import ListItem from '../components/lists/ListItem';
import defaultStyles from '../config/styles';
import UserService from '../services/user.service';
import authContext from '../authContext';
import FriendService from '../services/FriendService';
import store from '../redux/store';
import {sentRequestsActions} from '../redux/sentRequests';
import colors from '../config/colors';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';

export default function AddNewFriendScreen({navigation}) {
  const [users, setusers] = useState([]);
  const [sentto, setSentto] = useState([]);
  const {user: loggedInUser} = useContext(authContext);

  let alreadySentTo = useSelector(state => state.sentRequests);

  useEffect(() => {
    UserService.getUsers().then(resp => {
      let allUsers = resp.data.filter(person => person.id !== loggedInUser.id);

      UserService.getFriendRequestSent(loggedInUser.email).then(resp => {
        let sentRequests = resp.data;

        let differedReqs = allUsers.filter(
          ({id: id1}) => !sentRequests.some(({id: id2}) => id2 === id1),
        );
        setusers(differedReqs);
      });
    });
  }, []);

  const onSendRequest = recievedUser => {
 
    if (!recievedUser.firstName) {
      return;
    }
    if (sentto.filter(user => user.email === recievedUser.email)[0]) {
   
      return;
    }
    setSentto(previousState => {
      return [...previousState, recievedUser];
    });
    store.dispatch(
      sentRequestsActions.setList([...alreadySentTo, recievedUser]),
    );
    FriendService.sendRequest(loggedInUser.id, recievedUser.id).then(
      resp => {},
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
  middle={<HeaderTitle><Text>Add New Friends</Text></HeaderTitle>}
      />
      <FlatList
        contentContainerStyle={styles.groupsList}
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <ListItem
            user={item}
            image={item.profilePicturePath}
            title={item.firstName}
            tabTitle={
              sentto.filter(user => user.email === item.email)[0]
                ? 'Sent'
                : 'Send Request'
            }
            color={
              sentto.filter(user => user.email === item.email)[0]
                ? colors.iondigoDye
                : colors.lighterGray
            }
            fontColor={
              sentto.filter(user => user.email === item.email)[0]
                ? colors.white
                : colors.dark
            }
            subTitle="Recommended"
            onPress={onSendRequest}
            style={[defaultStyles.listItemStyle, defaultStyles.lightShadow]}
            displayLeft={true}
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
  groupsList: {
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
