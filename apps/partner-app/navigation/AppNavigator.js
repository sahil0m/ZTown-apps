import React from 'react';
import { Platform, View, Animated } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { lightColors, darkColors, brandColors } from '../theme';

// Premium Tab Bar Icon with Animation
const TabBarIcon = ({ name, color, focused }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const opacityAnim = React.useRef(new Animated.Value(focused ? 1 : 0.6)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: focused ? 1.12 : 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: focused ? 1 : 0.6,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [focused]);

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: focused ? `${brandColors.primary}12` : 'transparent',
        }}
      >
        <Ionicons 
          name={focused ? name : `${name}-outline`} 
          size={24} 
          color={color}
        />
      </View>
    </Animated.View>
  );
};

// Auth Screens
import { SplashScreen } from '../screens/Splash/SplashScreen';
import { LoginScreen } from '../screens/Auth/LoginScreen';
import { OTPLoginScreen } from '../screens/Auth/OTPLoginScreen';
import { ForgotPasswordScreen } from '../screens/Auth/ForgotPasswordScreen';
import { KYCVerificationScreen } from '../screens/Auth/KYCVerificationScreen';

// Main Screens
import { DashboardScreen } from '../screens/Dashboard/DashboardScreen';
import { OrdersScreen } from '../screens/Orders/OrdersScreen';
import { OrderDetailScreen } from '../screens/Orders/OrderDetailScreen';
import { OrderTrackingScreen } from '../screens/Orders/OrderTrackingScreen';
import { ReturnsRefundsScreen } from '../screens/Orders/ReturnsRefundsScreen';
import { InventoryScreen } from '../screens/Inventory/InventoryScreen';
import { AddProductScreen } from '../screens/Inventory/AddProductScreen';
import { EditProductScreen } from '../screens/Inventory/EditProductScreen';
import { AnalyticsScreen } from '../screens/Analytics/AnalyticsScreen';
import { EarningsScreen } from '../screens/Earnings/EarningsScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { NotificationsScreen } from '../screens/Notifications/NotificationsScreen';

// Chat Screens
import { ChatListScreen } from '../screens/Chat/ChatListScreen';
import { ChatScreen } from '../screens/Chat/ChatScreen';

// Financial Screens
import { WalletScreen } from '../screens/Financial/WalletScreen';
import { PayoutsScreen } from '../screens/Financial/PayoutsScreen';
import { CommissionReportsScreen } from '../screens/Financial/CommissionReportsScreen';

// Returns Screens
import { ReturnRequestsScreen } from '../screens/Returns/ReturnRequestsScreen';
import { ReturnDetailScreen } from '../screens/Returns/ReturnDetailScreen';

// Help Screens
import { FAQScreen } from '../screens/Help/FAQScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? darkColors : lightColors;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: brandColors.primary,
        tabBarInactiveTintColor: colors?.textTertiary || lightColors.textTertiary,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: isDark 
            ? 'rgba(30, 30, 30, 0.97)' 
            : 'rgba(255, 255, 255, 0.97)',
          borderTopWidth: 0,
          paddingBottom: Platform.OS === 'ios' ? 24 : 14,
          paddingTop: 14,
          height: Platform.OS === 'ios' ? 92 : 76,
          ...(Platform.select({
            web: {
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              boxShadow: isDark
                ? '0px -1px 32px rgba(0, 0, 0, 0.5), 0px -1px 0px rgba(180, 212, 85, 0.08)'
                : '0px -1px 32px rgba(0, 0, 0, 0.04), 0px -1px 0px rgba(180, 212, 85, 0.12)',
            },
            default: {
              shadowColor: brandColors.primary,
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: isDark ? 0.12 : 0.06,
              shadowRadius: 20,
              elevation: 10,
            },
          })),
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          letterSpacing: 0.4,
          marginTop: -2,
          textTransform: 'uppercase',
        },
        tabBarIconStyle: {
          marginTop: 0,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
        tabBarHideOnKeyboard: true,
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="home" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="receipt" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Inventory"
        component={InventoryScreen}
        options={{
          tabBarLabel: 'Stock',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="cube" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          tabBarLabel: 'Stats',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="bar-chart" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="person" color={color} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? darkColors : lightColors;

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
        <Stack.Screen name="OTPLogin" component={OTPLoginScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="KYCVerification" component={KYCVerificationScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        
        {/* Detail Screens with Headers */}
        <Stack.Screen 
          name="OrderDetail" 
          component={OrderDetailScreen}
          options={{
            headerShown: true,
            title: 'Order Details',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="OrderTracking" 
          component={OrderTrackingScreen}
          options={{
            headerShown: true,
            title: 'Track Order',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="ReturnsRefunds" 
          component={ReturnsRefundsScreen}
          options={{
            headerShown: true,
            title: 'Returns & Refunds',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="AddProduct" 
          component={AddProductScreen}
          options={{
            headerShown: true,
            title: 'Add Product',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="EditProduct" 
          component={EditProductScreen}
          options={{
            headerShown: true,
            title: 'Edit Product',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="Earnings" 
          component={EarningsScreen}
          options={{
            headerShown: true,
            title: 'Earnings',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{
            headerShown: true,
            title: 'Settings',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="ShopSettings" 
          component={SettingsScreen}
          options={{
            headerShown: true,
            title: 'Shop Settings',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsScreen}
          options={{
            headerShown: true,
            title: 'Notifications',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="ChatList" 
          component={ChatListScreen}
          options={{
            headerShown: true,
            title: 'Messages',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="Chat" 
          component={ChatScreen}
          options={{
            headerShown: true,
            title: 'Chat',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="Wallet" 
          component={WalletScreen}
          options={{
            headerShown: true,
            title: 'Wallet',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="Payouts" 
          component={PayoutsScreen}
          options={{
            headerShown: true,
            title: 'Payouts',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="CommissionReports" 
          component={CommissionReportsScreen}
          options={{
            headerShown: true,
            title: 'Commission Reports',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="CreateOffer" 
          component={ReturnRequestsScreen}
          options={{
            headerShown: true,
            title: 'Return Requests',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="ReturnDetail" 
          component={ReturnDetailScreen}
          options={{
            headerShown: true,
            title: 'Return Details',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
        <Stack.Screen 
          name="FAQ" 
          component={FAQScreen}
          options={{
            headerShown: true,
            title: 'Help & FAQ',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerBackTitleVisible: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

