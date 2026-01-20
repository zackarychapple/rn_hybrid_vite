import { init } from '@module-federation/runtime';
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

// Initialize module federation
init({
  name: 'webHost',
  remotes: [],
});

// Dynamic import to ensure federation is initialized
import('./App').then(({ default: App }) => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
