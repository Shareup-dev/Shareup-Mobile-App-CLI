import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";

import LinkButton from "./buttons/LinkButton";
import UserProfilePicture from "./UserProfilePicture";
import Tab from "./buttons/Tab";

import routes from "../navigation/routes";
import constants from "../config/constants";
import colors from "../config/colors";

const { postTypes } = constants;

export default function WritePost({ navigation, style, groupPost, groupId }) {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(routes.ADD_POST, {
            postType: postTypes.CREATE_POST,
            groupPost,
            groupId,
          })
        }
      >
        <View style={styles.writePostContainer}>
          <UserProfilePicture size={45} />
          <LinkButton
            title="We share, Do you? "
            fontSize={12}
            style={styles.shareButton}
          />
        </View>
      </TouchableOpacity>

      <View style={styles.writePostTabsWrapper}>
        <Tab
          title="Hang Share"
          color={colors.white}
          iconImage={require("../assets/icons/hangshare-icon.png")}
          iconSize={20}
          width="30%"
          titleStyle={styles.tabsTitle}
          sizeRatio={0.95}
          onPress={() =>
            navigation.navigate(routes.ADD_POST, {
              postType: postTypes.HANG_SHARE,
            })
          }
        />
        <View style={styles.verticalLine} />
        <Tab
          title="Share Up"
          color={colors.white}
          iconImage={require("../assets/icons/share-2-icon.png")}
          iconSize={20}
          width="30%"
          titleStyle={styles.tabsTitle}
          sizeRatio={0.95}
          onPress={() =>
            navigation.navigate(routes.ADD_POST, {
              postType: postTypes.SHARE_UP,
            })
          }
        />
        <View style={styles.verticalLine} />
        <Tab
          title="Swap"
          color={colors.white}
          width="30%"
          iconImage={require("../assets/icons/swap-icon.png")}
          iconSize={15}
          titleStyle={styles.tabsTitle}
          sizeRatio={0.95}
          onPress={() => navigation.navigate(routes.SWAP)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // backgroundColor: colors.white,
  },
  shareButton: {
    color: colors.mediumGray,
    marginLeft: 10,
  },
  tabsTitle: {
    fontWeight: "500",
  },
  verticalLine: {
    backgroundColor: colors.LightGray,
    height: 25,
    width: 1.5,
  },
  writePostContainer: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderColor: colors.LightGray,
    borderTopWidth: 1,
    flexDirection: "row",
    marginBottom: 1,
    padding: 10,
    paddingHorizontal: 15,
  },
  writePostTabsWrapper: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderBottomWidth: 1.5,
    borderColor: colors.LightGray,
    flexDirection: "row",
    justifyContent: "center",
  },
});
