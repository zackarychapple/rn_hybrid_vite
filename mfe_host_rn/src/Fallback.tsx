import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';

export default function Fallback() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#0066cc" />
      <Text style={styles.text}>Initializing Module Federation...</Text>
      <Text style={styles.subtext}>Loading remote modules...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  text: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  subtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#666666',
  },
});
