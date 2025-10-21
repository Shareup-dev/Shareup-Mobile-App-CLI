import React from "react";
import { View, StyleSheet, Text } from "react-native";

import colors from "../../config/colors";
import defaultStyles from "../../config/GlobalStyles";
import Tab from "../buttons/Tab";
import constants from "../../config/constants";

export default function SwapActionContainer({item,onPress}) {

  return (
    <View style={styles.container}>
      <View style={styles.categoryContainer}>
        <Text style={[styles.title, defaultStyles.fontWeightMedium]}>
          
        </Text>
        <Text style={styles.description}></Text>
      </View>
      {/* <Text
          style={[
            styles.title,
            {
              fontSize: 15,
              color: colors.iondigoDye,
              fontWeight: "bold",
            }
          ]}>
          Swap
        </Text> */}
      <Tab
        title={item.allPostsType === constants.postTypes.SWAP ? "Swap" : "Hang"}
        color={colors.iondigoDye}
        fontColor={colors.white}
        width={80}
        style={styles.swapTab}
        // onPress={onPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.lighterGray,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  description: {
    color: colors.dimGray,
    fontSize: 12,
  },
  swapTab: {
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
  },
});
