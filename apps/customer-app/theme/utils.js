import { Platform } from 'react-native';
import { shadows, webShadows } from './spacing';

/**
 * Premium Shadow Utility
 * Automatically applies correct shadow for platform
 */
export const getPremiumShadow = (size = 'md') => {
  if (Platform.OS === 'web') {
    return webShadows[size] || webShadows.md;
  }
  return shadows[size] || shadows.md;
};

/**
 * Premium Platform Styles
 * Apply different styles based on platform
 */
export const platformStyles = (webStyle, nativeStyle) => {
  return Platform.select({
    web: webStyle,
    default: nativeStyle,
  });
};

/**
 * Premium Responsive Dimensions
 * Get responsive values based on screen size
 */
export const getResponsiveValue = (small, medium, large, screenWidth) => {
  if (screenWidth < 375) return small;
  if (screenWidth < 768) return medium;
  return large;
};

/**
 * Premium Color with Opacity
 * Add opacity to any color
 */
export const withOpacity = (color, opacity) => {
  if (color.includes('rgba')) return color;
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0');
    return `#${hex}${alpha}`;
  }
  return `${color}${Math.round(opacity * 100)}`;
};

/**
 * Premium Gradient Colors
 * Generate gradient color arrays
 */
export const getPremiumGradient = (color1, color2, opacity1 = 1, opacity2 = 1) => {
  return [
    withOpacity(color1, opacity1),
    withOpacity(color2, opacity2),
  ];
};

/**
 * Premium Animation Timing
 * Consistent animation durations
 */
export const animationTiming = {
  fast: 200,
  normal: 300,
  slow: 500,
  verySlow: 800,
};

/**
 * Premium Haptic Feedback
 * Consistent haptic patterns (for future implementation)
 */
export const hapticPatterns = {
  light: 'light',
  medium: 'medium',
  heavy: 'heavy',
  success: 'success',
  warning: 'warning',
  error: 'error',
};