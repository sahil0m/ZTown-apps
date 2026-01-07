import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuthStore = create((set, get) => ({
  deliveryPartner: null,
  isAuthenticated: false,
  isOnline: false,
  login: async (phone, password) => {
    // Mock login - in production, call API
    const partner = {
      id: 'dp-001',
      name: 'Rajesh Kumar',
      phone: phone,
      email: 'rajesh@delivery.com',
      vehicleType: 'Bike',
      vehicleNumber: 'MH-01-AB-1234',
      rating: 4.8,
      totalDeliveries: 1245,
      driverLicense: 'DL123456789',
    };
    
    await AsyncStorage.setItem('deliveryPartner', JSON.stringify(partner));
    await AsyncStorage.setItem('isAuthenticated', 'true');
    
    set({ deliveryPartner: partner, isAuthenticated: true });
  },
  logout: async () => {
    await AsyncStorage.removeItem('deliveryPartner');
    await AsyncStorage.removeItem('isAuthenticated');
    set({ deliveryPartner: null, isAuthenticated: false, isOnline: false });
  },
  toggleOnlineStatus: () => {
    const newStatus = !get().isOnline;
    set({ isOnline: newStatus });
  },
  setOnlineStatus: (status) => set({ isOnline: status }),
  loadAuthState: async () => {
    try {
      const partnerStr = await AsyncStorage.getItem('deliveryPartner');
      const authStr = await AsyncStorage.getItem('isAuthenticated');
      if (partnerStr && authStr === 'true') {
        const partner = JSON.parse(partnerStr);
        set({ deliveryPartner: partner, isAuthenticated: true });
      }
    } catch (error) {
      console.error('Error loading auth state:', error);
    }
  },
}));


