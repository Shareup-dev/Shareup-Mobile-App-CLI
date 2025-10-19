import React from 'react';
import {View, StyleSheet, ActivityIndicator, Text} from 'react-native';
import colors from '../config/colors';

export default React.memo(function Loading(props) {
  const {text, color = colors.LightGray, ...rest} = props;
  return (
    <View style={styles.container}>
      <ActivityIndicator color={color} {...rest} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
});
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#fdfdfd20',
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    color: '#585858',
    fontWeight: '700',
    marginTop: 10,
  },
});
