import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { RadioButton } from "react-native-paper";
import colors from "../../config/colors";
import Icon from "../Icon";
import Separator from "../Separator";

export default function RadioItem({ item }) {
  return (
    <>
      <View style={styles.container}>
        <Icon image={item.icon} backgroundSizeRatio={1} size={20} />
        <RadioButton.Item
          value={item.value}
          label={item.label}
          color={colors.iondigoDye}
          style={styles.radioButton}
          labelStyle={styles.radioLabel}
        />
        <Text style={styles.radioDescription}>{item.description}</Text>
      </View>
      <Separator style={styles.separator} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
  },
  radioButton: {
    flexDirection: "row",
    width: "100%",
  },
  radioDescription: {
    color: colors.mediumGray,
    left: "10%",
    position: "absolute",
    top: "65%",
  },
  radioLabel: {
    width: "90%",
  },
  separator: {
    marginVertical: 5,
  },
});
