import React, { useEffect } from 'react';
import { Platform, View, StyleSheet } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation/AppNavigator';
import { theme } from './theme';
import { useThemeStore } from './store/useThemeStore';

function App() {
  const isDark = useThemeStore((state) => state.isDark);
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
    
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
  }, [initTheme]);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        <PaperProvider theme={theme}>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <View style={styles.appContainer}>
            <AppNavigator />
          </View>
        </PaperProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

export default App;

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

