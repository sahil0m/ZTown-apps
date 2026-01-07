import { create } from 'zustand';

export const useInventoryStore = create((set) => ({
  products: [],
  categories: [],
  setProducts: (products) => set({ products }),
  addProduct: (product) => set((state) => ({
    products: [...state.products, product],
  })),
  updateProduct: (productId, updates) => set((state) => ({
    products: state.products.map(product =>
      product.id === productId ? { ...product, ...updates } : product
    ),
  })),
  deleteProduct: (productId) => set((state) => ({
    products: state.products.filter(product => product.id !== productId),
  })),
  setCategories: (categories) => set({ categories }),
  updateStock: (productId, quantity) => set((state) => ({
    products: state.products.map(product =>
      product.id === productId 
        ? { ...product, stock: Math.max(0, (product.stock || 0) + quantity) }
        : product
    ),
  })),
}));


