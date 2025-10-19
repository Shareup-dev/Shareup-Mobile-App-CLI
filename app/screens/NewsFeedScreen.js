import React, {useContext, useState, useCallback, useEffect} from 'react';
import {
  StyleSheet,
  FlatList,
  Dimensions,
  ActivityIndicator,
  View,
} from 'react-native';
import authContext from '../authContext';
import Screen from '../components/Screen';
import Card from '../components/lists/Card';
import FeedTop from '../components/FeedTop';
import colors from '../config/colors';
import SwapCard from '../components/lists/SwapCard';

import TrendingComponent from '../components/trending/TrendingComponent';
import postService from '../services/postService';
import { useFocusEffect } from '@react-navigation/native';

export default function NewsFeedScreen({navigation, route}) {
  const {userState} = useContext(authContext);
  const [posts, setPosts] = useState([]);
  const [activityIndicator, setActivityIndicator] = useState(true);
  useFocusEffect(
    useCallback(() => {
    loadNews();
    // loadStories();
    // return setActivityIndicator(false);
    return;
  }, [])
)
  const loadNews = async () => {
    try {
      const res = await postService.getPosts({ page: 1, limit: 20 });
      const postArray = res.data?.data || res.data || [];
      setPosts(postArray.reverse());
    } catch (e) {
      console.error('Error loading posts', e);
    }
  };

  const renderItem = ({item}) => {
    return item.hasOwnProperty('swaped') ? (
      /**
       * The Swap Should from backend as instance of post
       */
      // ToDO: Refactor to use one component for posts and swap.
      <SwapCard
        navigation={navigation}
        route={route}
        item={item}

        userId={item.userdata.id}


      />
    ) : (
      <Card
        user={item.userdata}
        postData={item}
        //postId={item.id}
        //userId={item.user.id}
        //userEmail={item.user.email}
        //firstName={item.user.firstName}
        //lastName={item.user.lastName}
        //profileImage={item.user.profilePicturePath}
        //date={item.lastEdited}
        //postText={item.content}
        //postImages={item.media}
        //reactions={item.reactions}
        //comments={item.comments}
        navigation={navigation}
        reloadPosts={loadNews}
        postType={item.hasOwnProperty('swaped') ? 'swap' : 'regularPost'}
      />
    );
  };

  const hideActivityIndicator = () => {
    setActivityIndicator(false);
  };

  const ActivityIndicatorComponent = () => (
    <View style={styles.listFooter}>
      {activityIndicator && (
        <ActivityIndicator size="large" color={colors.iondigoDye} />
      )}
    </View>
  );
  const ListHeader = () => {
    return (
      <>
        <FeedTop navigation={navigation} />
        <TrendingComponent />
      </>
    );
  };

return (
    <Screen style={styles.container} statusPadding={false}>
      <FlatList
        initialNumToRender={10}
        data={posts}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ActivityIndicatorComponent}
        keyExtractor={post => post.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        onEndReached={hideActivityIndicator}
        // ListEmptyComponent={() => (
        //   <Text style={{ alignSelf: "center" }}>No posts Available</Text>
        // )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  actionTab: {
    marginHorizontal: 5,
    paddingHorizontal: 5,
  },
  actionsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: 'row',
    // width: "42%",
    justifyContent: 'flex-end',
    marginRight: 10,
  },
  actionsText: {
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.white,
    marginHorizontal: 15,
    marginTop: 10,
    overflow: 'hidden',
    padding: 7,
    paddingHorizontal: 6,
  },
  comments: {
    marginRight: 10,
  },
  commentsShares: {
    flexDirection: 'row',
  },
  container: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    justifyContent: 'center',
    padding: 10,
  },
  image: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    height: 250,
    width: '100%',
  },
  likes: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  listFooter: {
    height: 60,
  },
  menuButton: {
    alignSelf: 'flex-end',
    marginTop: -5,
    padding: 3,
    width: 60,
  },
  menuButton: {
    alignSelf: 'flex-end',
    marginTop: -5,
    padding: 3,
    width: 60,
  },
  optionsIcon: {
    alignSelf: 'flex-end',
    top: 8,
  },
  optionsIcon: {
    alignSelf: 'flex-end',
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
  postedBy: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  postedDate: {
    color: colors.grayX11Gray,
    marginHorizontal: 10,
  },
  profilePicture: {
    borderRadius: 15,
    height: 50,
    marginRight: 10,
    width: 50,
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
  swapButton: {
    backgroundColor: colors.primaryGreen,
    borderRadius: 10,
    marginHorizontal: '10%',
  },
  swapContainer: {
    borderColor: colors.lighterGray,
    borderRadius: 5,
    borderWidth: 1,
    marginHorizontal: 15,
    marginVertical: 10,
    paddingVertical: 10,
    width: Dimensions.get('screen').width - 30,
  },
  swapDescription: {
    marginHorizontal: 50,
    marginVertical: 15,
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'row',
  },
  userName: {
    fontWeight: 'bold',
  },
  userNameContainer: {
    width: '40%',
  },
  username: {
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
});
