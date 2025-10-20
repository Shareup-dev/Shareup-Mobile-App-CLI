import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  StatusBar,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import Icon from '../components/Icon';
import Video from 'react-native-video';
import routes from '../navigation/routes';

const ReelPlayer = ({navigation, route}) => {
  const {index, data} = route.params;

  const videoRef = React.useRef(null);

  const BottomCard = React.memo(() => {
    const [like, setLike] = useState(false);

    return (
      <View style={styles.card}>
        <View style={styles.reelInfo}>
          <View
            style={{
              backgroundColor: '#33333345',
              borderRadius: 35,
            }}>
            <View style={styles.reelsInfo}>
              <Image
                source={require('../assets/default-profile-picture.png')}
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 50,
                  margin: 5,
                }}
              />
              <View>
                <Text style={{color: '#fff', marginTop: 2, fontSize: 14}}>
                  Username
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <Icon
                    color={like ? '#FFCE45' : '#fff'}
                    name={like ? 'star' : 'star-o'}
                    noBackground
                    type="FontAwesome"
                  />
                  <Text style={{color: '#fff'}}>56</Text>
                  <Icon
                    color="#fff"
                    name="comment"
                    noBackground
                    type="Octicons"
                  />
                  <Text style={{color: '#fff'}}>56</Text>
                </View>
              </View>
            </View>
            <Text
              style={{
                color: '#fff',
                marginTop: 2,
                marginHorizontal: 15,
                marginBottom: 10,
                fontSize: 14,
              }}>
              Loram separator service setCurrentTab swapId
              listContentContainerStyle
            </Text>
          </View>
        </View>
        <View style={styles.reelAction}>
          <TouchableOpacity onPress={_ => setLike(prev => !prev)}>
            <Icon
              color={like ? '#FFCE45' : '#fff'}
              name={like ? 'star' : 'star-o'}
              style={{marginVertical: 5}}
              backgroundSizeRatio={0.7}
              noBackground
              type="FontAwesome"
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={_ => navigation.navigate(routes.ADD_COMMENT_REEL)}>
            <Icon
              color="#fff"
              style={{marginVertical: 5}}
              name="comment"
              noBackground
              backgroundSizeRatio={0.7}
              type="Octicons"
            />
          </TouchableOpacity>
          {/* <Icon
            color="#fff"
            style={{marginVertical: 5}}
            image={require('../assets/icons/share-icon.png')}
            noBackground
            backgroundSizeRatio={0.7}
            type="Octicons"
          /> */}
        </View>
      </View>
    );
  });

  const {width, height} = Dimensions.get('window');

  const RenderReels = React.memo(({video}) => {
    const [paused, setPaused] = useState(false);
    const [mute, setMute] = useState(false);

    return (
      <KeyboardAvoidingView>
        <TouchableOpacity
          style={{
            justifyContent: 'space-between',
            width: width,
            height: height - StatusBar.currentHeight,
            backgroundColor: '#000',
          }}
          activeOpacity={1}
          onPress={_ => setPaused(prev => !prev)}>
          <View style={styles.Header}>
            <Text style={styles.HeaderText}>Share Reels</Text>
            <View style={styles.iconContainer}>
              <TouchableOpacity
                style={{marginHorizontal: 10}}
                onPress={_ => setMute(prev => !prev)}>
                <Icon
                  noBackground
                  type="MaterialCommunityIcons"
                  size={35}
                  backgroundSizeRatio={0.8}
                  color="#fff"
                  name={mute ? 'volume-off' : 'volume-high'}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={_ => navigation.goBack()}>
                <Icon
                  noBackground
                  type="MaterialCommunityIcons"
                  size={35}
                  backgroundSizeRatio={1}
                  name={'close'}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>
          </View>
          {paused && (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  backgroundColor: '#33333320',
                  padding: 15,
                  borderRadius: 40,
                }}>
                <Icon
                  name={'pause'}
                  noBackground
                  type="Fontisto"
                  size={35}
                  backgroundSizeRatio={0.6}
                  color="#fff"
                />
              </View>
            </View>
          )}
          <View style={styles.video}>
            <Video
              style={{
                width: width,
                height: height - StatusBar.currentHeight,
              }}
              source={{uri: video}}
              repeat
              muted={mute}
              paused={paused}
              resizeMode="cover"
            />
          </View>
          <BottomCard />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    );
  });

  return (
    <>
      <FlatList
        vertical
        style={{flex: 1}}
        initialScrollIndex={index}
        pagingEnabled
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({item: {video}}) => {
          return <RenderReels video={video} />;
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  Header: {
    backgroundColor: '#33333325',
    borderBottomColor: '#cacaca',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  HeaderText: {
    color: '#fff',
    fontSize: 25,
    fontWeight: '600',
  },
  caption: {
    backgroundColor: '#fff',
    borderRadius: 30,
    fontSize: 18,
    maxHeight: 100,
    paddingHorizontal: 15,
    width: '85%',
  },
  card: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  forwardArrow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    paddingLeft: 10,
    paddingRight: 15,
    width: '100%',
  },
  iconContainer: {
    flexDirection: 'row',
  },
  reelAction: {
    alignItems: 'center',
    borderRadius: 35,
    justifyContent: 'space-evenly',
    paddingHorizontal: 5,
    paddingVertical: 10,
    width: '20%',
    // backgroundColor: '#33333335',
  },
  reelInfo: {
    paddingHorizontal: 15,
    width: '80%',
  },
  reelsInfo: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  video: {
    flex: 1,
    position: 'absolute',
    zIndex: -10,
  },
});

export default ReelPlayer;
