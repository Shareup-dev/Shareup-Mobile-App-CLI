import React, {useContext, useEffect, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import {useSelector} from 'react-redux';

import {useMessages} from '../backendless';
import Screen from '../components/Screen';
import {ChatRoomHeader} from '../components/headers';
import MessageTextField from '../components/messages/MessageTextField';
import Tab from '../components/buttons/Tab';
import colors from '../config/colors';
import defaultStyles from '../config/styles';
import MessageItem from '../components/messages/MessageItem';
import store from '../redux/store';
import {messagesAction} from '../redux/messagesSlice';
import authContext from '../authContext';

export default function ChatRoomScreen({navigation, route}) {
  const {user} = useContext(authContext);

  const {contact, conversationId} = route.params;

  const messages = useSelector(state => state.messages);

  const messagesListRef = useRef();

  const {
    subscribeToChannel,
    loadConversationMessages,
    updateStoredMessages,
    unsubscribeToChannel,
    sendMessage,
    loading,
  } = useMessages(conversationId);

  useEffect(() => {
    loadConversationMessages(user.id, contact.id);

    subscribeToChannel();

    return () => {
      unsubscribeToChannel();
      store.dispatch(messagesAction.setMessages([]));
    };
  }, [conversationId]);

  const renderListEmpty = () => (
    <View style={styles.emptyMessagesContainer}>
      <Text>0</Text>
      <Text style={[defaultStyles.fontWeightMedium, styles.emptyMarginBottom]}>
        {contact.firstName + ' ' + contact.lastName}
      </Text>
      <Text style={[styles.emptyText, styles.emptyMarginBottom]}>
        You Both Follow Each Other and have 20 mutual Friends.
      </Text>
      <Tab title="View Profile" style={styles.viewProfileTab} />
    </View>
  );

  return (
    <Screen>
      <ChatRoomHeader
        title={contact.firstName + ' ' + contact.lastName}
        profilePicture={contact.profilePicturePath}
        navigation={navigation}
      />
      <View style={styles.separator} />

      {loading && messages.length == 0 && (
        <ActivityIndicator
          size="large"
          color={colors.iondigoDye}
          style={styles.activityIndicator}
        />
      )}

      <FlatList
        data={messages}
        renderItem={({item}) => (
          <MessageItem
            item={item}
            profilePicture={contact.profilePicturePath}
          />
        )}
        keyExtractor={message => message.objectId}
        onEndReached={() => updateStoredMessages(conversationId)}
        onEndReachedThreshold={0.5}
        inverted={true}
        ref={messagesListRef}
        extraData={messages}
        ListFooterComponent={() =>
          loading && messages.length > 10 ? (
            <ActivityIndicator
              size="large"
              color={colors.iondigoDye}
              style={styles.activityIndicator}
            />
          ) : null
        }
      />

      <MessageTextField
        style={styles.messageTextFieldContainer}
        forwardRef={messagesListRef}
        contactId={contact.id}
        onSend={sendMessage}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  activityIndicator: {
    marginVertical: 10,
  },
  bottomPadding: {
    marginBottom: 55,
  },
  emptyMarginBottom: {
    marginBottom: 10,
  },
  emptyMessagesContainer: {
    alignItems: 'center',
    flex: 1,
    height: Dimensions.get('window').height / 1.3,
    justifyContent: 'center',
  },
  emptyText: {
    color: colors.mediumGray,
    textAlign: 'center',
    width: '80%',
  },
  messageTextFieldContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginHorizontal: 20,
    width: '91%',
  },
  plusIcon: {
    alignSelf: 'center',
  },
  separator: {
    backgroundColor: colors.lighterGray,
    height: 7,
    marginTop: 7,
    width: '100%',
  },
  viewProfileTab: {
    backgroundColor: colors.LightGray,
    borderRadius: 5,
    height: 30,
  },
});
