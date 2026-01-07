import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  shopkeeper: null,
  isAuthenticated: false,
  shopInfo: null,
  setShopkeeper: (shopkeeper, shopInfo) => set({ 
    shopkeeper, 
    shopInfo,
    isAuthenticated: !!shopkeeper 
  }),
  logout: () => set({ 
    shopkeeper: null, 
    shopInfo: null,
    isAuthenticated: false 
  }),
}));


