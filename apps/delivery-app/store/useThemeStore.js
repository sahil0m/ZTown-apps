import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useThemeStore = create((set, get) => ({
  isDark: false,
  toggleTheme: async () => {
    const newTheme = !get().isDark;
    await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
    set({ isDark: newTheme });
  },
  setTheme: async (isDark) => {
    await AsyncStorage.setItem('theme', isDark ? 'dark' : 'light');
    set({ isDark });
  },
  initTheme: async () => {
    try {
      const theme = await AsyncStorage.getItem('theme');
      if (theme) {
        set({ isDark: theme === 'dark' });
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  },
}));


