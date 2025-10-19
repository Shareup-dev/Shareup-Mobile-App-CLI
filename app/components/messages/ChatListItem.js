import React from "react";
import { View, StyleSheet, Text } from "react-native";

import UserProfilePicture from "../UserProfilePicture";
import defaultStyles from "../../config/styles";
import { TouchableHighlight } from "react-native-gesture-handler";
import colors from "../../config/colors";
import Icon from "../Icon";
import routes from "../../navigation/routes";

export default function ChatListItem({
  title = "",
  profilePicture = "",
  lastMessage = "",
  lastMessageTime = "",
  numberOfUnreadMessages = "",
  lastMessageStatus = "",
  isActive = "",
  onPress,
}) {
  return (
    <TouchableHighlight onPress={onPress} underlayColor={colors.lighterGray}>
      <View style={styles.container}>
        {/**Left */}

        <UserProfilePicture
          profilePicture={profilePicture}
          size={50}
          style={styles.profilePicture}
          showActiveStatus={true}
          rightOffsite={5}
        />

        {/** Middle */}
        <View style={styles.middle}>
          <Text
            numberOfLines={1}
            style={[
              defaultStyles.listItemTitle,
              defaultStyles.fontWeightMedium,
            ]}
          >
            {title}
          </Text>

          <Text
            numberOfLines={2}
            style={[
              defaultStyles.listItemSubTitle,
              defaultStyles.fontWeightMedium,
            ]}
          >
            {lastMessage}
          </Text>
        </View>
        {/** Right */}
        <View style={styles.right}>
          {/* <View style={styles.dot} /> */}
          <Text style={styles.time}>{lastMessageTime}</Text>
        </View>
      </View>
    </TouchableHighlight>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    marginHorizontal: 20,
    marginVertical: 10,
  },
  dot: {
    backgroundColor: colors.LightGray,
    borderRadius: 100,
    height: 5,
    justifyContent: "center",
    marginHorizontal: 5,
    width: 5,
  },
  middle: {
    flexDirection: "column",
    width: "70%",
  },
  profilePicture: {
    marginRight: 10,
  },
  right: {
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    marginTop: 10,
  },
  time: {
    color: colors.dimGray,
    fontSize: 11,
  },
});
