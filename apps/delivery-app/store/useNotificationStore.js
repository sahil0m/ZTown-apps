import { create } from 'zustand';

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  addNotification: (notification) => {
    const existing = get().notifications.find(n => n.id === notification.id);
    if (!existing) {
      const notifications = [{ ...notification, read: notification.read || false }, ...get().notifications];
      set({ 
        notifications, 
        unreadCount: notifications.filter(n => !n.read).length 
      });
    }
  },
  setNotifications: (notifications) => {
    set({ 
      notifications, 
      unreadCount: notifications.filter(n => !n.read).length 
    });
  },
  markAsRead: (notificationId) => {
    const notifications = get().notifications.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    );
    set({ 
      notifications, 
      unreadCount: notifications.filter(n => !n.read).length 
    });
  },
  markAllAsRead: () => {
    const notifications = get().notifications.map(n => ({ ...n, read: true }));
    set({ notifications, unreadCount: 0 });
  },
  clearAll: () => set({ notifications: [], unreadCount: 0 }),
}));

