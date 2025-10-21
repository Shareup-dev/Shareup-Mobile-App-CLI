import React from "react";
import { View, StyleSheet } from "react-native";

import Text from "../Text";
import defaultStyles from "../../config/GlobalStyles";
import colors from "../../config/colors";

export default function ListHeader({ title, subtitle, align = 'center', containerStyle }) {
  return (
    <View style={[styles.container, containerStyle]}>
      {title
        &&
        <Text style={[styles.title, defaultStyles.titleFontSize]} >{title}</Text>
      }
      <Text style={[styles.subtitle, defaultStyles.fontWeightMedium]}>
        {subtitle}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",

    marginVertical: 20,
  },
  subtitle: {
    color: colors.mediumGray,
    fontSize: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 5,
  },
});
