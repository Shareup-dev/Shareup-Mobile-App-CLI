import React, {useState, useEffect, useContext} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import moment from 'moment';
import colors from '../../config/colors';
import AuthContext from '../../Contexts/authContext';
import UserProfilePicture from '../UserProfilePicture';

export default function MessageItem({item, profilePicture}) {
  const [time, setTime] = useState();
  const [showTime, setShowTime] = useState(false);

  const {user} = useContext(AuthContext);

  useEffect(() => {
    const messageTime = moment().format('llll');
    setTime(messageTime);
  }, [time]);

  const handelShowTime = () => {
    if (showTime) setShowTime(false);
    else {
      setShowTime(true);
    }
  };

  const renderSentMessage = () => (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={handelShowTime}>
        <View
          style={[
            styles.contentContainer,
            {
              opacity: showTime ? 0.8 : 1,
            },
            styles.sentStyle,
          ]}>
          <Text style={[styles.text, styles.sentText]}>{item.messageData}</Text>
        </View>
      </TouchableWithoutFeedback>

      {showTime && (
        <Animated.Text style={[styles.time, {alignSelf: 'flex-end'}]}>
          {time}
        </Animated.Text>
      )}
    </View>
  );

  const renderReceivedMessage = () => (
    <View style={[styles.container, {flexDirection: 'row'}]}>
      <UserProfilePicture
        size={35}
        profilePicture={profilePicture}
        style={styles.profilePicture}
      />

      <View>
        <TouchableWithoutFeedback onPress={handelShowTime}>
          <View
            style={[
              styles.contentContainer,
              {
                opacity: showTime ? 0.5 : 1,
              },
              styles.receivedStyle,
            ]}>
            <Text style={[styles.text, styles.receivedText]}>
              {item.messageData}
            </Text>
          </View>
        </TouchableWithoutFeedback>

        {showTime && (
          <Animated.Text style={[styles.time, {alignSelf: 'flex-start'}]}>
            {time}
          </Animated.Text>
        )}
      </View>
    </View>
  );

  return user.id == item.publisher
    ? renderSentMessage()
    : renderReceivedMessage();
}

const styles = StyleSheet.create({
  container: {
    margin: 5,
    marginHorizontal: 20,
  },
  contentContainer: {
    alignSelf: 'flex-end',
    backgroundColor: colors.iondigoDye,
    borderRadius: 50,
    flexDirection: 'column',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  profilePicture: {
    marginRight: 5,
  },
  receivedStyle: {
    alignSelf: 'flex-start',
    backgroundColor: colors.lighterGray,
  },
  receivedText: {
    color: colors.dark,
  },
  sentStyle: {
    alignSelf: 'flex-end',
    backgroundColor: colors.iondigoDye,
  },
  sentText: {
    color: colors.white,
  },
  text: {
    fontSize: 17,
  },
  time: {
    color: colors.dark,
    fontSize: 12,
    marginRight: 10,
    marginTop: 5,
  },
});
