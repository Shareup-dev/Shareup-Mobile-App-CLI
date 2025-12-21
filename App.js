import React from 'react';
import {SafeAreaView, LogBox} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import OfflineNotice from './app/components/OfflineNotice';
import Toast from 'react-native-toast-message';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ShareupAuthentication from './app/util/ShareupAuthentication';

// Disable yellow box warnings in development
LogBox.ignoreAllLogs();

export default function App() {
  // deep linking for sharing post
  const config = {
    screens: {
      PostByID: {
        path: 'post/:id/:postType',
        parse: {
          id: id => `${id}`,
          postType: postType => `${postType}`,
        },
      },
    },
  };
  const linking = {
    prefixes: ['shareup://', 'https://www.shareuptime.com'],
    config,
  };

  return (
    <>
      <SafeAreaView style={{flex: 1}}>
        <OfflineNotice />
        <GestureHandlerRootView style={{flex: 1}}>
          <NavigationContainer linking={linking}>
            <ShareupAuthentication />
            {/* <ListOfReactions /> */}
          </NavigationContainer>
        </GestureHandlerRootView>
        <Toast />
      </SafeAreaView>
    </>
  );
}
