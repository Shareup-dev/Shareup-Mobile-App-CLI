import React, {
  useContext,
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from 'react';
import {
  StyleSheet,
  FlatList,
  Dimensions,
  ActivityIndicator,
  View,
  Text,
} from 'react-native';
import authContext from '../Contexts/authContext';
import Screen from '../components/Screen';
import Card from '../components/lists/Card';
import FeedTop from '../components/FeedTop';
import colors from '../config/colors';
import SwapCard from '../components/lists/SwapCard';

import postService from '../services/post.service';
import constants from '../config/constants';
import {useDispatch, useSelector} from 'react-redux';
import {feedPostsAction} from '../redux/feedPostsSlice';
import SharedPostCard from '../components/lists/SharedPostCard';
import EmptyPostCard from '../components/EmptyCards/EmptyPostCard';
import {usePagination} from '../hooks';

export default function NewsFeedScreen({navigation, route}) {
  const dispatch = useDispatch();
  const ref = useRef();
  const pageSize = 10;

  const posts = useSelector(state => state.feedPosts);
  const refresh = useSelector(state => state.postRefresh);
  const {
    userState: {username},
  } = useContext(authContext);

  const [refreshing, setRefreshing] = useState(false);

  const {data, endReached, loading, onBeforeReachEnd, pageNo} = usePagination(
    pageSize,
    0,
    (no, size) => postService.newsFeedWithPagination(username, no, size),
  );

  useEffect(() => {
    if (pageNo === 0) {
      dispatch(feedPostsAction.firstFeed(data));
    } else {
      dispatch(feedPostsAction.setFeedPosts(data));
    }
  }, [data, dispatch, pageNo]);

  const renderItem = useCallback(({item}) => {
    switch (item.allPostsType) {
      case constants.postTypes.SWAP:
        return (
          <SwapCard
            navigation={navigation}
            route={route}
            item={item}
            userId={item.userdata.id}
            // onPress={() => {
            //   navigation.navigate(routes.POST_DETAILS_SCREEN, {postData: item});
            // }}
          />
        );
      case 'share':
        return (
          <SharedPostCard
            user={item.userdata}
            postData={item}
            navigation={navigation}
            // reloadPosts={loadNews}
            postType={item.allPostsType}
          />
        );
      case constants.postTypes.HANG_SHARE:
        return (
          <SwapCard
            navigation={navigation}
            route={route}
            item={item}
            userId={item.userdata.id}
            // onPress={() => {
            //   navigation.navigate(routes.POST_DETAILS_SCREEN, {postData: item});
            // }}
          />
        );

      default:
        return (
          <Card
            user={item.userdata}
            postData={item}
            navigation={navigation}
            // reloadPosts={loadNews}
            postType={item.allPostsType}
            // onPress={() => {
            //   navigation.navigate(routes.POST_DETAILS_SCREEN, {postData: item});
            // }}
          />
        );
    }
  }, [navigation, route]);

  // const hideActivityIndicator = () => {
  //   setRefreshing(false);
  //   setActivityIndicator(false);
  // };

  const ActivityIndicatorComponent = ({style}) => (
    <View style={[styles.listFooter, style]}>
      <ActivityIndicator size="large" color={colors.iondigoDye} />
    </View>
  );
  const ListHeader = React.useMemo(() => {
    return <FeedTop navigation={navigation} refreshing={refreshing} />;
  });

  return (
    <Screen style={styles.container} statusPadding={false}>
      <FlatList
        initialNumToRender={pageSize}
        ref={ref}
        data={posts}
        ListHeaderComponent={ListHeader}
        keyExtractor={(post, i) => post.id?.toString() || i.toString()}
        showsVerticalScrollIndicator={false}
        extraData={posts}
        // Performance optimizations
        removeClippedSubviews={true}
        maxToRenderPerBatch={5}
        updateCellsBatchingPeriod={50}
        windowSize={10}
        getItemLayout={undefined} // Dynamic height
        // onRefresh={handleRefresh}
        // refreshing={refreshing}
        renderItem={renderItem}
        onEndReached={onBeforeReachEnd}
        onEndReachedThreshold={0.2}
        ListFooterComponent={() =>
          loading ? (
            <View style={{marginVertical: 20}}>
              <ActivityIndicator size={18} />
            </View>
          ) : (
            endReached && (
              <Text style={{alignSelf: 'center', marginVertical: 50}}>
                No posts Available
              </Text>
            )
          )
        }
        ListEmptyComponent={() => (
          <>
            {loading ? (
              <EmptyPostCard />
            ) : // <Text style={{alignSelf: 'center', marginVertical: 50}}>
            //   No posts Available
            // </Text>
            null}
          </>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
  },
  profilePicture: {
    borderRadius: 15,
    marginRight: 10,
    width: 50,
    height: 50,
  },
  username: {
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  postedBy: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  postedDate: {
    marginHorizontal: 10,
    color: colors.grayX11Gray,
  },
  swapDescription: {
    marginHorizontal: 50,
    marginVertical: 15,
  },
  swapButton: {
    backgroundColor: colors.primaryGreen,
    marginHorizontal: '10%',
    borderRadius: 10,
  },
  swapContainer: {
    borderWidth: 1,
    borderColor: colors.lighterGray,
    marginVertical: 10,
    paddingVertical: 10,
    width: Dimensions.get('screen').width - 30,
    marginHorizontal: 15,
    borderRadius: 5,
  },
  menuButton: {
    padding: 3,
    alignSelf: 'flex-end',
    width: 60,
    marginTop: -5,
  },
  optionsIcon: {
    alignSelf: 'flex-end',
    top: 8,
  },
  card: {
    backgroundColor: colors.white,
    marginHorizontal: 15,
    marginTop: 10,
    overflow: 'hidden',
    padding: 7,
    paddingHorizontal: 6,
  },
  image: {
    width: '100%',
    height: 250,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  profilePictureLarge: {
    borderRadius: 15,
    marginRight: 10,
    width: 50,
    height: 50,
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'row',
  },
  content: {
    justifyContent: 'center',
    padding: 10,
  },
  postDate: {
    fontSize: 12,
    color: colors.dimGray,
  },
  separator: {
    marginVertical: 10,
  },
  postText: {
    fontSize: 11,
    marginTop: 10,
  },
  userName: {
    fontWeight: 'bold',
  },
  userNameContainer: {
    width: '40%',
  },
  actionsContainer: {
    flexDirection: 'row',
    // width: "42%",
    justifyContent: 'flex-end',
    marginRight: 10,
  },
  actionTab: {
    paddingHorizontal: 5,
    marginHorizontal: 5,
  },
  actionsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  commentsShares: {
    flexDirection: 'row',
  },
  likes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionsText: {
    fontSize: 12,
    fontWeight: '600',
  },
  star: {
    marginRight: 5,
  },
  comments: {
    marginRight: 10,
  },
  optionsIconAlt: {
    alignSelf: 'flex-end',
    top: 8,
  },
  menuButtonAlt: {
    padding: 3,
    alignSelf: 'flex-end',
    width: 60,
    marginTop: -5,
  },
  listFooter: {
    height: 60,
  },
});
