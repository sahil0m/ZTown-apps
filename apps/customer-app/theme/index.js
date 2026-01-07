import { extendTheme } from 'native-base';
import { Platform } from 'react-native';
import { typography, textStyles, fontFamilies } from './typography';
import { premiumIcons, iconSizes } from './icons';

export const theme = extendTheme({
  colors: {
    primary: {
      50: '#E8F5E9',
      100: '#C8E6C9',
      200: '#A5D6A7',
      300: '#81C784',
      400: '#66BB6A',
      500: '#00C853',
      600: '#43A047',
      700: '#388E3C',
      800: '#2E7D32',
      900: '#1B5E20',
    },
    secondary: {
      50: '#FFF8E1',
      100: '#FFECB3',
      200: '#FFE082',
      300: '#FFD54F',
      400: '#FFCA28',
      500: '#FFC300',
      600: '#FFB300',
      700: '#FFA000',
      800: '#FF8F00',
      900: '#FF6F00',
    },
  },
  config: {
    initialColorMode: 'light',
    useSystemColorMode: true,
  },
  fontConfig: {
    Inter: {
      400: { normal: 'Inter-Regular' },
      500: { normal: 'Inter-Medium' },
      600: { normal: 'Inter-SemiBold' },
      700: { normal: 'Inter-Bold' },
    },
    Poppins: {
      400: { normal: 'Poppins-Regular' },
      500: { normal: 'Poppins-Medium' },
      600: { normal: 'Poppins-SemiBold' },
      700: { normal: 'Poppins-Bold' },
    },
  },
  fonts: {
    heading: 'Poppins',
    body: 'Inter',
    mono: 'Inter',
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: 'primary',
        _text: {
          fontWeight: '600',
        },
      },
    },
    Input: {
      defaultProps: {
        borderRadius: 'lg',
      },
    },
  },
});

export const lightColors = {
  primary: '#00C853',
  secondary: '#FFC300',
  background: '#F9FAFB',
  surface: '#FFFFFF',
  surfaceSecondary: '#F5F5F5',
  text: '#111827',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  error: '#EF4444',
  success: '#00C853',
  warning: '#F59E0B',
  info: '#3B82F6',
  card: '#FFFFFF',
  shadow: 'rgba(0,0,0,0.05)',
  overlay: 'rgba(0,0,0,0.4)',
};

export const darkColors = {
  // Premium Luxury Palette
  primary: '#FFFFFF', // Pure white for premium feel
  primaryLight: '#F8FAFC',
  primaryDark: '#E2E8F0',
  secondary: '#D4AF37', // Luxury gold accent
  accent: '#C9A96E', // Champagne gold
  tertiary: '#B8860B', // Dark gold
  
  // Premium Dark Foundation
  background: '#0A0A0A', // Deep black for luxury
  backgroundSecondary: '#141414', // Rich dark grey
  surface: '#1C1C1E', // Premium surface (iOS inspired)
  surfaceSecondary: '#2C2C2E', // Elevated surface
  surfaceElevated: '#3A3A3C', // Highest elevation
  
  // Premium Text Hierarchy
  text: '#FFFFFF', // Pure white text
  textPrimary: '#FFFFFF',
  textSecondary: '#EBEBF5', // iOS secondary text
  textTertiary: '#EBEBF599', // 60% opacity
  textMuted: '#8E8E93', // iOS tertiary text
  
  // Premium Borders & Dividers
  border: '#38383A', // iOS separator
  borderLight: '#48484A',
  separator: '#38383A',
  
  // Premium Status Colors
  error: '#FF453A', // iOS red
  success: '#32D74B', // iOS green
  warning: '#FF9F0A', // iOS orange
  info: '#007AFF', // iOS blue
  
  // Premium Cards & Surfaces
  card: '#1C1C1E',
  cardElevated: '#2C2C2E',
  cardPremium: '#3A3A3C',
  
  // Premium Shadows & Effects
  shadow: 'rgba(0,0,0,0.8)',
  shadowLight: 'rgba(0,0,0,0.4)',
  overlay: 'rgba(0, 0, 0, 0.85)',
  
  // Premium Glassmorphism
  glass: 'rgba(28, 28, 30, 0.85)',
  glassBorder: 'rgba(255, 255, 255, 0.08)',
  glassHighlight: 'rgba(255, 255, 255, 0.05)',
};

// Export premium design systems
export { typography, textStyles, fontFamilies, premiumIcons, iconSizes };
export { getPremiumShadow, platformStyles, withOpacity, animationTiming } from './utils';
