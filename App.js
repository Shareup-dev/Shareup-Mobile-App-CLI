import React, { useEffect, useContext } from 'react';
import { StatusBar, SafeAreaView } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';

import OfflineNotice from './app/components/OfflineNotice';
import Toast from 'react-native-toast-message';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ShareupAuthentication from './app/util/ShareupAuthentication';
import { NotificationsProvider } from './app/contexts/NotificationsContext';
import { MessagesProvider } from './app/contexts/MessagesContext';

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
