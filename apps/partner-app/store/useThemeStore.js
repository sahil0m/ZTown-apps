import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useThemeStore = create((set) => ({
  isDark: false,
  initTheme: async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme !== null) {
        set({ isDark: savedTheme === 'dark' });
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  },
  toggleTheme: async () => {
    set((state) => {
      const newIsDark = !state.isDark;
      AsyncStorage.setItem('theme', newIsDark ? 'dark' : 'light');
      return { isDark: newIsDark };
    });
  },
}));


