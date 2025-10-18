import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native';

import OfflineNotice from './app/components/OfflineNotice';
import Toast from 'react-native-toast-message';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ShareupAuthentication from './app/util/ShareupAuthentication';
import { NotificationsProvider } from './app/contexts/NotificationsContext';
import { MessagesProvider } from './app/contexts/MessagesContext';
import React, { useEffect, useContext } from 'react';

export default function App() {
  return (
    <>
      {/* <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} /> */}
      <SafeAreaView></SafeAreaView>
      <OfflineNotice />
      <GestureHandlerRootView style={{flex: 1}}>
        <NotificationsProvider>
          <MessagesProvider>
            <NavigationContainer>
              <ShareupAuthentication />
            </NavigationContainer>
          </MessagesProvider>
        </NotificationsProvider>
      </GestureHandlerRootView>
      <Toast />
    </>
  );
}
