import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { HeaderProps } from './types';
import { useHeader } from './useHeader';
import Logo from './components/native/Logo';
import Navigation from './components/native/Navigation';
import UserMenu from './components/native/UserMenu';

export default function Header(props: HeaderProps) {
  const {
    title,
    user,
    onLogin,
    onLogout,
    menuOpen,
    toggleMenu
  } = useHeader(props);

  return (
    <View style={styles.header}>
      <Logo />
      <Text style={styles.title}>{title}</Text>
      <Navigation />
      <UserMenu
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
        isOpen={menuOpen}
        onToggle={toggleMenu}
      />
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
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 16,
    flex: 1,
    color: '#333333',
  },
});
