import React, {useContext, useState, useCallback} from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  FlatList,
} from 'react-native';
import colors from '../../config/colors';
// import Separator from "../Separator";
// import UserProfilePicture from "../UserProfilePicture";
// import Icon from "../Icon";
// import LinkButton from "../buttons/LinkButton";
// import CommentText from "./CommentText";
import authContext from '../../Contexts/authContext';
// import { Button } from "react-native-paper";
// import PostOptionDrawer from "../drawers/PostOptionsDrawer";
import postService from '../../services/post.service';
// import { useFocusEffect } from "@react-navigation/native";
// import OptionsDrawer from "../drawers/OptionsDrawer";
import CommentItem from '../comments/CommentItem';
import {useFocusEffect} from '@react-navigation/native';

export default function ReplyList({
  comment,
  postType,
  refresh,
  // refreshComments - passed but not used (delete functionality disabled)
}) {
  const [replyList, setReplyList] = useState([]);
  // const [isOptionsVisible, setIsOptionsVisible] = useState(false); // Unused - no drawer displayed
  // const [refreshing, setRefreshing] = useState(false); // FlatList uses refresh prop from parent

  const {userState} = useContext(authContext);
  const [isEdit, setIsEdit] = useState(false);

  const loadReply = useCallback(() => {
    postService
      .getAllReply(userState.userData.id, comment.id)
      .then(res => {
        const replyArray = res.data;
        setReplyList(replyArray);
      })
      .catch(e => console.error(e));
  }, [userState.userData.id, comment.id]);

  useFocusEffect(
    useCallback(() => {
      loadReply();
    }, [loadReply]),
  );

  // Options drawer functionality disabled - no UI element to trigger it
  // const options = [
  //   {
  //     title: 'Edit',
  //     icon: {
  //       name: 'edit',
  //       type: 'Entypo',
  //       size: 15,
  //     },
  //     onPress: () => {
  //       setIsOptionsVisible(false);
  //       setIsEdit(true);
  //     },
  //   },
  //   {
  //     title: <Text>Delete</Text>,
  //     icon: {
  //       name: 'delete',
  //       color: 'crimson',
  //       size: 20,
  //     },
  //     onPress: () =>
  //       Alert.alert('Delete', 'Are you sure you want to delete this comment?', [
  //         {text: 'Yes', onPress: () => handleDeleteComment()},
  //         {text: 'No'},
  //       ]),
  //   ],
  // ];
  
  // handleDeleteComment functionality disabled - no UI trigger
  // const handleDeleteComment = () => {
  //   postService
  //     .deleteReply(comment.id)
  //     .then(() => {
  //       refreshComments();
  //       Keyboard.dismiss();
  //     })
  //     .catch(e => console.error(e));
  // };

  // handleLongPress is defined but never used - commenting out
  // const handleLongPress = commendId => {
  //   setIsOptionsVisible(true);
  // };

  // Note: handleReply, hideReply, onReply, setshowReply are not passed as props
  // These functions are commented out as they reference undefined variables
  // const handleReply = commentId => {
  //   onReply(commentId, true);
  //   setshowReply(true);
  //   loadReply(commentId);
  // };
  // const hideReply = () => {
  //   setshowReply(false);
  //   onReply(comment.id, false);
  // };
  
  const handleEditComment = status => {
    setIsEdit(status);
  };
  
  // refreshList disabled - using parent's refresh prop instead
  // const refreshList = async () => {
  //   loadReply();
  // };
  
  const handleReactions = async cid => {
    const params = {reaction: 'null'};
    postService
      .likeUnlikeReply(userState?.userData?.id, cid, params)
      .then(() => {
        loadReply();
        //setIsUserLiked(!isUserLiked)
      }) //need to get likePostIds
      .catch(e => console.error(e));

  };

  return (
    <View>
      <FlatList
        data={replyList}
        keyExtractor={comment => comment.id.toString()}
        refreshing={refresh}
        // onRefresh disabled - using parent's refresh mechanism
        renderItem={({item}) => (
          <CommentItem
            comment={item}
            reactionsLength={
              item?.reactions?.length ? item?.reactions?.length : 0
            }
            isUserLiked={item.replyLiked}
            onInteraction={handleReactions}
            //handleDelete={handleDeleteComment}
            //onReply={handleReplyComment}
            handleEdit={handleEditComment}
            isEdit={isEdit}
            isReply={true}
            //reply = {replyList}
            postType={postType}
            //fromReply={fromReply}
            //isOptionVisible = {isOptionsVisible}
            // setIsOptionVisible = {setIsOptionsVisible}
          />
        )}
      />
    </View>
  );
}

// Styles defined but not currently used - reserved for future styling
/* eslint-disable no-unused-vars */
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: '10%',
    paddingTop: 25,
    paddingBottom: 6,
    marginStart: '20%',
    alignItems: 'flex-start',
  },
  commentContainer: {
    flexDirection: 'row',
    width: '90%',
    paddingHorizontal: '10%',
    paddingTop: 25,
    paddingBottom: 6,
    justifyContent: 'center',
  },
  replyContainer: {
    flexDirection: 'row',
    width: '90%',
    paddingTop: 20,
    paddingBottom: 6,
    justifyContent: 'space-between',
  },

  medialContainer: {
    marginLeft: 10,
    paddingTop: 5,
    justifyContent: 'space-between',
  },
  userName: {
    fontWeight: 'bold',
  },
  commentDetailsContainer: {
    width: '65%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  comment: {
    color: colors.mediumGray,
    width: Dimensions.get('window').width / 1.7,
    fontSize: 13,
  },
  commentBody: {
    marginVertical: 6,
  },
  time: {
    fontSize: 9,
  },
  stars: {
    fontSize: 10,
    color: colors.iondigoDye,
  },
  reply: {
    fontSize: 10,
    color: colors.iondigoDye,
    fontWeight: 'bold',
  },
  reactionContainer: {
    paddingTop: 5,
  },
  separator: {
    marginHorizontal: 15,
    width: '90%',
  },
  commentTextContainer: {
    marginVertical: 5,
  },
  readMore: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.iondigoDye,
  },
  deleteBox: {
    backgroundColor: colors.dimGray,
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: '100%',
  },
  replayContainer: {
    marginTop: 15,
    marginStart: '20%',
    width: '80%',
    alignItems: 'flex-start',
  },
});
