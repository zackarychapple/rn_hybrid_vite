import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface UserMenuProps {
  user?: { name: string; email: string } | null;
  onLogin?: () => void;
  onLogout?: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function UserMenu({ user, onLogin, onLogout, isOpen, onToggle }: UserMenuProps) {
  if (!user) {
    return (
      <TouchableOpacity style={styles.loginBtn} onPress={onLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.userMenu}>
      <TouchableOpacity style={styles.toggle} onPress={onToggle}>
        <Text style={styles.toggleText}>{user.name}</Text>
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.dropdown}>
          <View style={styles.info}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  userMenu: {
    position: 'relative',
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
  toggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  toggleText: {
    color: '#333333',
    fontWeight: '500',
  },
  dropdown: {
    position: 'absolute',
    top: 40,
    right: 0,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    padding: 12,
    minWidth: 200,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  info: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#666666',
  },
  logoutBtn: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: '#cc0000',
    fontWeight: '600',
  },
});
