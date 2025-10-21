import React from "react";
import { View, StyleSheet, Image, Text, Dimensions } from "react-native";

import colors from "../../config/colors";
import defaultStyle from "../../config/GlobalStyles";
import Icon from "../Icon";

const width = Dimensions.get("window").width / 2 - 15;
const height = Dimensions.get("window").height / 3;

export default function LongCard({
  style,
  image,
  title,
  subTitle,
  navigation,
}) {

  return (
    <View style={[styles.container, style]}>
      <Image
        source={
          image
            ? { uri: image }
            : require("../../assets/images/group-texture.png")
        }
        style={styles.image}
      />
      <View style={styles.titlesContainer}>
        <Text style={styles.title}>{title}</Text>
        {subTitle && (
          <View style={styles.privacyBadge}>
            <Icon
              backgroundColor={colors.lighterGray}           
              size={30}
              type={subTitle === "Public" ? "Entypo" : "Ionicons"}
              name={subTitle === "Public" ? "globe" : "lock-closed"}
            />
            <Text style={styles.subTitle}>{subTitle}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.lighterGray,
    borderColor: colors.lighterGray,
    borderRadius: 10,
    borderWidth: 2,
    overflow: "hidden",
    width: width,
  },
  image: {
    height: height - 50,
    resizeMode: "cover",
    width: width - 3,
  },
  privacyBadge: {
    bottom: 0,
    flexDirection: "row",
    marginTop: 10,
    position: "absolute",
    right: 0,
  },
  subTitle: {
    color: colors.dark,
    marginTop: 5,
  },
  title: {
    color: colors.dark,
    fontSize: 18,
    fontWeight: "bold",
    marginTop: -3,
    width: 110,
  },
  titlesContainer: {
    bottom: 1,
    flexDirection: "row",
    height: "auto",
    justifyContent: "space-between",
    margin: 7,
    zIndex: 1,
  },
});
