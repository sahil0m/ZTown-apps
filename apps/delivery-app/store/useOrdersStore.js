import { create } from 'zustand';

export const useOrdersStore = create((set, get) => ({
  orders: [],
  setOrders: (orders) => set({ orders }),
  acceptOrder: (orderId) => {
    const orders = get().orders.map(order =>
      order.id === orderId ? { ...order, status: 'accepted' } : order
    );
    set({ orders });
  },
  rejectOrder: (orderId) => {
    const orders = get().orders.map(order =>
      order.id === orderId ? { ...order, status: 'rejected' } : order
    );
    set({ orders });
  },
  markAsPicked: (orderId) => {
    const orders = get().orders.map(order =>
      order.id === orderId ? { ...order, status: 'picked_up', pickedAt: new Date().toISOString() } : order
    );
    set({ orders });
  },
  markAsDelivered: (orderId) => {
    const orders = get().orders.map(order =>
      order.id === orderId ? { ...order, status: 'delivered', deliveredAt: new Date().toISOString() } : order
    );
    set({ orders });
  },
  getPendingOrders: () => get().orders.filter(o => o.status === 'pending'),
  getAcceptedOrders: () => get().orders.filter(o => o.status === 'accepted'),
  getActiveOrders: () => get().orders.filter(o => ['accepted', 'picked_up'].includes(o.status)),
  getTodayDeliveries: () => {
    const today = new Date().toDateString();
    return get().orders.filter(o => 
      o.status === 'delivered' && 
      new Date(o.deliveredAt || o.createdAt).toDateString() === today
    );
  },
}));


