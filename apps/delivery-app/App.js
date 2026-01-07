import React, { useEffect } from 'react';
import { Platform, View, StyleSheet } from 'react-native';
import { NativeBaseProvider } from 'native-base';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation/AppNavigator';
import { theme } from './theme';
import { useThemeStore } from './store/useThemeStore';
import { useAuthStore } from './store/useAuthStore';

// Suppress known deprecation warnings
if (typeof __DEV__ !== 'undefined' && __DEV__) {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    const message = args.length > 0 ? String(args[0]) : '';
    const fullMessage = args.map(arg => String(arg)).join(' ');
    
    if (
      (message.includes('shadow') && message.includes('deprecated')) ||
      fullMessage.includes('"shadow*" style props are deprecated') ||
      fullMessage.includes('shadow*') ||
      fullMessage.includes('Use "boxShadow"') ||
      message.includes('props.pointerEvents is deprecated') ||
      message.includes('pointerEvents is deprecated') ||
      message.includes('SSRProvider is not necessary') ||
      message.includes('SSRProvider')
    ) {
      return;
    }
    
    originalWarn(...args);
  };
}

export default function App() {
  const isDark = useThemeStore((state) => state.isDark);
  const initTheme = useThemeStore((state) => state.initTheme);
  const loadAuthState = useAuthStore((state) => state.loadAuthState);

  useEffect(() => {
    initTheme();
    loadAuthState();
    
    if (Platform.OS === 'web') {
      document.body.style.overscrollBehavior = 'none';
      document.body.style.overflow = 'hidden';
      
      document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
      });
      
      document.addEventListener('selectstart', (e) => {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
        }
      });
    }
  }, []);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        <NativeBaseProvider theme={theme}>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <View style={styles.appContainer}>
            <AppNavigator />
          </View>
        </NativeBaseProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  appContainer: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 414 : '100%',
    marginHorizontal: Platform.OS === 'web' ? 'auto' : 0,
    overflow: 'hidden',
    ...(Platform.OS === 'web' && {
      boxShadow: '0 0 20px rgba(0,0,0,0.1)',
      height: '100vh',
      maxHeight: '100vh',
      position: 'relative',
    }),
  },
});


