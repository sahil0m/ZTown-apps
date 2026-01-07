// Professional Categories with premium images and proper constraints
export const categories = [
  { 
    id: '1', 
    name: 'Oversized T-shirt', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#FF6B6B'
  },
  { 
    id: '2', 
    name: 'Shirts', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#4ECDC4'
  },
  { 
    id: '3', 
    name: 'Jeans', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#45B7D1'
  },
  { 
    id: '4', 
    name: 'Cargos and Parachutes', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#F7B731'
  },
  { 
    id: '5', 
    name: 'Sunglasses', 
    icon: 'eye-outline',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#5F27CD'
  },
  { 
    id: '6', 
    name: 'Watches', 
    icon: 'time-outline',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#00D2D3'
  },
  { 
    id: '7', 
    name: 'Necklace', 
    icon: 'star-outline',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#FF9FF3'
  },
  { 
    id: '8', 
    name: 'Bracelets', 
    icon: 'star-outline',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#54A0FF'
  },
];

// Premium Brands with high-quality logos - clean, professional brand imagery
export const brands = [
  {
    id: '1',
    name: 'Nike',
    logoKey: 'nike',
    category: 'Sportswear',
    color: '#111111',
    featured: true
  },
  {
    id: '2',
    name: 'Adidas',
    logoKey: 'adidas',
    category: 'Sportswear',
    color: '#000000'
  },
  {
    id: '3',
    name: 'Zara',
    logoKey: 'zara',
    category: 'Fashion',
    color: '#000000',
    featured: true
  },
  {
    id: '4',
    name: 'H&M',
    logoKey: 'h&m',
    category: 'Fast Fashion',
    color: '#E50010'
  },
  {
    id: '5',
    name: 'Puma',
    logoKey: 'puma',
    category: 'Sportswear',
    color: '#000000'
  },
  {
    id: '6',
    name: 'Levis',
    logoKey: 'levis',
    category: 'Denim',
    color: '#D32F2F',
    featured: true
  },
  {
    id: '7',
    name: 'Tommy Hilfiger',
    logoKey: 'tommy hilfiger',
    category: 'Premium',
    color: '#041E42'
  },
  {
    id: '8',
    name: 'Calvin Klein',
    logoKey: 'calvin klein',
    category: 'Premium',
    color: '#000000',
    isNew: true
  },
];

// Professional Products with proper sizing and colors
export const products = [
  {
    id: '1',
    name: 'Oversized Graphic T-Shirt',
    brand: 'The Souled Store',
    price: 799,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.5,
    reviews: 2847,
    shop: 'Fashion Central',
    shopDistance: '0.8 km',
    category: 'Oversized T-shirt',
    subcategory: 'Graphic Tees',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Navy Blue', hex: '#1e3a8a', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Maroon', hex: '#7f1d1d', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: '100% Premium Cotton',
    fit: 'Oversized',
    tryThenBuy: true,
    deliveryTime: '45 mins',
    tags: ['trending', 'bestseller'],
    description: 'Premium oversized graphic t-shirt with unique prints. Perfect for casual outings and street style.',
    care: 'Machine wash cold, tumble dry low'
  },
  {
    id: '2',
    name: 'Formal Cotton Shirt',
    brand: 'SNITCH',
    price: 1599,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.7,
    reviews: 1923,
    shop: 'Elite Fashion',
    shopDistance: '1.2 km',
    category: 'Shirts',
    subcategory: 'Formal Shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Light Blue', hex: '#bfdbfe', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Pink', hex: '#fce7f3', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Lavender', hex: '#e0e7ff', image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: 'Premium Cotton Blend',
    fit: 'Slim Fit',
    tryThenBuy: true,
    deliveryTime: '30 mins',
    tags: ['formal', 'office-wear'],
    description: 'Premium formal shirt perfect for office and business meetings. Wrinkle-free fabric.',
    care: 'Dry clean recommended'
  },
  {
    id: '3',
    name: 'Slim Fit Denim Jeans',
    brand: 'Indian Terrain',
    price: 1899,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.6,
    reviews: 3456,
    shop: 'Denim World',
    shopDistance: '0.5 km',
    category: 'Jeans',
    subcategory: 'Slim Fit',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: [
      { name: 'Dark Blue', hex: '#1e3a8a', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Light Blue', hex: '#3b82f6', image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Grey', hex: '#6b7280', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: '98% Cotton, 2% Elastane',
    fit: 'Slim Fit',
    tryThenBuy: true,
    deliveryTime: '30 mins',
    tags: ['bestseller', 'comfort'],
    description: 'Premium slim fit jeans with stretch comfort. Perfect for daily wear.',
    care: 'Machine wash cold, air dry'
  },
  {
    id: '4',
    name: 'Cargo Pants',
    brand: 'Bonkers Corner',
    price: 1299,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.4,
    reviews: 1567,
    shop: 'Street Style',
    shopDistance: '1.8 km',
    category: 'Cargos and Parachutes',
    subcategory: 'Cargo Pants',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Olive Green', hex: '#65a30d', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Khaki', hex: '#a3a3a3', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Brown', hex: '#92400e', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: 'Cotton Twill',
    fit: 'Regular Fit',
    tryThenBuy: true,
    deliveryTime: '45 mins',
    tags: ['streetwear', 'utility'],
    description: 'Multi-pocket cargo pants perfect for casual and outdoor activities.',
    care: 'Machine wash warm'
  },
  {
    id: '5',
    name: 'Premium Sunglasses',
    brand: 'Uri',
    price: 2499,
    originalPrice: 3999,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&crop=center&q=90',
    rating: 4.8,
    reviews: 892,
    shop: 'Accessory Hub',
    shopDistance: '0.9 km',
    category: 'Sunglasses',
    subcategory: 'Aviator',
    sizes: ['One Size'],
    colors: [
      { name: 'Black Frame', hex: '#000000', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Gold Frame', hex: '#fbbf24', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Silver Frame', hex: '#9ca3af', image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop&crop=center&q=90' }
    ],
    material: 'Premium Metal Frame, UV400 Lens',
    fit: 'Universal',
    tryThenBuy: false,
    deliveryTime: '30 mins',
    tags: ['premium', 'uv-protection'],
    description: 'Premium aviator sunglasses with 100% UV protection and polarized lenses.',
    care: 'Clean with microfiber cloth'
  },
  {
    id: '6',
    name: 'Luxury Watch',
    brand: 'AUTHENTICS',
    price: 8999,
    originalPrice: 12999,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop&crop=center&q=90',
    rating: 4.9,
    reviews: 456,
    shop: 'Luxury Timepieces',
    shopDistance: '2.1 km',
    category: 'Watches',
    subcategory: 'Analog',
    sizes: ['Adjustable'],
    colors: [
      { name: 'Black Leather', hex: '#000000', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Brown Leather', hex: '#92400e', image: 'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Metal Strap', hex: '#6b7280', image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400&h=400&fit=crop&crop=center&q=90' }
    ],
    material: 'Stainless Steel, Genuine Leather',
    fit: 'Adjustable',
    tryThenBuy: false,
    deliveryTime: '60 mins',
    tags: ['luxury', 'premium', 'waterproof'],
    description: 'Luxury analog watch with premium materials and water resistance.',
    care: 'Avoid water contact, professional servicing recommended'
  }
];

export const shops = [
  {
    id: '1',
    name: 'Fashion Hub',
    distance: '0.5 km',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=280&h=220&fit=crop&crop=center&q=85',
    category: 'Multi-brand',
    deliveryTime: '30 mins',
  },
  {
    id: '2',
    name: 'Trendy Wear',
    distance: '1.2 km',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=280&h=220&fit=crop&crop=center&q=85',
    category: 'Clothing',
    deliveryTime: '30 mins',
  },
  {
    id: '3',
    name: 'Shoe Palace',
    distance: '0.8 km',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=280&h=220&fit=crop&crop=center&q=85',
    category: 'Footwear',
    deliveryTime: '30 mins',
  },
  {
    id: '4',
    name: 'Premium Fashion',
    distance: '2.1 km',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=280&h=220&fit=crop&crop=center&q=85',
    category: 'Luxury',
    deliveryTime: '45 mins',
  },
];

export const orders = [
  {
    id: 'ORD001',
    date: '2024-01-15',
    status: 'delivered',
    items: [
      { id: '1', name: 'Classic White T-Shirt', quantity: 2, price: 599 },
    ],
    total: 1198,
    deliveryAddress: '123 Main St, City',
  },
  {
    id: 'ORD002',
    date: '2024-01-14',
    status: 'out_for_delivery',
    items: [
      { id: '2', name: 'Slim Fit Jeans', quantity: 1, price: 1299 },
    ],
    total: 1299,
    deliveryAddress: '123 Main St, City',
  },
  {
    id: 'ORD003',
    date: '2024-01-13',
    status: 'packed',
    items: [
      { id: '3', name: 'Nike Air Max', quantity: 1, price: 4999 },
    ],
    total: 4999,
    deliveryAddress: '123 Main St, City',
  },
];



// Women's Categories with premium images
export const womenCategories = [
  { 
    id: 'w1', 
    name: 'Dresses', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#EC4899'
  },
  { 
    id: 'w2', 
    name: 'Tops & Blouses', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1564257577-4f0b4c8c8f1e?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#F472B6'
  },
  { 
    id: 'w3', 
    name: 'Jeans & Pants', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#C084FC'
  },
  { 
    id: 'w4', 
    name: 'Skirts', 
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#FCD34D'
  },
  { 
    id: 'w5', 
    name: 'Handbags', 
    icon: 'bag-outline',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#FB923C'
  },
  { 
    id: 'w6', 
    name: 'Jewelry', 
    icon: 'star-outline',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#A78BFA'
  },
  { 
    id: 'w7', 
    name: 'Heels & Sandals', 
    icon: 'footsteps-outline',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#F87171'
  },
  { 
    id: 'w8', 
    name: 'Accessories', 
    icon: 'sparkles-outline',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=200&h=240&fit=crop&crop=center&q=85',
    color: '#60A5FA'
  },
];

// Women's Premium Brands
export const womenBrands = [
  {
    id: 'wb1',
    name: 'Zara',
    logo: 'https://logo.clearbit.com/zara.com',
    category: 'Fashion',
    color: '#000000',
    featured: true
  },
  {
    id: 'wb2',
    name: 'H&M',
    logo: 'https://logo.clearbit.com/hm.com',
    category: 'Fast Fashion',
    color: '#E50010',
    featured: true
  },
  {
    id: 'wb3',
    name: 'Forever 21',
    logo: 'https://logo.clearbit.com/forever21.com',
    category: 'Trendy',
    color: '#000000'
  },
  {
    id: 'wb4',
    name: 'Mango',
    logo: 'https://logo.clearbit.com/mango.com',
    category: 'Contemporary',
    color: '#000000',
    featured: true
  },
  {
    id: 'wb5',
    name: 'Vero Moda',
    logo: 'https://logo.clearbit.com/veromoda.com',
    category: 'Fashion',
    color: '#000000'
  },
  {
    id: 'wb6',
    name: 'Only',
    logo: 'https://logo.clearbit.com/only.com',
    category: 'Casual',
    color: '#000000'
  },
  {
    id: 'wb7',
    name: 'AND',
    logo: 'https://logo.clearbit.com/andindia.com',
    category: 'Contemporary',
    color: '#000000',
    isNew: true
  },
  {
    id: 'wb8',
    name: 'W',
    logo: 'https://logo.clearbit.com/wforwoman.com',
    category: 'Ethnic Fusion',
    color: '#000000',
    isNew: true
  },
];

// Women's Products
export const womenProducts = [
  {
    id: 'wp1',
    name: 'Floral Maxi Dress',
    brand: 'Zara',
    price: 2499,
    originalPrice: 3999,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.8,
    reviews: 3245,
    shop: 'Fashion Hub',
    shopDistance: '0.5 km',
    category: 'Dresses',
    subcategory: 'Maxi Dress',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Floral Pink', hex: '#FFC0CB', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Floral Blue', hex: '#87CEEB', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Floral Yellow', hex: '#FFD700', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: '100% Cotton',
    fit: 'Flowy Fit',
    tryThenBuy: true,
    deliveryTime: '45 mins',
    tags: ['trending', 'summer'],
    description: 'Beautiful floral maxi dress perfect for summer outings and beach vacations.',
    care: 'Hand wash cold, hang dry'
  },
  {
    id: 'wp2',
    name: 'Silk Blouse',
    brand: 'Mango',
    price: 1899,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1564257577-4f0b4c8c8f1e?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.7,
    reviews: 1876,
    shop: 'Elite Fashion',
    shopDistance: '1.2 km',
    category: 'Tops & Blouses',
    subcategory: 'Silk Blouse',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#FFFFF0', image: 'https://images.unsplash.com/photo-1564257577-4f0b4c8c8f1e?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Blush Pink', hex: '#FFB6C1', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Mint Green', hex: '#98FF98', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: '100% Silk',
    fit: 'Regular Fit',
    tryThenBuy: true,
    deliveryTime: '30 mins',
    tags: ['premium', 'office-wear'],
    description: 'Elegant silk blouse perfect for office and formal occasions.',
    care: 'Dry clean only'
  },
  {
    id: 'wp3',
    name: 'High-Waist Skinny Jeans',
    brand: 'H&M',
    price: 1699,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.6,
    reviews: 2934,
    shop: 'Denim World',
    shopDistance: '0.8 km',
    category: 'Jeans & Pants',
    subcategory: 'Skinny Jeans',
    sizes: ['24', '26', '28', '30', '32', '34'],
    colors: [
      { name: 'Dark Blue', hex: '#1e3a8a', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Light Blue', hex: '#3b82f6', image: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: '98% Cotton, 2% Elastane',
    fit: 'Skinny Fit',
    tryThenBuy: true,
    deliveryTime: '30 mins',
    tags: ['bestseller', 'comfort'],
    description: 'High-waist skinny jeans with stretch comfort for all-day wear.',
    care: 'Machine wash cold, tumble dry low'
  },
  {
    id: 'wp4',
    name: 'Pleated Midi Skirt',
    brand: 'Vero Moda',
    price: 1299,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=560&fit=crop&crop=center&q=90',
    rating: 4.5,
    reviews: 1456,
    shop: 'Fashion Central',
    shopDistance: '1.5 km',
    category: 'Skirts',
    subcategory: 'Midi Skirt',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blush Pink', hex: '#FFB6C1', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Navy Blue', hex: '#1e3a8a', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=560&fit=crop&crop=center&q=90' },
      { name: 'Burgundy', hex: '#7f1d1d', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=560&fit=crop&crop=center&q=90' }
    ],
    material: 'Polyester Blend',
    fit: 'Regular Fit',
    tryThenBuy: true,
    deliveryTime: '45 mins',
    tags: ['elegant', 'office-wear'],
    description: 'Elegant pleated midi skirt perfect for office and formal occasions.',
    care: 'Hand wash cold, hang dry'
  },
  {
    id: 'wp5',
    name: 'Designer Handbag',
    brand: 'Forever 21',
    price: 2999,
    originalPrice: 4999,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop&crop=center&q=90',
    rating: 4.9,
    reviews: 987,
    shop: 'Accessory Hub',
    shopDistance: '0.9 km',
    category: 'Handbags',
    subcategory: 'Shoulder Bag',
    sizes: ['One Size'],
    colors: [
      { name: 'Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Tan', hex: '#D2B48C', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Burgundy', hex: '#7f1d1d', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop&crop=center&q=90' }
    ],
    material: 'Premium Vegan Leather',
    fit: 'Universal',
    tryThenBuy: false,
    deliveryTime: '30 mins',
    tags: ['premium', 'trending'],
    description: 'Designer handbag with premium finish and spacious compartments.',
    care: 'Wipe with damp cloth'
  },
  {
    id: 'wp6',
    name: 'Gold Plated Necklace',
    brand: 'AND',
    price: 1499,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center&q=90',
    rating: 4.8,
    reviews: 654,
    shop: 'Jewelry Palace',
    shopDistance: '1.1 km',
    category: 'Jewelry',
    subcategory: 'Necklace',
    sizes: ['Adjustable'],
    colors: [
      { name: 'Gold', hex: '#FFD700', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Rose Gold', hex: '#B76E79', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Silver', hex: '#C0C0C0', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&crop=center&q=90' }
    ],
    material: 'Gold Plated Brass',
    fit: 'Adjustable',
    tryThenBuy: false,
    deliveryTime: '30 mins',
    tags: ['luxury', 'elegant'],
    description: 'Elegant gold plated necklace perfect for special occasions.',
    care: 'Keep away from water and perfume'
  },
  {
    id: 'wp7',
    name: 'Stiletto Heels',
    brand: 'Only',
    price: 2299,
    originalPrice: 3499,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop&crop=center&q=90',
    rating: 4.7,
    reviews: 1234,
    shop: 'Shoe Palace',
    shopDistance: '1.3 km',
    category: 'Heels & Sandals',
    subcategory: 'Stiletto',
    sizes: ['5', '6', '7', '8', '9', '10'],
    colors: [
      { name: 'Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Nude', hex: '#E8BEAC', image: 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Red', hex: '#DC2626', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop&crop=center&q=90' }
    ],
    material: 'Premium Synthetic Leather',
    fit: 'True to Size',
    tryThenBuy: true,
    deliveryTime: '45 mins',
    tags: ['party-wear', 'elegant'],
    description: 'Classic stiletto heels perfect for parties and formal events.',
    care: 'Wipe with soft cloth'
  },
  {
    id: 'wp8',
    name: 'Designer Sunglasses',
    brand: 'W',
    price: 1999,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop&crop=center&q=90',
    rating: 4.6,
    reviews: 789,
    shop: 'Accessory Hub',
    shopDistance: '0.9 km',
    category: 'Accessories',
    subcategory: 'Sunglasses',
    sizes: ['One Size'],
    colors: [
      { name: 'Black Frame', hex: '#000000', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Tortoise', hex: '#8B4513', image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop&crop=center&q=90' },
      { name: 'Rose Gold', hex: '#B76E79', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&crop=center&q=90' }
    ],
    material: 'Premium Acetate Frame, UV400 Lens',
    fit: 'Universal',
    tryThenBuy: false,
    deliveryTime: '30 mins',
    tags: ['premium', 'uv-protection'],
    description: 'Designer sunglasses with 100% UV protection and polarized lenses.',
    care: 'Clean with microfiber cloth'
  }
];
