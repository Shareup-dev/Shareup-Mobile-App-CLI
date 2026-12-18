import React from 'react';
import {StatusBar} from 'react-native';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import OfflineNotice from './app/components/OfflineNotice';
import Toast from 'react-native-toast-message';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ShareupAuthentication from './app/util/ShareupAuthentication';
import colors from './app/config/colors';

export default function App() {
  const navigationTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.red,
    },
  };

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
    <SafeAreaProvider>
      <SafeAreaView
        style={{flex: 1, backgroundColor: colors.background}}
        edges={['top', 'bottom']}
      >
        <StatusBar
          translucent={false}
          backgroundColor={colors.surface}
          barStyle="dark-content"
        />
        <OfflineNotice />
        <GestureHandlerRootView style={{flex: 1}}>
          <NavigationContainer linking={linking} theme={navigationTheme}>
            <ShareupAuthentication />
          </NavigationContainer>
        </GestureHandlerRootView>
        <Toast bottomOffset={28} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
