import { create } from 'zustand';

export const useOrdersStore = create((set) => ({
  orders: [],
  setOrders: (orders) => set({ orders }),
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map(order =>
      order.id === orderId ? { ...order, status } : order
    ),
  })),
  getPendingOrders: () => {
    const state = useOrdersStore.getState();
    return state.orders.filter(order => 
      order.status === 'pending' || order.status === 'confirmed'
    );
  },
  getTodayOrders: () => {
    const state = useOrdersStore.getState();
    const today = new Date().toISOString().split('T')[0];
    return state.orders.filter(order => 
      order.createdAt?.split('T')[0] === today
    );
  },
}));


