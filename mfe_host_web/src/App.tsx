import React, { lazy, Suspense, useState } from 'react';
import './App.css';

// Lazy load the federated header
const Header = lazy(() => import('mfeHeader/Header'));

function App() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleLogin = () => {
    setUser({
      name: 'John Doe',
      email: 'john.doe@example.com'
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="app">
      <Suspense fallback={<div className="loading">Loading header...</div>}>
        <Header
          title="Web Application"
          user={user}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      </Suspense>

      <main className="main-content">
        <div className="container">
          <h1>Web Host Application</h1>
          <p>
            This is the main content of the web application built with Vite and React.
          </p>
          <div className="info-card">
            <h2>Module Federation Demo</h2>
            <p>
              The header component above is loaded from a separate federated module
              running on <code>localhost:4000</code>.
            </p>
            <ul>
              <li>✅ Lazy loaded at runtime</li>
              <li>✅ Shared React instance (singleton)</li>
              <li>✅ Independent deployment</li>
              <li>✅ Zero React Native dependencies</li>
            </ul>
          </div>

          {user ? (
            <div className="user-status">
              <h3>Current User</h3>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </div>
          ) : (
            <div className="user-status">
              <p>No user logged in. Click "Login" in the header.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
