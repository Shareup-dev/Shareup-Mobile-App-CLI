import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  Pressable,
} from 'react-native';
import AppButton from '../components/buttons/Button';
import {Header, HeaderCloseIcon, HeaderTitle} from '../components/headers';
import Screen from '../components/Screen';
import colors from '../config/colors';
import routes from '../navigation/routes';
import {useSelector} from 'react-redux';
import authContext from '../Contexts/authContext';
import swapService from '../services/swap.service';
import constants from '../config/constants';

const SwapShipping = ({navigation, route}) => {
  const location = useSelector(state => state.locationSlice);
  const postData = route.params || {};
  const {userState} = useContext(authContext);
  const [loading, setLoading] = useState(false);

  const proceedToCheckout = () => {
    // Call backend to accept swap (if endpoint exists), then navigate to Checkout.
    const data = {
      latitude: location.latitude,
      longitude: location.longitude,
      phone_number: 0,
    };
    setLoading(true);
    swapService
      .acceptSwap(postData.id, userState?.userData?.id, data)
      .then(() => {
        navigation.navigate(routes.CHECKOUT, {
          postType: constants.postTypes.SWAP,
          item: postData,
          swapedPostId: postData.id,
        });
      })
      .catch(e => {
        console.error('acceptSwap error', e);
        // still navigate to checkout to keep UX moving
        navigation.navigate(routes.CHECKOUT, {
          postType: constants.postTypes.SWAP,
          item: postData,
          swapedPostId: postData.id,
        });
      })
      .finally(() => setLoading(false));
  };

  return (
    <Screen>
      <Header
        left={<HeaderCloseIcon onPress={() => navigation.goBack()} />}
        middle={<HeaderTitle>Shipping Address</HeaderTitle>}
      />
      <View>
        <Text style={styles.title}>Please provide your address</Text>
        <Text style={styles.subTitle}>
          So that we can deliver the swapped item to your door step
        </Text>
        <View style={styles.imageContainer}>
          <Image source={require('../assets/icons/googleMapsIcon.png')} />
        </View>
        <Pressable
          onPress={() => navigation.navigate(routes.MAP_VIEW, postData)}
        >
          <Text style={styles.subTitle}>select Location on Map</Text>
        </Pressable>
        <View style={styles.phoneNumberContainer}>
          <Text style={styles.counteryCode}>QA +974</Text>
          <TextInput
            keyboardType={'number-pad'}
            maxLength={8}
            placeholder={'Enter your mobile number'}
            returnKeyType={'done'}
          />
        </View>
        <AppButton
          onPress={proceedToCheckout}
          style={styles.payButton}
          title={'Proceed to Pay'}
          width={'70%'}
          disabled={loading}
        />
        <Text style={styles.partners}>See your partners</Text>
      </View>
    </Screen>
  );
};

export default SwapShipping;

const styles = StyleSheet.create({
  title: {
    fontSize: 25,
    textAlign: 'center',
    fontWeight: '500',
    marginTop: 20,
    marginVertical: 20,
  },
  subTitle: {
    fontSize: 15,
    color: colors.dimGray,
    textAlign: 'center',
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  counteryCode: {
    fontSize: 16,
    fontWeight: '400',
    marginRight: 20,
  },
  phoneNumberContainer: {
    borderWidth: 1,
    borderColor: colors.LightGray,
    padding: 5,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    width: '70%',
    marginHorizontal: '15%',
    borderRadius: 8,
    marginVertical: 10,
    height: 50,
  },
  payButton: {
    borderRadius: 12,
    marginVertical: 50,
    marginHorizontal: '15%',
  },
  partners: {
    color: colors.iondigoDye,
    textAlign: 'center',
    fontSize: 18,
  },
});
