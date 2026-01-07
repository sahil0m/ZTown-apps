// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Configure platforms
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Configure transformer
config.transformer = config.transformer || {};
config.transformer.allowOptionalDependencies = true;

// Configure source extensions
config.resolver.sourceExts = [
  ...(config.resolver.sourceExts || []),
  'cjs',
];

// Exclude problematic modules
config.resolver.blockList = [
  /node_modules[/\\]@react-native[/\\]debugger-frontend[/\\].*/,
  /node_modules[/\\]react-devtools-core[/\\].*/,
  /node_modules[/\\]react-devtools-extensions[/\\].*/,
  /node_modules[/\\]zustand[/\\]esm[/\\].*/,
  /node_modules[/\\]zustand[/\\].*\.mjs$/,
];

module.exports = config;


