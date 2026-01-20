import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface HeaderProps {
  title?: string;
  user?: { name: string; email: string } | null;
  onLogin?: () => void;
  onLogout?: () => void;
}

export default function LocalHeader({
  title = 'My App',
  user,
  onLogin,
  onLogout
}: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>MF</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {!user ? (
        <TouchableOpacity style={styles.loginBtn} onPress={onLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.userBtn} onPress={onLogout}>
          <Text style={styles.userText}>{user.name}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0066cc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 16,
    flex: 1,
    color: '#333333',
  },
  loginBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#0066cc',
    borderRadius: 4,
  },
  loginText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  userBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  userText: {
    color: '#333333',
    fontWeight: '500',
  },
});
