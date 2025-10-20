import React from "react";
import { View, StyleSheet, Text } from "react-native";
import Icon from "../components/Icon";
import colors from "../config/colors";
import defaultStyles from "../config/styles";

export default function DrawerButtons({ iconImage, title }) {
  return (
    <View style={[styles.container, defaultStyles.lightShadow]}>
      <Icon image={iconImage} backgroundSizeRatio={1} size={23} />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 5,
    flexDirection: "row",
    margin: 5,
    marginBottom: 10,
    paddingLeft: 5,
    paddingVertical: 10,
    width: 120,
  },
  title: {
    fontSize: 12,
    marginLeft: 5,
  },
});
