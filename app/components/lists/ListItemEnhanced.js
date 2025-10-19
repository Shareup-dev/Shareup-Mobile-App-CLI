import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  TouchableWithoutFeedback,
} from "react-native";

import colors from "../../config/colors";
import AppText from "../Text";
import Icon from "../Icon";
import defaultStyle from "../../config/styles";
import IconButton from "../buttons/IconButton";

export default function ListItemEnhanced({
  title,
  subTitle,
  subSubTitle,
  image,
  IconComponent,
  onPress,
  style,
}) {
  return (
    <>
      <TouchableWithoutFeedback onPress={onPress}>
        <View style={[styles.listItem, defaultStyle.lightShadow, style]}>
          {IconComponent}
          {image && <Image source={image} style={styles.image} />}
          <View style={styles.detailsContainer}>
            <AppText numberOfLines={1} style={styles.title}>
              {title}
            </AppText>
            {subTitle && (
              <AppText numberOfLines={2} style={styles.subTitle}>
                {subTitle}
              </AppText>
            )}
            {subSubTitle && (
              <AppText numberOfLines={2} style={styles.subSubTitle}>
                {subSubTitle}
              </AppText>
            )}
          </View>

          <View style={styles.leftContainer}>
            <IconButton
              onPress={() => alert("Item Added")}
              IconComponent={
                <Icon
                  name="plussquare"
                  type="AntDesign"
                  backgroundSizeRatio={0.5}
                  color={colors.iondigoDye}
                />
              }
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </>
  );
}

const styles = StyleSheet.create({
  detailsContainer: { flex: 1, marginLeft: 10 },
  image: { borderRadius: 10, height: 60, width: 75 },
  leftContainer: {
    alignItems: "center",
    flexDirection: "row",
    marginRight: 15,
  },
  listItem: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 10,

    flexDirection: "row",
    margin: 2,
    marginVertical: 3,
    padding: 5,
  },
  subSubTitle: {
    color: colors.dark,
    fontSize: 12,
  },
  subTitle: { color: colors.dimGray, fontSize: 12 },
  tab: {
    borderRadius: 7,
    marginRight: 6,
    paddingHorizontal: 5,
  },
  title: {
    color: colors.dark,
    fontSize: 15,
    fontWeight: "500",
  },
});
