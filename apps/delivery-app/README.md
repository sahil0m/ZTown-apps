# QuickWear Delivery Partner App

A professional, modern delivery partner mobile application for QuickWear hyperlocal delivery platform, built with React Native and Expo.

## 🎯 Features

### ✅ Authentication & Onboarding
- Login screen (Phone + Password)
- Forgot Password flow (3-step: Phone → OTP → Reset)
- Persistent login state (AsyncStorage)
- Splash screen with auto-navigation

### ✅ Home Dashboard
- Online/Offline status toggle
- Quick stats: Today's deliveries, earnings, distance
- Active orders list
- New orders notifications
- Pull-to-refresh functionality
- Quick action buttons

### ✅ Order Management
- Orders list with status filters (Pending, Accepted, Picked Up, Delivered, Rejected)
- Order detail screen with complete information
- Status timeline visualization
- Accept/Reject order actions
- Mark as Picked Up / Delivered
- Call customer and shop functionality
- Order history tracking

### ✅ Map & Navigation
- Mock map view with location pins
- Pickup and delivery location display
- Distance and time estimates
- Start navigation button (mock integration ready for Google Maps/Apple Maps)
- Call buttons for customer and shop

### ✅ Earnings & History
- Daily, Weekly, Monthly earnings tabs
- Earnings summary cards
- Chart placeholder (ready for chart library integration)
- Delivery history with ratings
- Order-wise earnings breakdown

### ✅ Profile Section
- Delivery partner information display
- Profile photo upload (mock)
- Vehicle information management
- Bank details management
- Settings navigation
- Logout functionality

### ✅ Notifications
- Notification center
- Unread notification badges
- Mark as read functionality
- Notification categorization (New Order, Order Update, Payment)
- Tap to navigate to order details

### ✅ Support & Help
- FAQ section with expandable items
- Call support button
- Feedback form
- Contact information
- 24/7 support details

## 📁 Project Structure

```
delivery-app/
├── App.js                 # Main app component
├── index.js              # Entry point
├── package.json          # Dependencies
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration
├── metro.config.js      # Metro bundler config
├── tailwind.config.js   # Tailwind CSS config
├── theme/
│   └── index.js        # Theme and colors
├── store/              # Zustand state management
│   ├── useAuthStore.js
│   ├── useOrdersStore.js
│   ├── useEarningsStore.js
│   ├── useNotificationStore.js
│   └── useThemeStore.js
├── navigation/
│   └── AppNavigator.js  # Navigation setup
├── screens/
│   ├── Splash/
│   ├── Auth/
│   │   ├── LoginScreen.js
│   │   └── ForgotPasswordScreen.js
│   ├── Dashboard/
│   │   └── DashboardScreen.js
│   ├── Orders/
│   │   ├── OrdersScreen.js
│   │   └── OrderDetailScreen.js
│   ├── Map/
│   │   └── MapNavigationScreen.js
│   ├── Earnings/
│   │   └── EarningsScreen.js
│   ├── Profile/
│   │   └── ProfileScreen.js
│   ├── Notifications/
│   │   └── NotificationsScreen.js
│   └── Support/
│       └── SupportScreen.js
├── components/
│   └── OrderCard.js    # Reusable order card component
├── data/
│   └── mockData.js     # Mock data for development
└── web/
    └── index.html      # Web entry point
```

## 🚀 Getting Started

### Installation

```bash
cd apps/delivery-app
npm install --legacy-peer-deps
```

### Running the App

```bash
# Start Expo development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web
```

## 🎨 UI/UX Features

- ✅ Clean, minimal, professional design
- ✅ Consistent spacing and padding
- ✅ Dark/Light theme support
- ✅ Smooth animations and transitions
- ✅ Touch feedback on all interactive elements
- ✅ SafeAreaView for proper device compatibility
- ✅ Keyboard avoidance on forms
- ✅ Pull-to-refresh on lists
- ✅ Empty states with helpful messages
- ✅ Loading states and placeholders

## 🔧 Technical Details

### State Management
- **Zustand** for lightweight, efficient state management
- Separate stores for: Auth, Orders, Earnings, Notifications, Theme

### Navigation
- **React Navigation** with Stack and Bottom Tab navigators
- Proper navigation flow: Auth → Main → Screens

### Styling
- **NativeBase** for UI components
- **StyleSheet** for optimized styling
- **Platform.select** for platform-specific styles
- Consistent design system with theme colors

### Mock Data
- All data is mocked using local state
- Ready for backend API integration
- Mock notifications, orders, and earnings data

## 📱 Screen Flows

### Authentication Flow
1. Splash Screen → Check Auth
2. Login Screen → Main (if authenticated)
3. Forgot Password → Reset Flow

### Main Flow
1. Dashboard (Home Tab) → View orders, toggle online status
2. Orders Tab → View all orders with filters
3. Earnings Tab → View earnings and history
4. Profile Tab → Manage profile, vehicle, bank details

### Order Flow
1. Dashboard → See new/active orders
2. Tap order → Order Detail Screen
3. Accept/Reject or Update Status
4. Navigate to Map → View locations
5. Mark as Delivered → Complete order

## 🔌 Backend Integration Points

The app is ready for backend integration at these points:

1. **Authentication**: `useAuthStore.js` - `login()` function
2. **Orders**: `useOrdersStore.js` - All order operations
3. **Earnings**: `useEarningsStore.js` - Earnings data
4. **Notifications**: `useNotificationStore.js` - Push notifications
5. **API Calls**: Replace mock data in `data/mockData.js` with API calls

## 🎯 Next Steps

1. **Install dependencies**: `npm install --legacy-peer-deps`
2. **Start development**: `npm start`
3. **Backend Integration**: Replace mock data with API calls
4. **Map Integration**: Add real map library (react-native-maps)
5. **Chart Library**: Add Victory Charts or similar for earnings visualization
6. **Push Notifications**: Integrate Firebase or Expo notifications
7. **Real-time Updates**: Add WebSocket for live order updates

## 📝 Notes

- All features are frontend-only (no backend integration)
- Mock authentication allows testing all flows
- Map view is a placeholder (ready for real map integration)
- Charts are placeholders (ready for chart library)
- All screens are fully functional with mock data
- UI is polished and production-ready
- Responsive design works on mobile and tablets

---

**Built with ❤️ for QuickWear Delivery Platform**


