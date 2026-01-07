import React, { useEffect } from 'react';
import { Platform, View, StyleSheet } from 'react-native';
import { NativeBaseProvider } from 'native-base';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppNavigator } from './navigation/AppNavigator';
import { theme, lightColors, darkColors } from './theme';
import { useThemeStore } from './store/useThemeStore';
import { ToastProvider } from './components/Toast';

// Suppress known deprecation warnings from NativeBase and dependencies
// These warnings come from NativeBase internals and don't affect functionality
if (typeof __DEV__ !== 'undefined' && __DEV__) {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    const message = args[0]?.toString() || '';
    
    // Filter out known deprecation warnings from dependencies
    if (
      message.includes('"shadow*" style props are deprecated') ||
      message.includes('shadow style props are deprecated') ||
      message.includes('Use "boxShadow"') ||
      message.includes('shadowColor') ||
      message.includes('shadowOffset') ||
      message.includes('shadowOpacity') ||
      message.includes('shadowRadius') ||
      message.includes('props.pointerEvents is deprecated') ||
      message.includes('pointerEvents is deprecated') ||
      message.includes('SSRProvider is not necessary') ||
      message.includes('SSRProvider')
    ) {
      return; // Suppress these warnings
    }
    
    // Show all other warnings
    originalWarn(...args);
  };
}

export default function App() {
  // Use selectors to prevent potential React child errors
  const isDark = useThemeStore((state) => state.isDark);
  const initTheme = useThemeStore((state) => state.initTheme);
  const colors = isDark ? darkColors : lightColors;

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      return undefined;
    }

    // Ensure body and html are set up for centering
    const applyWebStyles = () => {
      document.body.style.margin = '0';
      document.body.style.padding = '0';
      document.body.style.overscrollBehavior = 'none';
      document.body.style.overflow = 'hidden';
      document.body.style.background = colors.background;
      document.body.style.color = colors.text;
      document.documentElement.style.margin = '0';
      document.documentElement.style.padding = '0';
      document.documentElement.style.height = '100%';
      document.documentElement.style.width = '100%';
      document.documentElement.style.background = colors.background;
      document.documentElement.style.color = colors.text;
      document.body.style.height = '100%';
      document.body.style.width = '100%';

      const wrapper = document.getElementById('app-wrapper');
      const root = document.getElementById('root');
      if (wrapper) {
        wrapper.style.width = '100vw';
        wrapper.style.height = '100vh';
        wrapper.style.display = 'flex';
        wrapper.style.alignItems = 'center';
        wrapper.style.justifyContent = 'center';
        wrapper.style.background = colors.background;
        wrapper.style.position = 'fixed';
        wrapper.style.top = '0';
        wrapper.style.left = '0';
        wrapper.style.right = '0';
        wrapper.style.bottom = '0';
      }
      if (root) {
        root.style.width = '428px';
        root.style.maxWidth = '428px';
        root.style.height = '926px';
        root.style.maxHeight = '926px';
        root.style.margin = '0 auto';
        root.style.background = colors.background;
        root.style.color = colors.text;
        root.style.overflow = 'hidden';
        root.style.position = 'relative';
        root.style.boxShadow = '0 10px 40px rgba(0,0,0,0.25)';
        root.style.borderRadius = '24px';
      }
    };

    applyWebStyles();

    const contextMenuHandler = (e) => {
      e.preventDefault();
    };

    const selectionHandler = (e) => {
      if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', contextMenuHandler);
    document.addEventListener('selectstart', selectionHandler);

    return () => {
      document.removeEventListener('contextmenu', contextMenuHandler);
      document.removeEventListener('selectstart', selectionHandler);
    };
  }, [colors.background, colors.text, isDark]);

  return (
    <GestureHandlerRootView style={[styles.container, { backgroundColor: colors.background }]}>
      <NativeBaseProvider theme={theme}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <ToastProvider>
          <View style={[styles.appContainer, { backgroundColor: colors.background }]}>
            <AppNavigator />
          </View>
        </ToastProvider>
      </NativeBaseProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    ...(Platform.OS === 'web' && {
      width: '100%',
      height: '100%',
      maxWidth: 428,
      maxHeight: 926,
      marginLeft: 'auto',
      marginRight: 'auto',
      overflow: 'hidden',
    }),
  },
  appContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    ...(Platform.OS === 'web' && {
      width: '100%',
      height: '100%',
      maxWidth: '100%',
      maxHeight: '100%',
    }),
  },
});

