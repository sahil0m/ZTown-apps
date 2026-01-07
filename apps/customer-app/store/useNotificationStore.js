import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTIFICATIONS_KEY = '@quickwear_notifications';

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  
  initNotifications: async () => {
    try {
      const stored = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        set({ 
          notifications: data,
          unreadCount: data.filter(n => !n.read).length,
        });
      } else {
        // Initialize with default notifications
        const defaultNotifications = [
          {
            id: '1',
            type: 'order',
            title: 'Order Delivered',
            message: 'Your order ORD001 has been delivered successfully!',
            time: '2 hours ago',
            read: false,
            data: { orderId: 'ORD001' },
          },
          {
            id: '2',
            type: 'offer',
            title: 'Special Offer',
            message: 'Upto 70% OFF on all fashion items. Limited time only!',
            time: '5 hours ago',
            read: false,
            data: { offerId: 'OFF70' },
          },
          {
            id: '3',
            type: 'payment',
            title: 'Payment Successful',
            message: 'Payment of ₹1299 for order ORD002 has been processed.',
            time: '1 day ago',
            read: true,
            data: { orderId: 'ORD002' },
          },
          {
            id: '4',
            type: 'delivery',
            title: 'Out for Delivery',
            message: 'Your order ORD002 is out for delivery. Expected in 30 mins.',
            time: '2 days ago',
            read: true,
            data: { orderId: 'ORD002' },
          },
          {
            id: '5',
            type: 'offer',
            title: 'New Collection',
            message: 'Check out the latest trends in fashion at Fashion Hub!',
            time: '3 days ago',
            read: true,
            data: { shopId: '1' },
          },
        ];
        await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(defaultNotifications));
        set({ 
          notifications: defaultNotifications,
          unreadCount: defaultNotifications.filter(n => !n.read).length,
        });
      }
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  },
  
  saveNotifications: async (notifications) => {
    try {
      await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
      const unreadCount = notifications.filter(n => !n.read).length;
      set({ notifications, unreadCount });
    } catch (error) {
      console.error('Error saving notifications:', error);
    }
  },
  
  addNotification: (notification) => set((state) => {
    const newNotifications = [{ ...notification, id: Date.now().toString(), read: false }, ...state.notifications];
    get().saveNotifications(newNotifications);
    return { 
      notifications: newNotifications,
      unreadCount: newNotifications.filter(n => !n.read).length,
    };
  }),
  
  markAsRead: (id) => set((state) => {
    const newNotifications = state.notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    );
    get().saveNotifications(newNotifications);
    return { 
      notifications: newNotifications,
      unreadCount: newNotifications.filter(n => !n.read).length,
    };
  }),
  
  markAllAsRead: () => set((state) => {
    const newNotifications = state.notifications.map(n => ({ ...n, read: true }));
    get().saveNotifications(newNotifications);
    return { 
      notifications: newNotifications,
      unreadCount: 0,
    };
  }),
  
  deleteNotification: (id) => set((state) => {
    const newNotifications = state.notifications.filter(n => n.id !== id);
    get().saveNotifications(newNotifications);
    return { 
      notifications: newNotifications,
      unreadCount: newNotifications.filter(n => !n.read).length,
    };
  }),
  
  clearAll: () => {
    get().saveNotifications([]);
    set({ notifications: [], unreadCount: 0 });
  },
}));

