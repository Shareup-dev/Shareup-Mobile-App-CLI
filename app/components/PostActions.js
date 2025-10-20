import React,{useState} from "react";
import {
  View,
  TouchableWithoutFeedback,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import moment from "moment";
import colors from "../config/colors";
import Text from "../components/Text";
import Tab from "../components/buttons/Tab";
import Icon from "../components/Icon";
import routes from "../navigation/routes";
import fileStorage from "../config/fileStorage";

const PostActions = ({
  postId,
  postData,
  userId,
  //userEmail,
  //firstName,
  //postText,
  //profileImage,
  comments,
  navigation,
  isUserLiked,
  numberOfReactions,
  numberOfComments,
  setIsOptionsVisible,
  postType,
  swapId,
  onInteraction,
}) => {
  const fromReply = false
  const actionsTabSizeRatio = 0.5;
  const [date, setDate] = useState(
    // moment(postData.published, "DD MMMM YYYY hh:mm:ss").fromNow()
    null
  );

  
  return (
    <View style={styles.content}>
      <View style={styles.userInfo}>
        <Image
          source={{ uri: fileStorage.baseUrl + postData.user.profilePicturePath }}
          style={styles.profilePicture}
        />

        <View style={styles.userNameContainer}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(routes.USER_PROFILE, postData.userdata.email )
            }
          >

            <Text style={styles.userName}>{postData.userdata.firstName}</Text>

          

          </TouchableOpacity>

          <Text style={styles.postDate}>{date}</Text>
        </View>

        <View style={styles.actionsContainer}>
          <Tab
            title={numberOfReactions}
            iconName="star"
            iconType="FontAwesome5"
            sizeRatio={actionsTabSizeRatio}
            style={styles.actionTab}
            color={colors.mediumGray}
            fontColor={colors.white}
          />

          <Tab
            title={numberOfComments}
            iconName="comment"
            iconType="Octicons"
            sizeRatio={actionsTabSizeRatio}
            style={styles.actionTab}
            color={colors.mediumGray}
            fontColor={colors.white}
          />

          <Tab
            title={"0"}
            iconImage={require("../assets/icons/share-icon.png")}
            sizeRatio={actionsTabSizeRatio}
            style={styles.actionTab}
            color={colors.mediumGray}
            fontColor={colors.white}
            iconSize={10}
          />
        </View>
      </View>

      <View style={styles.actionsBar}>
        <View style={styles.likes}>
          {isUserLiked ? (
            <TouchableWithoutFeedback onPress={onInteraction}>
              <Icon
                name="star"
                type="FontAwesome"
                size={17}
                color="#FFC107"
                backgroundSizeRatio={1}
                style={styles.star}
              />
            </TouchableWithoutFeedback>
          ) : (
            <TouchableWithoutFeedback onPress={onInteraction}>
              <Icon
                name="star-o"
                type="FontAwesome"
                size={17}
                color="#FFC107"
                backgroundSizeRatio={1}
                style={styles.star}
              />
            </TouchableWithoutFeedback>
          )}

          <Text style={styles.actionsText}>{numberOfReactions}</Text>
        </View>

        <View style={styles.commentsShares}>
          <TouchableWithoutFeedback
            onPress={() =>
              navigation.navigate(routes.COMMENTS, {
                postId,
                userId,
                //comments,
                postType,
                swapId,
                fromReply,
              })
            }
          >
            <Text style={[styles.actionsText, styles.comments]}>
              {numberOfComments} Comments
            </Text>
          </TouchableWithoutFeedback>

          <Text style={styles.actionsText}>0 Shares</Text>
        </View>
      </View>

      {/* {postData.content !== "" && <Text style={styles.postText}>{postData.content}</Text>} */}

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => {
          setIsOptionsVisible(true);
        }}
      >
        <Icon
          name="options"
          type="SimpleLineIcons"
          style={styles.optionsIcon}
          size={20}
          backgroundSizeRatio={1}
        />
      </TouchableOpacity>
    </View>
  );
};

const borderRadius = 10;
const styles = StyleSheet.create({
  actionTab: {
    marginHorizontal: 5,
    paddingHorizontal: 5,
  },
  actionsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: "42%",
  },
  actionsText: {
    fontSize: 12,
    fontWeight: "600",
  },
  comments: {
    marginRight: 10,
  },
  commentsShares: {
    flexDirection: "row",
  },
  content: {
    justifyContent: "center",
    padding: 10,
  },
  likes: {
    alignItems: "center",
    flexDirection: "row",
  },
  menuButton: {
    alignSelf: "flex-end",
    marginTop: -5,
    padding: 3,
    width: 60,
  },
  optionsIcon: {
    alignSelf: "flex-end",
    top: 8,
  },
  postDate: {
    color: colors.dimGray,
    fontSize: 12,
  },
  postText: {
    fontSize: 11,
    marginTop: 10,
  },
  profilePicture: {
    borderRadius: 15,
    height: 50,
    marginRight: 10,
    width: 50,
  },
  separator: {
    marginVertical: 10,
  },
  star: {
    marginRight: 5,
  },
  userInfo: {
    display: "flex",
    flexDirection: "row",
  },
  userName: {
    fontWeight: "bold",
  },
  userNameContainer: {
    width: "40%",
  },
});

export default PostActions;
