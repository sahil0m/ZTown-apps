export const shopInfo = {
  id: 'shop-001',
  name: 'Fashion Hub',
  category: 'Clothing & Accessories',
  address: '123 MG Road, Bangalore',
  phone: '+91 9876543210',
  email: 'contact@fashionhub.com',
  rating: 4.5,
  totalOrders: 1250,
  totalRevenue: 450000,
  isOpen: true,
  isActive: true,
  openingTime: '10:00 AM',
  closingTime: '9:00 PM',
  deliveryRadius: 5,
  minimumOrder: 299,
  logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&h=150&fit=crop',
};

export const recentOrders = [
  {
    id: 'order-001',
    customerName: 'Priya Sharma',
    customerPhone: '+91 98765 43210',
    items: 3,
    total: 2499,
    status: 'pending',
    time: '10 mins ago',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    address: '123, MG Road, Bangalore',
  },
  {
    id: 'order-002',
    customerName: 'Amit Kumar',
    customerPhone: '+91 98765 43211',
    items: 2,
    total: 1899,
    status: 'confirmed',
    time: '25 mins ago',
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
    address: '456, Brigade Road, Bangalore',
  },
  {
    id: 'order-003',
    customerName: 'Sneha Patel',
    customerPhone: '+91 98765 43212',
    items: 5,
    total: 4299,
    status: 'ready',
    time: '1 hour ago',
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    address: '789, Indiranagar, Bangalore',
  },
  {
    id: 'order-004',
    customerName: 'Rahul Verma',
    customerPhone: '+91 98765 43213',
    items: 1,
    total: 899,
    status: 'completed',
    time: '2 hours ago',
    timestamp: new Date(Date.now() - 120 * 60 * 1000),
    address: '321, Koramangala, Bangalore',
  },
];

export const products = [
  {
    id: 'prod-001',
    name: 'Cotton T-Shirt',
    category: 'Men',
    price: 499,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
    isActive: true,
    sales: 156,
  },
  {
    id: 'prod-002',
    name: 'Denim Jeans',
    category: 'Men',
    price: 1299,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=200&fit=crop',
    isActive: true,
    sales: 89,
  },
  {
    id: 'prod-003',
    name: 'Summer Dress',
    category: 'Women',
    price: 1899,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&h=200&fit=crop',
    isActive: true,
    sales: 134,
  },
  {
    id: 'prod-004',
    name: 'Formal Shirt',
    category: 'Men',
    price: 799,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop',
    isActive: true,
    sales: 67,
  },
];

export const todayStats = {
  orders: 24,
  revenue: 18500,
  customers: 20,
  avgOrderValue: 770,
};

export const weeklyStats = {
  orders: 156,
  revenue: 125000,
  customers: 134,
  avgOrderValue: 801,
};

export const monthlyStats = {
  orders: 687,
  revenue: 548000,
  customers: 589,
  avgOrderValue: 797,
};

export const salesTrend = [
  { day: 'Mon', sales: 12500 },
  { day: 'Tue', sales: 15800 },
  { day: 'Wed', sales: 18200 },
  { day: 'Thu', sales: 16500 },
  { day: 'Fri', sales: 22000 },
  { day: 'Sat', sales: 28500 },
  { day: 'Sun', sales: 25000 },
];

export const popularProducts = [
  { name: 'Summer Dress', sales: 134, revenue: 254466 },
  { name: 'Cotton T-Shirt', sales: 156, revenue: 77844 },
  { name: 'Denim Jeans', sales: 89, revenue: 115611 },
  { name: 'Formal Shirt', sales: 67, revenue: 53533 },
];

export const peakHours = [
  { hour: '10 AM', orders: 5 },
  { hour: '12 PM', orders: 12 },
  { hour: '2 PM', orders: 8 },
  { hour: '4 PM', orders: 15 },
  { hour: '6 PM', orders: 22 },
  { hour: '8 PM', orders: 18 },
];

export const activeOffers = [
  {
    id: 'offer-001',
    title: 'Weekend Sale',
    discount: 20,
    type: 'percentage',
    validUntil: '2026-01-12',
    isActive: true,
    minOrder: 999,
  },
  {
    id: 'offer-002',
    title: 'Flat ₹200 Off',
    discount: 200,
    type: 'flat',
    validUntil: '2026-01-10',
    isActive: true,
    minOrder: 1499,
  },
];

export const returnPolicy = {
  returnWindow: 3, // hours
  exchangeAllowed: true,
  refundMethod: 'original_payment',
  pickupAvailable: true,
  conditions: [
    'Product must be unused and in original packaging',
    'Tags and labels must be intact',
    'Return request must be made within 3 hours of delivery',
    'Size exchange is free of charge',
  ],
};

export const returnRequests = [
  {
    id: 'ret-001',
    orderId: 'order-001',
    customerName: 'Priya Sharma',
    customerPhone: '+91 98765 43210',
    type: 'return',
    reason: 'Size too small',
    status: 'pending',
    productId: 'prod-001',
    requestedAt: new Date(Date.now() - 30 * 60 * 1000),
    timeRemaining: 150, // minutes
  },
  {
    id: 'ret-002',
    orderId: 'order-002',
    customerName: 'Amit Kumar',
    customerPhone: '+91 98765 43211',
    type: 'exchange',
    reason: 'Want different size',
    status: 'pending',
    productId: 'prod-002',
    currentSize: 'L',
    requestedSize: 'XL',
    requestedAt: new Date(Date.now() - 90 * 60 * 1000),
    timeRemaining: 90, // minutes
  },
];
