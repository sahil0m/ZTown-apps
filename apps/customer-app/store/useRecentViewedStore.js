import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const RECENT_KEY = '@quickwear_recent_viewed';

export const useRecentViewedStore = create((set, get) => ({
  items: [],
  maxItems: 20,
  
  initRecent: async () => {
    try {
      const stored = await AsyncStorage.getItem(RECENT_KEY);
      if (stored) {
        set({ items: JSON.parse(stored) });
      }
    } catch (error) {
      console.error('Error loading recent viewed:', error);
    }
  },
  
  saveRecent: async (items) => {
    try {
      await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(items.slice(0, get().maxItems)));
    } catch (error) {
      console.error('Error saving recent viewed:', error);
    }
  },
  
  addRecent: (product) => set((state) => {
    // Remove if already exists
    const filtered = state.items.filter(item => item.id !== product.id);
    // Add to beginning
    const newItems = [product, ...filtered].slice(0, state.maxItems);
    get().saveRecent(newItems);
    return { items: newItems };
  }),
  
  clearRecent: () => {
    get().saveRecent([]);
    set({ items: [] });
  },
}));

