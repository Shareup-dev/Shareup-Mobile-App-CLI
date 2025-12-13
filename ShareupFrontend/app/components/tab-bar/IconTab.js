import React from "react";
import { StyleSheet, View } from "react-native";

import colors from "../../config/colors";
import TabButton from "../buttons/Tab";

export default function IconTab({ icon, onPress, tabbed, showSeparator }) {
  return (
    <>
      <TabButton
        //   iconSize={25}
        iconImage={icon.image}
        iconName={icon.name}
        iconType={icon.type}
        color="transparent"
        style={[styles.tabButton, tabbed ? styles.active : styles.inactive]}
        onPress={onPress}
      />

      {showSeparator && <View style={styles.separator} />}
    </>
  );
}

const styles = StyleSheet.create({
  active: {
    backgroundColor: colors.LightGray,
  },
  container: {
    margin: 5,
  },
  inactive: {
    backgroundColor: "transparent",
  },

  separator: {
    backgroundColor: colors.dark,
    height: "90%",
    width: 2,
  },

  tabButton: {
    alignItems: "center",
    borderRadius: 5,
    height: 25,
    justifyContent: "center",
    width: 70,
  },

  underLine: {
    alignSelf: "center",
    backgroundColor: "#4485F2",
    borderRadius: 15,
    height: 4,
    marginTop: 3,
    width: 35,
  },
});
