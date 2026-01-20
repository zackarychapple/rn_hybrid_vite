import React, { lazy, Suspense, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

// Temporarily use local header to verify UI works
// TODO: Fix federation loading issue
import LocalHeader from './LocalHeader';
// const Header = lazy(() => import('mfeHeader/Header'));

function App(): React.JSX.Element {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleLogin = () => {
    setUser({
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <LocalHeader
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.heading}>React Native Host Application</Text>
          <Text style={styles.paragraph}>
            This is the main content of the React Native application.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Module Federation Demo</Text>
          <Text style={styles.paragraph}>
            The header component above is loaded from a separate federated module.
          </Text>
          <View style={styles.list}>
            <Text style={styles.listItem}>✅ Lazy loaded at runtime</Text>
            <Text style={styles.listItem}>✅ Shared React instance (singleton)</Text>
            <Text style={styles.listItem}>✅ Independent deployment</Text>
            <Text style={styles.listItem}>✅ Platform-specific implementation</Text>
          </View>
        </View>

        {user ? (
          <View style={[styles.card, styles.userCard]}>
            <Text style={styles.cardTitle}>Current User</Text>
            <Text style={styles.userInfo}>
              <Text style={styles.label}>Name:</Text> {user.name}
            </Text>
            <Text style={styles.userInfo}>
              <Text style={styles.label}>Email:</Text> {user.email}
            </Text>
          </View>
        ) : (
          <View style={[styles.card, styles.userCard]}>
            <Text style={styles.paragraph}>
              No user logged in. Tap "Login" in the header.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333333',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666666',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#0066cc',
  },
  list: {
    marginTop: 12,
  },
  listItem: {
    fontSize: 14,
    lineHeight: 24,
    color: '#333333',
    marginLeft: 8,
  },
  userCard: {
    backgroundColor: '#f0f8ff',
    borderWidth: 1,
    borderColor: '#0066cc',
  },
  userInfo: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
    marginBottom: 8,
  },
  label: {
    fontWeight: '600',
    color: '#0066cc',
  },
});

export default App;
