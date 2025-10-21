import React from "react";
import { View, StyleSheet, Text, TouchableWithoutFeedback } from "react-native";

import colors from "../../config/colors";
import Icon from "../Icon";
import defaultStyles from "../../config/GlobalStyles";

export default function HangCard({ title, image, onPress }) {
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View style={[styles.container, defaultStyles.lightShadow]}>
        <Icon image={image} backgroundSizeRatio={0.8} />
        <Text>{title}</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.lighterGray,
    borderRadius: 5,
    borderWidth: 1,
    height: 100,
    justifyContent: "center",
    margin: 10,
    width: 100,
  },
});
