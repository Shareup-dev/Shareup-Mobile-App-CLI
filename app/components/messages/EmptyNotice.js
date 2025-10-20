import React from "react";
import { View, StyleSheet, Text } from "react-native";

import colors from "../../config/colors";
import routes from "../../navigation/routes";
import Tab from "../buttons/Tab";

export default function EmptyNotice({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.bold}>Add Friends and message them directly</Text>
      <Text style={styles.smallGray}>
        Send private messages or share your Favorite posts directly with friends
      </Text>

      <View>
        <Tab
          title="Add Friends"
          style={styles.addFriendsButton}
          width={150}
          titleStyle={styles.buttonTitle}
          onPress={() => navigation.navigate(routes.Add_NEW_FRIEND)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  addFriendsButton: {
    alignSelf: "center",
    backgroundColor: colors.lighterGray,
    borderRadius: 10,
    marginTop: 25,
  },
  bold: {
    alignSelf: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonTitle: {
    fontSize: 14,
    fontWeight: "500",
  },
  container: {
    marginTop: 50,
  },
  smallGray: {
    alignSelf: "center",
    color: colors.mediumGray,
    fontSize: 12,
    marginTop: 10,
    textAlign: "center",
    width: "60%",
  },
});
