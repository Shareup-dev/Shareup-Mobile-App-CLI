import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

import Text from "./Text";

export default function PickerItem({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.text}>{item.label}</Text>
    </TouchableOpacity>
  );
}
// Note: item prop is used (item.label) so it's kept

const styles = StyleSheet.create({
  text: {
    padding: 20,
  },
});