import { create } from 'zustand';

export const useNotificationStore = create((set) => ({
  notifications: [],
  unreadCount: 0,
  setNotifications: (notifications) => set({ 
    notifications,
    unreadCount: notifications.filter(n => !n.read).length 
  }),
  markAsRead: (id) => set((state) => ({
    notifications: state.notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ),
    unreadCount: state.notifications.filter(n => !n.id === id || n.read).length,
  })),
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map(notif => ({ ...notif, read: true })),
    unreadCount: 0,
  })),
}));


