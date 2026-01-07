# QuickWear - Fashion Quick Commerce Platform

A professional-grade React Native (Expo) application for a local fashion quick commerce platform, inspired by Blinkit, Zepto, and Myntra.

## 📱 Apps Structure

This monorepo contains two separate applications:

### Customer App (`apps/customer-app/`)
For end-users to browse, order, and track clothing/footwear items.

### Partner App (`apps/partner-app/`)
For shopkeepers, delivery agents, and admin roles with role-based navigation.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)

### Installation

1. Install dependencies at root level:
```bash
npm install
```

2. Navigate to customer app and install:
```bash
cd apps/customer-app
npm install
```

3. Navigate to partner app and install:
```bash
cd apps/partner-app
npm install
```

### Running the Apps

**Customer App:**
```bash
npm run customer:start
# or
cd apps/customer-app && npm start
```

**Partner App:**
```bash
npm run partner:start
# or
cd apps/partner-app && npm start
```

Then scan the QR code with Expo Go app on your device or press:
- `a` for Android emulator
- `i` for iOS simulator

## 🛠 Technology Stack

### Frontend
- **Framework**: React Native (Expo SDK 51+)
- **UI Libraries**: NativeBase + React Native Paper + Tailwind (NativeWind)
- **Animations**: Reanimated 3 + Moti + Lottie
- **Navigation**: React Navigation v6 (Stack + Tabs + Drawer)
- **Icons**: @expo/vector-icons
- **State Management**: Zustand
- **Forms**: Formik + Yup
- **Maps**: react-native-maps
- **Image Upload**: Expo Image Picker

### Design System
- **Primary Color**: #00C853 (Vibrant Green)
- **Secondary Color**: #FFC300 (Amber)
- **Typography**: Inter / Poppins
- **Spacing**: 8-point grid system
- **Dark Mode**: Fully supported

## 📂 Project Structure

```
/apps/
├── customer-app/
│   ├── screens/
│   │   ├── Auth/ (Onboarding, Login)
│   │   ├── Home/ (HomeScreen)
│   │   ├── Product/ (Listing, Detail)
│   │   ├── Cart/ (CartScreen)
│   │   ├── Checkout/ (CheckoutScreen)
│   │   ├── Orders/ (Orders, Detail, Success)
│   │   ├── Returns/ (ReturnsScreen)
│   │   ├── Search/ (SearchScreen)
│   │   └── Profile/ (ProfileScreen)
│   ├── components/ (ProductCard, ShopCard, etc.)
│   ├── navigation/ (AppNavigator)
│   ├── store/ (Zustand stores)
│   ├── theme/ (Theme config)
│   └── data/ (Mock data)
│
└── partner-app/
    ├── screens/
    │   ├── Auth/ (Login)
    │   ├── Shopkeeper/ (Dashboard, Orders, Products, Analytics)
    │   ├── Delivery/ (ActiveOrders, Earnings)
    │   └── Admin/ (Overview, ManageShops, Reports)
    ├── components/ (DashboardStats, etc.)
    ├── navigation/ (Role-based navigation)
    ├── store/ (Zustand stores)
    └── theme/ (Theme config)
```

## ✨ Features

### Customer App
- ✅ Animated onboarding carousel
- ✅ OTP & Google login UI
- ✅ Home page with category slider, product carousels
- ✅ Product listing with sort & filter
- ✅ Product detail with image carousel, Try-Then-Buy toggle
- ✅ Shopping cart with animated updates
- ✅ Checkout with address selection, coupon codes
- ✅ Order tracking with timeline
- ✅ Return request with photo upload
- ✅ Dark mode support
- ✅ Profile management

### Partner App
- ✅ Role-based navigation (Shopkeeper/Delivery/Admin)
- ✅ Shopkeeper dashboard with stats
- ✅ Order management (Accept/Reject/Ready)
- ✅ Product management
- ✅ Analytics screens
- ✅ Delivery agent order tracking
- ✅ Admin overview dashboard

## 🎨 Design Principles
- Material Design 2.0 shadows
- Smooth animations and transitions
- 8-point grid spacing system
- Consistent typography hierarchy
- Premium visual polish
- Responsive layouts

## 📝 Notes
- Currently uses mock data (ready for API integration)
- Image picker requires device permissions
- Maps integration ready for Google/Mapbox keys
- All screens are production-ready with placeholder data

## 🔄 Next Steps
1. Connect to backend API
2. Add real-time order tracking
3. Implement push notifications
4. Add payment gateway integration
5. Set up analytics

## 📄 License
MIT

