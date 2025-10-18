import React, {useEffect, useReducer, useMemo} from 'react';
import {View, StyleSheet, Dimensions, ActivityIndicator} from 'react-native';
import colors from '../config/colors';
import tokenStorage from '../auth/tokenStorage';
import {removeAxiosToken, setTokenForAxios} from '../services/authHeader';
import {onUnauthorized} from '../auth/unauthorized';
import websocketClient from '../services/websocketClient';
import store from '../redux/store';
import {Provider} from 'react-redux';
import AuthContext from '../authContext';
import { NotificationsProvider } from '../contexts/NotificationsContext';
import {AuthNavigator} from '../navigation';
import userService from '../services/user.service';
import { authService } from '../services';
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
        const token = await tokenStorage.getToken();
        if (token) {
          // In earlier flow username was kept in auth_session; attempt to retrieve user via verify endpoint
          setTokenForAxios(token);
          // verify token with backend and get user
          try {
            const verifyRes = await authService.verify();
            const user = verifyRes.data?.user || verifyRes.user;
            if (user) {
              await gettingUserInfo(user.email || user.username, token);
            } else {
              dispatch({type: actions.CLEAR_STATE});
            }
          } catch (err) {
            dispatch({type: actions.CLEAR_STATE});
          }
        } else {
          dispatch({type: actions.CLEAR_STATE});
        }
      },
      // Login
      login: async (username, userToken) => {
        await tokenStorage.saveToken(userToken);
        setTokenForAxios(userToken);
        // getting user information
        await gettingUserInfo(username, userToken);
      },
      // logout
      logout: async () => {
    await tokenStorage.clearToken();
    removeAxiosToken();
    dispatch({type: actions.CLEAR_STATE});
      },
      // signup
      signup: async (username, userToken) => {
        await tokenStorage.saveToken(userToken);
        setTokenForAxios(userToken);
        // getting user information
        await gettingUserInfo(username, userToken);
      },
    }),
    [],
  );

  // initial check if token exist
  useEffect(() => {
    authActions.retrieveToken();
  }, []);

  // subscribe to global unauthorized (401) events and logout when triggered
  useEffect(() => {
    const unsub = onUnauthorized(() => {
      // perform logout using authActions to ensure proper state clearing
      authActions.logout();
    });
    return () => unsub();
  }, []);

  // connect websocket when a userToken is available, disconnect on logout
  useEffect(() => {
    let unsubNotif;
    let unsubMessage;
    (async () => {
      const token = await tokenStorage.getToken();
      if (token) {
        websocketClient.connect(token);
        unsubNotif = websocketClient.on('notification', (data) => {
          try {
            // notify central notifications context (if mounted)
            if (typeof window !== 'undefined' && window.__shareup_notify__) {
              window.__shareup_notify__(data);
            }
          } catch (e) {}
        });
        unsubMessage = websocketClient.on('new_message', (data) => {
          try {
            if (typeof window !== 'undefined' && window.__shareup_new_message__) {
              window.__shareup_new_message__(data);
            }
          } catch (e) {}
        });
      }
    })();

    return () => {
      try {
        if (unsubNotif) unsubNotif();
        if (unsubMessage) unsubMessage();
      } catch (e) {}
      websocketClient.disconnect();
    };
  }, [userState.userToken]);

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
