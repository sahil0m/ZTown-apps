import { Platform } from 'react-native';

/**
 * Premium Typography System
 * Luxury font hierarchy with perfect spacing and weights
 */

/**
 * Premium Font Weights
 * Using system fonts with luxury feel
 */
export const fontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  heavy: '800',
  black: '900',
};

/**
 * Premium Font Families
 * System fonts optimized for luxury experience
 */
export const fontFamilies = {
  // iOS System Fonts (Premium feel)
  primary: Platform.select({
    ios: 'SF Pro Display',
    android: 'Roboto',
    web: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  }),
  
  // Secondary font for body text
  secondary: Platform.select({
    ios: 'SF Pro Text',
    android: 'Roboto',
    web: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  }),
  
  // Monospace for codes/numbers
  mono: Platform.select({
    ios: 'SF Mono',
    android: 'Roboto Mono',
    web: 'SF Mono, Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace',
  }),
};

/**
 * Premium Typography Scale
 * Luxury hierarchy with golden ratio proportions
 */
export const typography = {
  // Display - Hero text, maximum impact
  displayLarge: {
    fontFamily: fontFamilies.primary,
    fontSize: 40,
    fontWeight: fontWeights.black,
    lineHeight: 48,
    letterSpacing: -1.2,
  },
  displayMedium: {
    fontFamily: fontFamilies.primary,
    fontSize: 32,
    fontWeight: fontWeights.heavy,
    lineHeight: 40,
    letterSpacing: -0.8,
  },
  displaySmall: {
    fontFamily: fontFamilies.primary,
    fontSize: 28,
    fontWeight: fontWeights.bold,
    lineHeight: 36,
    letterSpacing: -0.6,
  },
  
  // Headlines - Section headers, important text
  headlineLarge: {
    fontFamily: fontFamilies.primary,
    fontSize: 24,
    fontWeight: fontWeights.bold,
    lineHeight: 32,
    letterSpacing: -0.4,
  },
  headlineMedium: {
    fontFamily: fontFamilies.primary,
    fontSize: 20,
    fontWeight: fontWeights.semibold,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  headlineSmall: {
    fontFamily: fontFamilies.primary,
    fontSize: 18,
    fontWeight: fontWeights.semibold,
    lineHeight: 26,
    letterSpacing: -0.1,
  },
  
  // Titles - Card titles, navigation
  titleLarge: {
    fontFamily: fontFamilies.primary,
    fontSize: 16,
    fontWeight: fontWeights.semibold,
    lineHeight: 24,
    letterSpacing: 0,
  },
  titleMedium: {
    fontFamily: fontFamilies.primary,
    fontSize: 14,
    fontWeight: fontWeights.semibold,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  titleSmall: {
    fontFamily: fontFamilies.primary,
    fontSize: 12,
    fontWeight: fontWeights.semibold,
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  
  // Body - Main content text
  bodyLarge: {
    fontFamily: fontFamilies.secondary,
    fontSize: 16,
    fontWeight: fontWeights.regular,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyMedium: {
    fontFamily: fontFamilies.secondary,
    fontSize: 14,
    fontWeight: fontWeights.regular,
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodySmall: {
    fontFamily: fontFamilies.secondary,
    fontSize: 12,
    fontWeight: fontWeights.regular,
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  
  // Labels - Buttons, form labels
  labelLarge: {
    fontFamily: fontFamilies.primary,
    fontSize: 16,
    fontWeight: fontWeights.semibold,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontFamily: fontFamilies.primary,
    fontSize: 14,
    fontWeight: fontWeights.medium,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelSmall: {
    fontFamily: fontFamilies.primary,
    fontSize: 12,
    fontWeight: fontWeights.medium,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  
  // Caption - Secondary information
  caption: {
    fontFamily: fontFamilies.secondary,
    fontSize: 11,
    fontWeight: fontWeights.regular,
    lineHeight: 14,
    letterSpacing: 0.2,
  },
  
  // Overline - Small labels, categories
  overline: {
    fontFamily: fontFamilies.primary,
    fontSize: 10,
    fontWeight: fontWeights.bold,
    lineHeight: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
};

/**
 * Premium Text Styles
 * Pre-configured styles for common use cases
 */
export const textStyles = {
  // Hero text
  hero: {
    ...typography.displayLarge,
    textAlign: 'center',
  },
  
  // Section headers
  sectionTitle: {
    ...typography.headlineMedium,
    marginBottom: 4,
  },
  sectionSubtitle: {
    ...typography.bodyMedium,
    opacity: 0.7,
  },
  
  // Product text
  productTitle: {
    ...typography.titleMedium,
    fontWeight: fontWeights.semibold,
  },
  productBrand: {
    ...typography.labelSmall,
    textTransform: 'uppercase',
  },
  productPrice: {
    ...typography.titleLarge,
    fontWeight: fontWeights.bold,
  },
  
  // Button text
  buttonPrimary: {
    ...typography.labelMedium,
    fontWeight: fontWeights.semibold,
  },
  buttonSecondary: {
    ...typography.labelMedium,
    fontWeight: fontWeights.medium,
  },
  
  // Navigation text
  tabLabel: {
    ...typography.labelSmall,
    fontWeight: fontWeights.semibold,
  },
  
  // Form text
  inputLabel: {
    ...typography.labelMedium,
  },
  inputText: {
    ...typography.bodyMedium,
  },
  inputPlaceholder: {
    ...typography.bodyMedium,
    opacity: 0.5,
  },
};

/**
 * Get text style with color
 * @param {string} styleKey - Key from textStyles
 * @param {string} color - Text color
 * @returns {object} - Complete text style
 */
export const getTextStyle = (styleKey, color = '#FFFFFF') => ({
  ...textStyles[styleKey],
  color,
});