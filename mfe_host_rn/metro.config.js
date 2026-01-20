const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withModuleFederation } = require('@module-federation/metro');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    useWatchman: false
  },
};

const getConfig = async () => {
  const mfConfig = {
    name: 'MFHostRN',
    remotes: {
      // Point to the Metro-based React Native header remote
      mfeHeader: 'MFHeaderNative@http://localhost:8082/mf-manifest.json',
    },
    shared: {
      react: {
        singleton: true,
        eager: true,
        requiredVersion: '19.2.0',
        version: '19.2.0',
      },
      'react-native': {
        singleton: true,
        eager: true,
        requiredVersion: '0.82.0',
        version: '0.82.0',
      },
    },
    shareStrategy: 'loaded-first',
  };

  return withModuleFederation(
    mergeConfig(getDefaultConfig(__dirname), config),
    mfConfig,
    {
      flags: {
        unstable_patchHMRClient: true,
        unstable_patchInitializeCore: true,
        unstable_patchRuntimeRequire: true,
      },
    }
  );
};

module.exports = getConfig;
