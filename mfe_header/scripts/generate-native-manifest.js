import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const manifest = {
  id: 'mfeHeader',
  name: 'mfeHeader',
  metaData: {
    name: 'mfeHeader',
    type: 'app',
    globalName: 'mfeHeader',
    buildInfo: {
      buildVersion: '1.0.0',
      buildName: 'mfeHeader',
    },
    remoteEntry: {
      name: 'remoteEntry.js',
      type: 'module',
    },
    types: {
      path: './types/index.d.ts',
      name: 'mfeHeader',
      zip: '',
      api: '',
    },
    publicPath: 'http://localhost:4000/',
  },
  exposes: [
    {
      id: 'mfeHeader:Header',
      name: 'Header',
      assets: {
        js: {
          async: [],
          sync: [],
        },
        css: {
          async: [],
          sync: [],
        },
      },
      path: './Header',
      dev: {
        path: './Header.tsx',
      },
    },
    {
      id: 'mfeHeader:HeaderNative',
      name: 'HeaderNative',
      assets: {
        js: {
          async: [],
          sync: [],
        },
        css: {
          async: [],
          sync: [],
        },
      },
      path: './HeaderNative',
      dev: {
        path: './Header.native.tsx',
      },
    },
  ],
  shared: [
    {
      id: 'react',
      name: 'react',
      version: '18.2.0',
      requiredVersion: '^18.0.0',
      singleton: true,
    },
    {
      id: 'react-dom',
      name: 'react-dom',
      version: '18.2.0',
      requiredVersion: '^18.0.0',
      singleton: true,
    },
  ],
  remotes: [],
};

// Write to public directory
const publicDir = path.resolve(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const outputPath = path.join(publicDir, 'mf-manifest.json');
fs.writeFileSync(outputPath, JSON.stringify(manifest, null, 2));

console.log('✅ Native manifest generated at', outputPath);
