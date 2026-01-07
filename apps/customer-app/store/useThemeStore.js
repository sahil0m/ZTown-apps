import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useThemeStore = create((set) => ({
  isDark: false,
  toggleTheme: async () => {
    const newMode = !useThemeStore.getState().isDark;
    set({ isDark: newMode });
    try {
      await AsyncStorage.setItem('theme', JSON.stringify(newMode));
    } catch (e) {
      console.error('Failed to save theme', e);
    }
  },
  initTheme: async () => {
    try {
      const saved = await AsyncStorage.getItem('theme');
      if (saved !== null) {
        set({ isDark: JSON.parse(saved) });
      }
    } catch (e) {
      console.error('Failed to load theme', e);
    }
  },
}));

