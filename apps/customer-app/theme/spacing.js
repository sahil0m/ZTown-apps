/**
 * Premium Luxury Spacing System
 * Based on strict 8px grid with golden ratio proportions
 */
export const spacing = {
  xs: 4,     // 0.5x base unit - tight spacing
  sm: 8,     // 1x base unit - standard gap
  md: 16,    // 2x base unit - comfortable spacing
  lg: 24,    // 3x base unit - section padding
  xl: 32,    // 4x base unit - section spacing
  xxl: 48,   // 6x base unit - major spacing
  xxxl: 64,  // 8x base unit - hero spacing
  
  // Premium specific spacing
  micro: 2,   // Hairline spacing
  tiny: 6,    // Between micro and xs
  huge: 80,   // Extra large spacing
  massive: 120, // Maximum spacing
};

/**
 * Premium Border Radius System
 * Consistent rounded corners for depth and polish
 */
export const borderRadius = {
  xs: 6,    // Small elements
  sm: 8,    // Buttons, chips
  md: 12,   // Cards, inputs
  lg: 16,   // Large cards
  xl: 20,   // Hero sections
  xxl: 24,  // Modals, sheets
  full: 9999,
};

/**
 * Premium Typography Scale
 * Clear hierarchy with consistent weights and spacing
 */
export const typography = {
  // Headings - Bold, impactful
  h1: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 26,
    letterSpacing: -0.1,
  },
  // Body - Readable, balanced
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    letterSpacing: 0,
  },
  // Caption - Subtle, secondary
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  // Labels - Medium weight, clear
  label: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelSmall: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
    letterSpacing: 0.1,
  },
};

/**
 * Premium Shadow System
 * Layered depth for visual hierarchy
 */
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.20,
    shadowRadius: 24,
    elevation: 12,
  },
};

/**
 * Premium Web Shadow System
 * Soft, layered shadows for depth
 */
export const webShadows = {
  sm: {
    boxShadow: '0 2px 4px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
  },
  md: {
    boxShadow: '0 4px 8px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)',
  },
  lg: {
    boxShadow: '0 8px 16px rgba(0,0,0,0.16), 0 4px 8px rgba(0,0,0,0.12)',
  },
  xl: {
    boxShadow: '0 12px 24px rgba(0,0,0,0.20), 0 6px 12px rgba(0,0,0,0.16)',
  },
};

