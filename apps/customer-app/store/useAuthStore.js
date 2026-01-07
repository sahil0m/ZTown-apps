import { create } from 'zustand';
import { auth, db } from '../config/firebase';
import {
  signInWithPhoneNumber,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export const useAuthStore = create((set, get) => ({
  user: null, // Contains { uid, phoneNumber, ...profileData }
  isAuthenticated: false,
  loading: true,
  error: null,
  confirmationResult: null,

  initialize: () => {
    set({ loading: true });
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch profile if exists
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          const profileData = userDoc.exists() ? userDoc.data() : {};

          set({
            user: { ...firebaseUser, ...profileData },
            isAuthenticated: true,
            loading: false
          });
        } catch (error) {
          console.error('Error fetching profile:', error);
          set({
            user: firebaseUser,
            isAuthenticated: true,
            loading: false
          });
        }
      } else {
        set({
          user: null,
          isAuthenticated: false,
          loading: false
        });
      }
    });
    return unsubscribe;
  },

  loginWithPhone: async (phoneNumber, appVerifier) => {
    set({ loading: true, error: null });
    try {
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      set({ confirmationResult, loading: false });
      return confirmationResult;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  verifyOtp: async (code) => {
    set({ loading: true, error: null });
    const { confirmationResult } = get();

    if (!confirmationResult) {
      set({ error: 'No verification code sent', loading: false });
      throw new Error('No verification code sent');
    }

    try {
      const result = await confirmationResult.confirm(code);
      // Don't fetch profile here yet, let the component decide flow based on user existing or not
      // We just update the basic auth user for now
      set({
        user: result.user,
        isAuthenticated: true,
        loading: false,
        confirmationResult: null
      });
      return result.user;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  checkUserExists: async (uid) => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      return userDoc.exists();
    } catch (error) {
      console.error('Check user exists error:', error);
      return false;
    }
  },

  createUserProfile: async (uid, userData) => {
    set({ loading: true });
    try {
      const dataToSave = {
        ...userData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        role: 'customer'
      };

      await setDoc(doc(db, 'users', uid), dataToSave);

      // Update local state
      const { user } = get();
      set({
        user: { ...user, ...dataToSave },
        loading: false
      });
      return true;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  logout: async () => {
    set({ loading: true, error: null });
    try {
      await signOut(auth);
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        confirmationResult: null
      });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

