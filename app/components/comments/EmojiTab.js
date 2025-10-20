import React from "react";
import { View, StyleSheet, Text, FlatList } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import colors from "../../config/colors";

export default function EmojiTab({ emoji }) {
  return (
    <TouchableOpacity>
      <View style={styles.container}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: colors.mediumGray,
    borderRadius: 50,
    height: 30,
    justifyContent: "center",
    marginHorizontal: 5,
    width: 65,
  },
  emoji: {
    fontSize: 25,
  },
});
