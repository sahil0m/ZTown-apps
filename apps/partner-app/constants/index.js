// App Configuration
export const APP_CONFIG = {
  name: 'zTown Partner',
  version: '1.0.0',
  buildNumber: '1',
  apiTimeout: 30000,
  maxImageSize: 5 * 1024 * 1024, // 5MB
  maxImagesPerProduct: 10,
  minImageResolution: { width: 800, height: 800 },
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  PICKED_UP: 'picked_up',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
};

// Product Categories
export const PRODUCT_CATEGORIES = {
  MEN: {
    id: 'men',
    label: 'Men',
    subcategories: ['Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Jackets', 'Shoes', 'Accessories'],
  },
  WOMEN: {
    id: 'women',
    label: 'Women',
    subcategories: ['Dresses', 'Tops', 'Jeans', 'Skirts', 'Jackets', 'Shoes', 'Accessories'],
  },
  KIDS: {
    id: 'kids',
    label: 'Kids',
    subcategories: ['Boys', 'Girls', 'Infants'],
  },
  ACCESSORIES: {
    id: 'accessories',
    label: 'Accessories',
    subcategories: ['Bags', 'Belts', 'Wallets', 'Watches', 'Sunglasses'],
  },
};

// Size Charts
export const SIZE_CHARTS = {
  CLOTHING: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
  JEANS: ['28', '30', '32', '34', '36', '38', '40', '42'],
  SHOES: ['6', '7', '8', '9', '10', '11', '12'],
  ONE_SIZE: ['Free Size'],
};

// Colors
export const PRODUCT_COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Red', hex: '#EF4444' },
  { name: 'Blue', hex: '#3B82F6' },
  { name: 'Green', hex: '#10B981' },
  { name: 'Yellow', hex: '#F59E0B' },
  { name: 'Pink', hex: '#EC4899' },
  { name: 'Purple', hex: '#8B5CF6' },
  { name: 'Gray', hex: '#6B7280' },
  { name: 'Brown', hex: '#92400E' },
  { name: 'Navy', hex: '#1E3A8A' },
  { name: 'Beige', hex: '#D4C5B9' },
];

// Notification Types
export const NOTIFICATION_TYPES = {
  NEW_ORDER: 'new_order',
  ORDER_CANCELLED: 'order_cancelled',
  LOW_STOCK: 'low_stock',
  PAYMENT_RECEIVED: 'payment_received',
  REVIEW_RECEIVED: 'review_received',
  SYSTEM_UPDATE: 'system_update',
};

// Payment Methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  UPI: 'upi',
  WALLET: 'wallet',
  NET_BANKING: 'net_banking',
};

// Time Slots
export const TIME_SLOTS = [
  '10:00 AM - 12:00 PM',
  '12:00 PM - 2:00 PM',
  '2:00 PM - 4:00 PM',
  '4:00 PM - 6:00 PM',
  '6:00 PM - 8:00 PM',
  '8:00 PM - 10:00 PM',
];

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_CREDENTIALS: 'Invalid phone number or password.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  PERMISSION_DENIED: 'Permission denied. Please contact support.',
  IMAGE_TOO_LARGE: 'Image size exceeds 5MB limit.',
  INVALID_IMAGE_FORMAT: 'Invalid image format. Please use JPG or PNG.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  ORDER_ACCEPTED: 'Order accepted successfully!',
  ORDER_REJECTED: 'Order rejected.',
  PRODUCT_ADDED: 'Product added successfully!',
  PRODUCT_UPDATED: 'Product updated successfully!',
  PRODUCT_DELETED: 'Product deleted successfully!',
  SETTINGS_SAVED: 'Settings saved successfully!',
  PASSWORD_CHANGED: 'Password changed successfully!',
};

// Validation Rules
export const VALIDATION = {
  PHONE_LENGTH: 10,
  PASSWORD_MIN_LENGTH: 6,
  PRODUCT_NAME_MIN_LENGTH: 3,
  PRODUCT_NAME_MAX_LENGTH: 100,
  DESCRIPTION_MAX_LENGTH: 500,
  MIN_PRICE: 1,
  MAX_PRICE: 999999,
  MIN_STOCK: 0,
  MAX_STOCK: 9999,
};

// Analytics Periods
export const ANALYTICS_PERIODS = {
  TODAY: 'today',
  WEEK: 'week',
  MONTH: 'month',
  YEAR: 'year',
  CUSTOM: 'custom',
};

// Shop Status
export const SHOP_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
  BUSY: 'busy',
  HOLIDAY: 'holiday',
};

// Return/Exchange Status
export const RETURN_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  PICKED_UP: 'picked_up',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Return Types
export const RETURN_TYPES = {
  RETURN: 'return',
  EXCHANGE: 'exchange',
};

// Return Reasons
export const RETURN_REASONS = [
  'Size too small',
  'Size too large',
  'Product damaged',
  'Wrong item received',
  'Quality not as expected',
  'Color different from image',
  'Changed mind',
  'Found better price',
  'Other',
];

// Return Policy
export const RETURN_POLICY_CONFIG = {
  WINDOW_HOURS: 3,
  EXCHANGE_ALLOWED: true,
  REFUND_ALLOWED: true,
  PICKUP_AVAILABLE: true,
  RESTOCKING_FEE: 0,
};
