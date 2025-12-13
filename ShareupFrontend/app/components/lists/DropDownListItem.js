import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  TouchableWithoutFeedback,
  FlatList,
} from "react-native";

import colors from "../../config/colors";
import AppText from "../Text";
import Icon from "../Icon";
import defaultStyle from "../../config/GlobalStyles";
import IconButton from "../buttons/IconButton";
import ListItemEnhanced from "./ListItemEnhanced";

export default function DropDownListItem({
  title,
  subTitle,
  subSubTitle,
  image,
  dropListItems,
  IconComponent,
  onPress,
  style,
}) {
  const [isDropDown, setIsDropDown] = useState(false);

  return (
    <>
      <TouchableWithoutFeedback onPress={()=>{}}>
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
            {isDropDown ? (
              <IconButton
                onPress={() => setIsDropDown(!isDropDown)}
                IconComponent={
                  <Icon
                    name="caretdown"
                    type="AntDesign"
                    backgroundSizeRatio={0.3}
                  />
                }
              />
            ) : (
              <IconButton
                onPress={() => setIsDropDown(!isDropDown)}
                IconComponent={
                  <Icon
                    name="caretright"
                    type="AntDesign"
                    backgroundSizeRatio={0.3}
                  />
                }
              />
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>

      {isDropDown && (
        <FlatList
          style={styles.dropDownList}
          data={dropListItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ListItemEnhanced
              item={item}
              title={item.title}
              subTitle={item.state}
              subSubTitle={item.price}
              image={item.image}
              onPress={onPress}
            />
          )}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  detailsContainer: { flex: 1, marginLeft: 10 },
  dropDownList: {
    marginBottom: 25,
  },
  image: { height: 60, width: 60 },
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
    fontSize: 18,
    fontWeight: "500",
  },
});
