import { create } from 'zustand';

export const useEarningsStore = create((set, get) => ({
  earnings: {
    today: {
      amount: 1250,
      deliveries: 12,
      distance: 45.5,
    },
    weekly: {
      amount: 8750,
      deliveries: 84,
      distance: 318.2,
    },
    monthly: {
      amount: 32500,
      deliveries: 312,
      distance: 1185.8,
    },
  },
  deliveryHistory: [],
  setDeliveryHistory: (history) => set({ deliveryHistory: history }),
  addEarning: (amount, delivery) => {
    const today = new Date().toDateString();
    const earnings = { ...get().earnings };
    
    if (new Date(delivery.deliveredAt || delivery.createdAt).toDateString() === today) {
      earnings.today.amount += amount;
      earnings.today.deliveries += 1;
    }
    
    set({ earnings });
  },
}));

