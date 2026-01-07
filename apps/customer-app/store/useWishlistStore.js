import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WISHLIST_KEY = '@quickwear_wishlist';

export const useWishlistStore = create((set, get) => ({
  items: [],
  
  initWishlist: async () => {
    try {
      const stored = await AsyncStorage.getItem(WISHLIST_KEY);
      if (stored) {
        set({ items: JSON.parse(stored) });
      }
    } catch (error) {
      console.error('Error loading wishlist:', error);
    }
  },
  
  saveWishlist: async (items) => {
    try {
      await AsyncStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error saving wishlist:', error);
    }
  },
  
  addToWishlist: (product) => set((state) => {
    const exists = state.items.find(item => item.id === product.id);
    if (exists) {
      return state;
    }
    const newItems = [...state.items, product];
    get().saveWishlist(newItems);
    return { items: newItems };
  }),
  
  removeFromWishlist: (productId) => set((state) => {
    const newItems = state.items.filter(item => item.id !== productId);
    get().saveWishlist(newItems);
    return { items: newItems };
  }),
  
  isInWishlist: (productId) => {
    const state = get();
    return state.items.some(item => item.id === productId);
  },
  
  toggleWishlist: (product) => {
    const state = get();
    if (state.isInWishlist(product.id)) {
      state.removeFromWishlist(product.id);
    } else {
      state.addToWishlist(product);
    }
  },
  
  clearWishlist: () => {
    get().saveWishlist([]);
    set({ items: [] });
  },
}));

