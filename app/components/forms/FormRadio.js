import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { useFormikContext } from "formik";
import { RadioButton } from "react-native-paper";

import colors from "../../config/colors";
import ErrorMessage from "./ErrorMessage";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import defaultStyles from "../../config/styles";

export default function FormRadio({ name, style }) {
  const { values, handleChange, errors } = useFormikContext();
  return (
    <View style={[styles.container, style]}>
      <RadioButton.Group
        value={values[name].toString()}
        onValueChange={handleChange(name)}
      >
        <Text style={[styles.title, defaultStyles.fontWeightMedium]}>
          Gender
        </Text>

        <RadioButton.Item
          label="Male"
          value="Male"
          color={colors.iondigoDye}
          style={styles.radioItem}
          labelStyle={styles.label}
        />

        <RadioButton.Item
          label="Female"
          value="Female"
          color={colors.iondigoDye}
          style={styles.radioItem}
          labelStyle={styles.label}
        />
        <ErrorMessage error={errors[name]} visible={errors[name]} />
      </RadioButton.Group>
    </View>
  );
}

const styles = StyleSheet.create({
  RadioTitle: {
    fontSize: 22,
    marginBottom: 10,
  },
  container: {
    width: "100%",
  },
  label: {
    fontSize: 19,
  },
  radioItem: {
    flexDirection: "row",
    height: 50,
    margin: 0,
    padding: 0,
    width: "100%",
  },
  title: { color: colors.dark, fontSize: 20 },
});
