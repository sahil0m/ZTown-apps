// Learn more https://docs.expo.io/guides/customizing-metro
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const exclusionList = require('metro-config/src/defaults/exclusionList');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Monorepo configuration
const workspaceRoot = path.resolve(__dirname, '../..');
config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Exclude problematic modules that use import.meta or ESM syntax
config.resolver = config.resolver || {};
config.resolver.blacklistRE = exclusionList([
  /node_modules[/\\]@react-native[/\\]debugger-frontend[/\\].*/,
  /node_modules[/\\]react-devtools-core[/\\].*/,
  /node_modules[/\\]react-devtools-extensions[/\\].*/,
  /node_modules[/\\]zustand[/\\]esm[/\\].*/,            // Block ESM builds of zustand!
  /node_modules[/\\]zustand[/\\].*\.mjs$/,             // Block any MJS files in zustand
]);

config.resolver.platforms = ['ios', 'android', 'native', 'web'];

config.transformer = config.transformer || {};
config.transformer.allowOptionalDependencies = true;

config.resolver.sourceExts = [
  ...(config.resolver.sourceExts || []),
  'cjs',
];

// Disable problematic externals on Windows
if (process.platform === 'win32') {
  config.server = config.server || {};
  config.server.enhanceMiddleware = (middleware) => {
    return middleware;
  };
}

module.exports = config;
