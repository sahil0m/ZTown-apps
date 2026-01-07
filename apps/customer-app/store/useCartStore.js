import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  addItem: (product, quantity = 1, size, variant) => set((state) => {
    const existingItem = state.items.find(
      item => item.id === product.id && item.size === size && item.variant === variant
    );
    if (existingItem) {
      return {
        items: state.items.map(item =>
          item.id === product.id && item.size === size && item.variant === variant
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      };
    }
    return {
      items: [...state.items, { ...product, quantity, size, variant }],
    };
  }),
  removeItem: (id, size, variant) => set((state) => ({
    items: state.items.filter(
      item => !(item.id === id && item.size === size && item.variant === variant)
    ),
  })),
  updateQuantity: (id, size, variant, quantity) => set((state) => ({
    items: state.items.map(item =>
      item.id === id && item.size === size && item.variant === variant
        ? { ...item, quantity }
        : item
    ).filter(item => item.quantity > 0),
  })),
  clearCart: () => set({ items: [] }),
  getTotal: () => {
    const state = useCartStore.getState();
    return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },
  getItemCount: () => {
    const state = useCartStore.getState();
    return state.items.reduce((count, item) => count + item.quantity, 0);
  },
}));

