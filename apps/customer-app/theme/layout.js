import { Dimensions, Platform } from 'react-native';
import { spacing } from './spacing';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Premium Layout System
 * Professional grid system like Blinkit/Knot with perfect alignment
 */

// Base measurements for professional alignment
export const CONTAINER_PADDING = spacing.lg; // 24px
export const CARD_GAP = spacing.md; // 16px
export const SECTION_GAP = spacing.lg; // 24px - Reduced from 48px for tighter professional spacing

// Available content width after padding
export const CONTENT_WIDTH = SCREEN_WIDTH - (CONTAINER_PADDING * 2);

// Maximum width to prevent overflow
export const MAX_CONTENT_WIDTH = Math.min(CONTENT_WIDTH, 428 - (CONTAINER_PADDING * 2)); // Constrain to app width

/**
 * Premium Card Dimensions
 * Consistent sizing across all components
 */
export const cardDimensions = {
  // Category cards - 2x4 grid (8 total)
  category: {
    width: Math.min((CONTENT_WIDTH - CARD_GAP * 3) / 4, 85), // 4 cards per row, max 85px
    height: Math.min((CONTENT_WIDTH - CARD_GAP * 3) / 4 * 1.2, 102), // 1.2 aspect ratio, max 102px
    borderRadius: 16,
  },
  
  // Brand cards - horizontal scroll
  brand: {
    width: 100, // Reduced to fit better
    height: 65,
    borderRadius: 12,
  },
  
  // Product cards - 2 per row
  product: {
    width: Math.min((CONTENT_WIDTH - CARD_GAP) / 2, 180), // Max 180px width
    height: Math.min((CONTENT_WIDTH - CARD_GAP) / 2 * 1.4, 252), // 1.4 aspect ratio, max 252px
    borderRadius: 16,
  },
  
  // Hero banner
  hero: {
    width: Math.min(CONTENT_WIDTH, 380), // Max 380px width
    height: Math.min(SCREEN_WIDTH * 0.45, 170), // 45% of screen width, max 170px
    borderRadius: 20,
  },
  
  // Offer cards - horizontal scroll
  offer: {
    width: Math.min(CONTENT_WIDTH * 0.85, 320), // 85% of content width, max 320px
    height: 90, // Reduced height
    borderRadius: 16,
  },
  
  // Shop cards - horizontal scroll
  shop: {
    width: 140, // Reduced to fit better
    height: 110,
    borderRadius: 16,
  },
};

/**
 * Premium Grid System
 * Professional alignment helpers
 */
export const gridSystem = {
  // 2-column grid for products
  twoColumn: {
    itemWidth: (CONTENT_WIDTH - CARD_GAP) / 2,
    gap: CARD_GAP,
  },
  
  // 3-column grid for small items
  threeColumn: {
    itemWidth: (CONTENT_WIDTH - CARD_GAP * 2) / 3,
    gap: CARD_GAP,
  },
  
  // 4-column grid for categories
  fourColumn: {
    itemWidth: (CONTENT_WIDTH - CARD_GAP * 3) / 4,
    gap: CARD_GAP,
  },
};

/**
 * Premium Section Layout
 * Consistent section spacing and structure - Professional tight spacing
 */
export const sectionLayout = {
  // Standard section with title
  standard: {
    marginBottom: SECTION_GAP,
    paddingHorizontal: CONTAINER_PADDING,
  },
  
  // Full-width section (carousels)
  fullWidth: {
    marginBottom: spacing.md, // Reduced from SECTION_GAP for tighter spacing
    paddingHorizontal: 0,
  },
  
  // Compact section (less spacing)
  compact: {
    marginBottom: spacing.sm,
    paddingHorizontal: CONTAINER_PADDING,
  },
  
  // Tight section (minimal spacing)
  tight: {
    marginBottom: spacing.xs,
    paddingHorizontal: CONTAINER_PADDING,
  },
};

/**
 * Premium Typography Scale for Cards
 * Consistent text sizing across components
 */
export const cardTypography = {
  // Category cards
  categoryLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    lineHeight: 12,
  },
  categoryTitle: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: -0.1,
    lineHeight: 16,
  },
  
  // Brand cards
  brandName: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 14,
  },
  
  // Product cards
  productBrand: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    lineHeight: 12,
    textTransform: 'uppercase',
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: -0.1,
    lineHeight: 18,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
    lineHeight: 20,
  },
  
  // Section titles
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 26,
  },
  sectionSubtitle: {
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 18,
    opacity: 0.7,
  },
};

/**
 * Premium Animation Presets
 * Consistent animations across components
 */
export const animationPresets = {
  // Card entrance animations
  cardEntrance: {
    duration: 400,
    delay: 100,
    damping: 15,
  },
  
  // Carousel scroll animations
  carouselScroll: {
    duration: 300,
    damping: 12,
  },
  
  // Button press animations
  buttonPress: {
    scaleDown: 0.96,
    scaleUp: 1,
    duration: 150,
    damping: 10,
  },
  
  // Section reveal animations
  sectionReveal: {
    duration: 600,
    delay: 200,
    damping: 18,
  },
};

/**
 * Premium Shadow Presets
 * Consistent depth across components
 */
export const shadowPresets = {
  // Card shadows
  card: {
    web: '0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1)',
    native: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 6,
    },
  },
  
  // Elevated cards (active states)
  cardElevated: {
    web: '0 8px 24px rgba(0, 0, 0, 0.2), 0 4px 8px rgba(0, 0, 0, 0.15)',
    native: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 24,
      elevation: 10,
    },
  },
  
  // Floating elements
  floating: {
    web: '0 12px 32px rgba(0, 0, 0, 0.25), 0 6px 12px rgba(0, 0, 0, 0.2)',
    native: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.25,
      shadowRadius: 32,
      elevation: 15,
    },
  },
};

/**
 * Get platform-specific shadow
 */
export const getPlatformShadow = (preset = 'card') => {
  const shadow = shadowPresets[preset] || shadowPresets.card;
  return Platform.select({
    web: { boxShadow: shadow.web },
    default: shadow.native,
  });
};

/**
 * Premium Responsive Breakpoints
 */
export const breakpoints = {
  small: 375,
  medium: 428,
  large: 768,
  xlarge: 1024,
};

/**
 * Get responsive value based on screen width
 */
export const getResponsiveValue = (values) => {
  const { small, medium, large, xlarge } = values;
  
  if (SCREEN_WIDTH >= breakpoints.xlarge) return xlarge || large || medium || small;
  if (SCREEN_WIDTH >= breakpoints.large) return large || medium || small;
  if (SCREEN_WIDTH >= breakpoints.medium) return medium || small;
  return small;
};