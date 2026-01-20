import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Header';
import './index.css';

function App() {
  const [user, setUser] = React.useState<{ name: string; email: string } | null>(null);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header
        user={user}
        onLogin={() => setUser({ name: 'Test User', email: 'test@example.com' })}
        onLogout={() => setUser(null)}
      />
      <div style={{ padding: '24px' }}>
        <h2>Header Component Preview</h2>
        <p>This is a standalone preview of the header component.</p>
        <p>In production, this will be consumed by the host applications.</p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
