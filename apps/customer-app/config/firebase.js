import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: "AIzaSyCE8cch1EFO00Oh-SdzKNOwIvxQca8lDKk",
  authDomain: "qloo-472ee.firebaseapp.com",
  projectId: "qloo-472ee",
  storageBucket: "qloo-472ee.firebasestorage.app",
  messagingSenderId: "561891722342",
  appId: "1:561891722342:web:2ab6795c1a1c842d8a19a7",
  measurementId: "G-5TN1NGPDC8"
};

// Initialize Firebase
let app;
let auth;
let db;

try {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }

  // Initialize Auth with persistence
  if (Platform.OS === 'web') {
    auth = getAuth(app);
  } else {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage)
    });
  }

  db = getFirestore(app);
} catch (error) {
  console.error("Firebase initialization error:", error);
}

export { auth, db };
