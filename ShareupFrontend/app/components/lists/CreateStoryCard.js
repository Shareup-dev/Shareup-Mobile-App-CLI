import React from "react";
import { View, StyleSheet, TouchableOpacity, Image, Text } from "react-native";

import colors from "../../config/colors";
import routes from "../../navigation/routes";
import Icon from "../Icon";

export default function CreateStoryCard({ navigation, style }) {
  return (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate(routes.ADDS_STORY);
      }}
    >
      <View style={[styles.container, style]}>
        <View style={styles.profileImgContainer}>
          <Image
            source={require("../../assets/icons/user-icon.png")}
            resizeMode={"contain"}
            style={styles.profileImg}
          />
        </View>

        <View style={{ alignItems: "center" }}>
          <Icon
            name="pluscircle"
            type="AntDesign"
            size={25}
            color={colors.iondigoDye}
            backgroundSizeRatio={0.75}
            style={styles.addIcon}
          />
          <Text style={styles.createStory}> Create</Text>
          <Text style={styles.createStory}>Story</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  addIcon: {
    top: -10,
  },
  container: {
    backgroundColor: colors.white,
    borderColor: colors.lighterGray,
    borderRadius: 15,
    borderWidth: 1.5,
    height: 150,
    overflow: "hidden",
    width: 100,
  },
  createStory: {
    fontSize: 10,
    textAlign: "center",
    top: -10,
  },
  profileImg: {
    backgroundColor: colors.grayX11Gray,
    height: "50%",
    margin: "25%",
    width: "50%",
  },
  profileImgContainer: { backgroundColor: colors.grayX11Gray, height: 100 },
});
