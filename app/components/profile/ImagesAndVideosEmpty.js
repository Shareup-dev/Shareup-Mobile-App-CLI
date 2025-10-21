import React from "react";
import { View, StyleSheet, Text } from "react-native";
import colors from "../../config/colors";
import LinkButton from "../buttons/LinkButton";

export default function ImagesAndVideosEmpty({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text1}>Start Sharing your Photo and Videos!</Text>
      <Text style={styles.text2}>
        When you share your photos and videos, they&apos;ll appear in you profile
      </Text>
      {/* <Text style={styles.text3}>Share your first photo or video</Text> */}

      <LinkButton
        title="Share your first photo or video"
        fontSize={15}
        style={styles.linkButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 50,
  },
  linkButton: {
    marginTop: 30,
  },
  text1: {
    fontSize: 17,
  },
  text2: {
    color: colors.mediumGray,
    fontSize: 13,
    marginTop: 20,
    textAlign: "center",
    width: "70%",
  },
});
