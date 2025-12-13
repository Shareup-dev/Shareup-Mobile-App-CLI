import React from 'react';
import {Text, View, StyleSheet, StatusBar} from 'react-native';

import Modal from 'react-native-modal';

import {Header, HeaderButton, HeaderTitle} from './headers';
import colors from '../config/colors';

export default function MultiImagePicker({isVisible, setIsVisible}) {
  // All handlers below are assigned but never used (ImageBrowser component is commented out)

  return (
    <Modal
      isVisible={isVisible}
      setIsVisible={setIsVisible}
      style={styles.modal}
    >
      <View style={styles.container}>
        <Header
          left={<HeaderButton title="Cancel" isActive={true} />}
          middle={
            <HeaderTitle>
              <Text>Photos</Text>
            </HeaderTitle>
          }
          right={<HeaderButton title="Done" isActive={true} />}
          headerContainerStyle={styles.header}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    flex: 1,
  },
  countBadge: {
    backgroundColor: '#0580FF',
    borderRadius: 50,
    bottom: 3,
    justifyContent: 'center',
    paddingHorizontal: 8.6,
    paddingVertical: 5,
    position: 'absolute',
    right: 3,
  },
  countBadgeText: {
    alignSelf: 'center',
    color: '#ffffff',
    fontWeight: 'bold',
    padding: 'auto',
  },
  emptyStay: {
    textAlign: 'center',
  },
  header: {
    backgroundColor: colors.white,
  },
  modal: {
    flex: 1,
    height: '100%',
    margin: 0,
    padding: 0,
    paddingTop: Platform.OS === 'ios' ? StatusBar.currentHeight : 0,
  },
});
