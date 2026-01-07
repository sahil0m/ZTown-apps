/**
 * Premium Icon System
 * Curated selection of premium icons for luxury feel
 */

// Premium icon mappings for consistent luxury experience
export const premiumIcons = {
  // Navigation & UI
  home: 'home',
  homeOutline: 'home-outline',
  collection: 'grid',
  collectionOutline: 'grid-outline',
  trends: 'trending-up',
  trendsOutline: 'trending-up-outline',
  bag: 'bag-handle',
  bagOutline: 'bag-handle-outline',
  profile: 'person-circle',
  profileOutline: 'person-circle-outline',
  
  // Actions
  search: 'search',
  searchOutline: 'search-outline',
  filter: 'options',
  filterOutline: 'options-outline',
  heart: 'heart',
  heartOutline: 'heart-outline',
  share: 'share',
  shareOutline: 'share-outline',
  
  // Commerce
  cart: 'bag-handle',
  cartOutline: 'bag-handle-outline',
  add: 'add-circle',
  addOutline: 'add-circle-outline',
  remove: 'remove-circle',
  removeOutline: 'remove-circle-outline',
  
  // Categories (Premium)
  clothing: 'shirt',
  clothingOutline: 'shirt-outline',
  footwear: 'walk',
  footwearOutline: 'walk-outline',
  accessories: 'diamond',
  accessoriesOutline: 'diamond-outline',
  watches: 'time',
  watchesOutline: 'time-outline',
  jewelry: 'diamond',
  jewelryOutline: 'diamond-outline',
  sunglasses: 'glasses',
  sunglassesOutline: 'glasses-outline',
  
  // Status & Feedback
  star: 'star',
  starOutline: 'star-outline',
  checkmark: 'checkmark-circle',
  checkmarkOutline: 'checkmark-circle-outline',
  close: 'close-circle',
  closeOutline: 'close-circle-outline',
  
  // Navigation
  back: 'chevron-back',
  forward: 'chevron-forward',
  up: 'chevron-up',
  down: 'chevron-down',
  
  // Premium Features
  premium: 'diamond',
  luxury: 'star',
  exclusive: 'ribbon',
  verified: 'checkmark-circle',
  
  // Delivery & Location
  location: 'location',
  locationOutline: 'location-outline',
  delivery: 'bicycle',
  deliveryOutline: 'bicycle-outline',
  fast: 'flash',
  fastOutline: 'flash-outline',
  
  // Settings & More
  settings: 'settings',
  settingsOutline: 'settings-outline',
  menu: 'menu',
  menuOutline: 'menu-outline',
  more: 'ellipsis-horizontal',
  moreOutline: 'ellipsis-horizontal-outline',
  
  // Social & Communication
  notification: 'notifications',
  notificationOutline: 'notifications-outline',
  message: 'chatbubble',
  messageOutline: 'chatbubble-outline',
  call: 'call',
  callOutline: 'call-outline',
};

/**
 * Premium Icon Sizes
 * Consistent sizing for visual hierarchy
 */
export const iconSizes = {
  xs: 12,   // Tiny icons
  sm: 16,   // Small icons
  md: 20,   // Standard icons
  lg: 24,   // Large icons
  xl: 28,   // Extra large icons
  xxl: 32,  // Hero icons
  xxxl: 40, // Massive icons
};

/**
 * Get premium icon name
 * @param {string} iconKey - Key from premiumIcons
 * @param {boolean} outline - Whether to use outline version
 * @returns {string} - Ionicon name
 */
export const getPremiumIcon = (iconKey, outline = false) => {
  const baseIcon = premiumIcons[iconKey];
  if (!baseIcon) return iconKey; // Fallback to original
  
  if (outline && premiumIcons[`${iconKey}Outline`]) {
    return premiumIcons[`${iconKey}Outline`];
  }
  
  return baseIcon;
};

/**
 * Premium Icon Component Props
 * Standardized props for consistent usage
 */
export const getIconProps = (size = 'md', color = '#FFFFFF') => ({
  size: iconSizes[size] || iconSizes.md,
  color,
});