import { Dimensions, Image, StyleSheet, Platform } from "react-native";

import React from "react";

const renderImage = (mainLogo, style) => {
  if (mainLogo == true)
    return (
      <Image
        style={[styles.logo, style]}
        source={require("../assets/logo.png")}
      />
    );
  else
    return (
      <Image
        style={[styles.secondaryLogo, style]}
        source={require("../assets/main-logo.png")}
      />
    );
};

export default function Logo({ mainLogo, style }) {
  return renderImage(mainLogo, style);
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: "center",
    height:
      Dimensions.get("window").height < 800
        ? Dimensions.get("window").height * 0.25
        : Dimensions.get("window").height * 0.35,
    marginBottom: 20,
    width: "100%",

    // resizeMode: "stretch",
  },
  secondaryLogo: {
    height: 62,
    resizeMode: "contain",
    width: 62,
  },
});
