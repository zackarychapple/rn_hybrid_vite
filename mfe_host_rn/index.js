/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { withAsyncStartup } from '@module-federation/metro/bootstrap';
import { name as appName } from './app.json';

// Register app with async startup for module federation
AppRegistry.registerComponent(
  appName,
  withAsyncStartup(
    () => require('./src/App'),
    () => require('./src/Fallback')
  )
);
