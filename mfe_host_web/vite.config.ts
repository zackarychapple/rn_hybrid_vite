import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'webHost',
      remotes: {
        mfeHeader: {
          entry: 'http://localhost:4000/remoteEntry.js',
          type: 'module',
        },
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^18.0.0'
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^18.0.0'
        },
      },
    }),
  ],
  server: {
    port: 3000,
    open: true,
  },
});
