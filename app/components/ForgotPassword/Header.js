import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Minimal Header stub for ForgotPassword flow
export default function Header({ title = 'Forgot Password' }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  text: {
    fontSize: 16,
    color: '#000',
  },
});
