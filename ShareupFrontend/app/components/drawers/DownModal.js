import React from "react";
import { View, StyleSheet } from "react-native";
import Modal from "react-native-modal";

import defaultStyle from "../../config/GlobalStyles";
import colors from "../../config/colors";

export default function DownModal({ isVisible, setIsVisible, children }) {
  return (
    <Modal
      style={styles.modal}
      isVisible={isVisible}
      swipeDirection={["down"]}
      onSwipeComplete={() => setIsVisible(false)}
      onBackdropPress={() => setIsVisible(false)}
      backdropOpacity={0.2}
    >
      <View style={[styles.container, defaultStyle.shadow]}>{children}</View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    bottom: 0,
    overflow: "hidden",
    padding: 10,
    position: "absolute",
    width: "100%",
  },
  modal: {
    flex: 1,
    margin: 0,
    padding: 0,
  },
});
