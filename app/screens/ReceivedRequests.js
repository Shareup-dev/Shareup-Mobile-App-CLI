import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';

import Screen from '../components/Screen';
import {Header, HeaderTitle} from '../components/headers';
import Icon from '../components/Icon';
import UserService from '../services/user.service';
import routes from '../navigation/routes';
import authContext from '../authContext';
import defaultStyles from '../config/styles';
//import FriendService from '../services/FriendService';
import ListHeader from '../components/lists/ListHeader';
import ListItem from '../components/lists/ListItem';
import colors from '../config/colors';

export default function ReceivedRequests({navigation}) {
  const {userData: user} = useContext(authContext).userState;
  const [requests, setRequests] = useState([]);
  const [acceptedFrom, setAcceptedFrom] = useState([]);
  const [rejectedFrom, setRejectedFrom] = useState([]);

  useEffect(() => {
    let mounted = true
    if (mounted){
    UserService.getFriendRequestRecieved(user.email).then(resp => {
      setRequests(resp.data);
      requests.forEach(request => {
   
      });
    });
  } 
  return () => mounted = false
  }, []);

  const acceptFriendRequest = friend => {
 
    UserService.acceptFriendRequest(user.id, friend.id).then(resp => {
     
    });

    setAcceptedFrom(previousState => {
      return [...previousState, friend];
    });
  };

  const rejectFriendRequest = friend => {

    UserService.declineFriendRequest(user.id, friend.id).then(resp => {
    
    });

    setRejectedFrom(previousState => {
      return [...previousState, friend];
    });
  };

  const getTabTitle = friend => {
    if (acceptedFrom.filter(user => friend.email === user.email)[0]) {
      return 'unfriend';
    }

    if (rejectedFrom.filter(user => friend.email === user.email)[0]) {
      return 'Rejected';
    }
    return 'Reject';
  };

  const renderRequestsList = () => {
    if (requests.length === 0) {
      return (
        <View style={styles.container}>
          <Text style={styles.emptyText}>
            You dont't have any received requests
          </Text>
        </View>
      );
    } else {
      return (
        <View style={styles.container}>
          <FlatList
            contentContainerStyle={styles.groupsList}
            ListHeaderComponent={() => (
              <ListHeader subtitle="Add new friends to know more about them" />
            )}
            data={requests}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => (
              <ListItem
                user={item}
                image={item.profilePicturePath}
                title={item.firstName}
                secondBtnTitle={'Accept'}
                secondBtn={
                  acceptedFrom.filter(user => user.email === item.email)[0] ||
                  rejectedFrom.filter(user => user.email === item.email)[0]
                    ? false
                    : true
                }
                secondBtnAction={acceptFriendRequest}
                tabTitle={getTabTitle(item)}
                color={
                  acceptedFrom.filter(user => user.email === item.email)[0]
                    ? colors.iondigoDye
                    : colors.lighterGray
                }
                fontColor={
                  acceptedFrom.filter(user => user.email === item.email)[0]
                    ? colors.white
                    : colors.dark
                }
                onPress={rejectFriendRequest}
                style={[defaultStyles.listItemStyle, defaultStyles.lightShadow]}
                fullWidth={
                  acceptedFrom.filter(user => user.email === item.email)[0] ||
                  rejectedFrom.filter(user => user.email === item.email)[0]
                    ? true
                    : false
                }
                displayLeft={true}
                showCloseButton={false}
              />
            )}
          />
        </View>
      );
    }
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
  middle={<HeaderTitle><Text>Pending Requests</Text></HeaderTitle>}
      />
      {renderRequestsList()}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-evenly',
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
  info: {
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
  requestBtn: {
    borderRadius: 6,
    elevation: 0,
    height: 35,
    paddingHorizontal: 1,
    padding: 1,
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
