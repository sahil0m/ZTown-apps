import React from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { lightColors, darkColors } from '../theme';

// Auth Screens
import { SplashScreen } from '../screens/Splash/SplashScreen';
import { LoginScreen } from '../screens/Auth/LoginScreen';
import { ForgotPasswordScreen } from '../screens/Auth/ForgotPasswordScreen';

// Main Screens
import { DashboardScreen } from '../screens/Dashboard/DashboardScreen';
import { OrdersScreen } from '../screens/Orders/OrdersScreen';
import { OrderDetailScreen } from '../screens/Orders/OrderDetailScreen';
import { MapNavigationScreen } from '../screens/Map/MapNavigationScreen';
import { EarningsScreen } from '../screens/Earnings/EarningsScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { NotificationsScreen } from '../screens/Notifications/NotificationsScreen';
import { SupportScreen } from '../screens/Support/SupportScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? darkColors : lightColors;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors?.primary || lightColors.primary,
        tabBarInactiveTintColor: colors?.textSecondary || lightColors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors?.card || lightColors.card,
          borderTopColor: colors?.border || lightColors.border,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
          ...(Platform.select({
            web: {
              boxShadow: '0px -2px 4px rgba(0, 0, 0, 0.1)',
            },
            default: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 5,
            },
          })),
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size = 24 }) => (
            <Ionicons name="home" size={size} color={color || colors?.primary || lightColors.primary} />
          ),
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={OrdersScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color, size = 24 }) => (
            <Ionicons name="list" size={size} color={color || colors?.primary || lightColors.primary} />
          ),
        }}
      />
      <Tab.Screen
        name="Earnings"
        component={EarningsScreen}
        options={{
          tabBarLabel: 'Earnings',
          tabBarIcon: ({ color, size = 24 }) => (
            <Ionicons name="wallet" size={size} color={color || colors?.primary || lightColors.primary} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size = 24 }) => (
            <Ionicons name="person" size={size} color={color || colors?.primary || lightColors.primary} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Splash"
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Orders" component={OrdersScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        <Stack.Screen name="MapNavigation" component={MapNavigationScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Support" component={SupportScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};


