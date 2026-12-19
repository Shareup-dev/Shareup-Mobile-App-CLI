/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, {useEffect, useReducer, useMemo} from 'react';
import {View, StyleSheet, Dimensions, ActivityIndicator} from 'react-native';
import colors from '../config/colors';
import EncryptedStorage from 'react-native-encrypted-storage';
import {setAxiosToken} from '../services/authHeader';
import store from '../redux/store';
import {Provider, useDispatch} from 'react-redux';
import AuthContext from '../contexts/authContext';
import {AuthNavigator} from '../navigation';
import userService from '../services/user.service';
import HomeNavigator from '../navigation/HomeNavigator';

export default function ShareupAuthentication() {
  const initState = {
    username: null,
    userData: {},
    isLoading: true,
    userToken: null,
  };
  const actions = {
    SET_STATE: 'SET_STATE',
    UPDATE_USER: 'UPDATE_USER',
    CLEAR_STATE: 'CLEAR_STATE',
  };

  // ------------------ handle user auth data with Reducer ------------------
  const authReducer = (prevState, action) => {
    switch (action.type) {
      case actions.SET_STATE:
        return {
          ...prevState,
          username: action.username,
          userToken: action.userToken,
          userData: action.userData,
          isLoading: false,
        };
      case actions.UPDATE_USER:
        return {
          ...prevState,
          userData: action.userData,
          isLoading: false,
        };

      case actions.CLEAR_STATE:
        return {
          ...initState,
          isLoading: false,
        };

      default:
        return {
          ...initState,
          isLoading: false,
        };
    }
  };
  const [userState, dispatch] = useReducer(authReducer, initState);

  const gettingUserInfo = (username, userToken) => {
    // getting user information
    userService
      .getUserByEmail(username)
      .then(res =>
        dispatch({
          type: actions.SET_STATE,
          username,
          userToken,
          userData: res.data,
        }),
      )
      .catch(e => {
        dispatch({
          type: actions.CLEAR_STATE,
        });
      });
  };

  // ------------------ Based on the action change the auth STATE  ------------------
  const authActions = useMemo(
    () => ({
      //   retrieving Token from the secure
      retrieveToken: async () => {
        try {
          const storageResult = await Promise.race([
            EncryptedStorage.getItem('auth_session'),
            new Promise(resolve =>
              setTimeout(() => resolve('__SHAREUP_STORAGE_TIMEOUT__'), 3000),
            ),
          ]);

          if (
            !storageResult ||
            storageResult === '__SHAREUP_STORAGE_TIMEOUT__'
          ) {
            dispatch({type: actions.CLEAR_STATE});
            return;
          }

          const {username, userToken} = JSON.parse(storageResult);
          setAxiosToken(userToken);
          await gettingUserInfo(username, userToken);
        } catch (error) {
          console.warn('Unable to restore authentication session', error);
          dispatch({type: actions.CLEAR_STATE});
        }
      },
      // Login
      login: async (username, userToken) => {
        await EncryptedStorage.setItem(
          'auth_session',
          JSON.stringify({
            userToken,
            username,
          }),
        );
        setAxiosToken(userToken);
        // getting user information
        await gettingUserInfo(username, userToken);
      },
      // logout
      logout: async () => {
        await EncryptedStorage.removeItem('auth_session');
        setAxiosToken(null);

        dispatch({type: actions.CLEAR_STATE});
      },
      // signup
      signup: async (username, userToken) => {
        await EncryptedStorage.setItem(
          'auth_session',
          JSON.stringify({
            userToken,
            username,
          }),
        );
        setAxiosToken(userToken);
        // getting user information
        await gettingUserInfo(username, userToken);
      },
      // updating user information
      updateUserInfo: async userData => {
        await dispatch({
          type: actions.UPDATE_USER,
          userData,
        });
      },
    }),
    [],
  );

  // notification channels

  const createChannels = () => {};

  // initial check if token exist
  useEffect(() => {
    authActions.retrieveToken();
    createChannels();
  }, []);

  if (userState.isLoading) {
    return (
      <View style={styles.loadingOverlay}>
        <ActivityIndicator
          style={styles.gobalLoadingIndicator}
          size="large"
          color="#044566"
        />
      </View>
    );
  } else {
    return (
      <AuthContext.Provider value={{authActions, userState}}>
        <Provider store={store}>
          {userState.userToken ? <HomeNavigator /> : <AuthNavigator />}
        </Provider>
      </AuthContext.Provider>
    );
  }
}

const styles = StyleSheet.create({
  loadingOverlay: {
    flex: 1,
    position: 'absolute',
    zIndex: 1,
    elevation: 1,
    opacity: 1,
    height: Dimensions.get('screen').height,
    width: Dimensions.get('screen').width,
    alignContent: 'center',
    justifyContent: 'center',
  },
  listItem: {
    borderRadius: 10,
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 6,
  },
});
