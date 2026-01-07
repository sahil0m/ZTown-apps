import { Dimensions } from 'react-native';
import { CONTAINER_PADDING, CARD_GAP } from './layout';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/**
 * Premium Image Constraint System
 * Ensures all images are properly sized and constrained within app view
 */

// Maximum app width to prevent overflow on larger screens
export const MAX_APP_WIDTH = 428;
export const EFFECTIVE_SCREEN_WIDTH = Math.min(SCREEN_WIDTH, MAX_APP_WIDTH);

// Content area calculations
export const CONTENT_WIDTH = EFFECTIVE_SCREEN_WIDTH - (CONTAINER_PADDING * 2);

/**
 * Image Size Constraints
 * Professional sizing for different image types
 */
export const imageConstraints = {
  // Hero banner images
  hero: {
    width: CONTENT_WIDTH,
    height: Math.min(CONTENT_WIDTH * 0.45, 170), // 45% aspect ratio, max 170px
    maxWidth: 380,
    aspectRatio: 2.24, // Professional banner ratio
  },
  
  // Category images (4 per row)
  category: {
    width: Math.min((CONTENT_WIDTH - CARD_GAP * 3) / 4, 85),
    height: Math.min((CONTENT_WIDTH - CARD_GAP * 3) / 4 * 1.2, 102),
    maxWidth: 85,
    aspectRatio: 0.83, // Slightly taller than square
  },
  
  // Product images (2 per row)
  product: {
    width: Math.min((CONTENT_WIDTH - CARD_GAP) / 2, 180),
    height: Math.min((CONTENT_WIDTH - CARD_GAP) / 2 * 1.4, 252),
    maxWidth: 180,
    aspectRatio: 0.71, // Portrait orientation
  },
  
  // Brand logo images
  brand: {
    width: 100,
    height: 65,
    maxWidth: 120,
    aspectRatio: 1.54, // Landscape orientation
  },
  
  // Shop images
  shop: {
    width: 140,
    height: 110,
    maxWidth: 160,
    aspectRatio: 1.27, // Slightly landscape
  },
  
  // Offer card images
  offer: {
    width: Math.min(CONTENT_WIDTH * 0.85, 320),
    height: 90,
    maxWidth: 320,
    aspectRatio: 3.56, // Wide banner format
  },
  
  // Avatar/Profile images
  avatar: {
    small: 32,
    medium: 40,
    large: 56,
    xlarge: 80,
  },
};

/**
 * Get constrained image dimensions
 * Ensures images never exceed app boundaries
 */
export const getConstrainedDimensions = (type, customWidth = null) => {
  const constraint = imageConstraints[type];
  if (!constraint) return { width: 100, height: 100 };
  
  const width = customWidth || constraint.width;
  const constrainedWidth = Math.min(width, constraint.maxWidth || width);
  const height = constraint.aspectRatio 
    ? constrainedWidth / constraint.aspectRatio 
    : constraint.height;
  
  return {
    width: constrainedWidth,
    height: Math.round(height),
  };
};

/**
 * Premium Image URL Generator
 * Generates optimized image URLs with proper constraints and quality
 */
export const generateOptimizedImageUrl = (baseUrl, type, options = {}) => {
  const { width, height } = getConstrainedDimensions(type, options.width);
  const quality = options.quality || 85;
  const format = options.format || 'webp';
  
  // For Unsplash URLs, add optimization parameters
  if (baseUrl.includes('unsplash.com')) {
    const params = new URLSearchParams({
      w: Math.round(width * 2), // 2x for retina displays
      h: Math.round(height * 2),
      fit: 'crop',
      crop: 'center',
      q: quality,
      fm: format,
      auto: 'format',
    });
    
    return `${baseUrl.split('?')[0]}?${params.toString()}`;
  }
  
  return baseUrl;
};

/**
 * Image Loading States
 * Consistent placeholder and loading states
 */
export const imageStates = {
  placeholder: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
  },
  loading: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    opacity: 0.7,
  },
  error: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
  },
};

/**
 * Responsive Image Breakpoints
 * Adjust image sizes based on screen size
 */
export const getResponsiveImageSize = (type, screenWidth = SCREEN_WIDTH) => {
  const baseConstraint = imageConstraints[type];
  if (!baseConstraint) return baseConstraint;
  
  // Scale factor based on screen width
  let scaleFactor = 1;
  
  if (screenWidth < 375) {
    scaleFactor = 0.9; // Smaller screens
  } else if (screenWidth > 414) {
    scaleFactor = 1.1; // Larger screens
  }
  
  return {
    ...baseConstraint,
    width: Math.round(baseConstraint.width * scaleFactor),
    height: Math.round(baseConstraint.height * scaleFactor),
  };
};

/**
 * Image Quality Presets
 * Different quality levels for different use cases
 */
export const imageQuality = {
  thumbnail: 60,   // Small images, fast loading
  standard: 80,    // Regular product images
  premium: 90,     // Hero images, featured content
  maximum: 95,     // Critical brand images
};