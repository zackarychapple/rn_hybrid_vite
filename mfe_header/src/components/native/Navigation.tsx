import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Navigation() {
  return (
    <View style={styles.navigation}>
      <TouchableOpacity>
        <Text style={styles.link}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={styles.link}>About</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={styles.link}>Services</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navigation: {
    flexDirection: 'row',
    gap: 16,
  },
  link: {
    color: '#0066cc',
    fontSize: 14,
    fontWeight: '500',
  },
});
