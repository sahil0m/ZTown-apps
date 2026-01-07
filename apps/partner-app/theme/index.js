import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

// zTown Brand Colors - Extracted from logo
export const brandColors = {
  primary: '#B4D455', // Lime green from logo
  primaryDark: '#9BC13D',
  primaryLight: '#C8E06F',
  accent: '#F5F5DC', // Cream white from logo "Z"
  gradientStart: '#C8D96F',
  gradientEnd: '#A8C850',
};

export const lightColors = {
  primary: brandColors.primary,
  primaryDark: brandColors.primaryDark,
  primaryLight: brandColors.primaryLight,
  accent: brandColors.accent,
  secondary: '#8BC34A',
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceVariant: '#F5F6F7',
  text: '#1A1D1F',
  textSecondary: '#6F767E',
  textTertiary: '#9A9FA5',
  border: '#EFEFEF',
  borderLight: '#F5F5F5',
  error: '#FF3B30',
  success: '#34C759',
  warning: '#FF9500',
  info: '#007AFF',
  card: '#FFFFFF',
  shadow: 'rgba(0,0,0,0.03)',
  shadowMedium: 'rgba(0,0,0,0.06)',
  shadowStrong: 'rgba(0,0,0,0.1)',
  overlay: 'rgba(0,0,0,0.4)',
  disabled: '#D1D5DB',
  placeholder: '#9CA3AF',
};

export const darkColors = {
  primary: brandColors.primary,
  primaryDark: brandColors.primaryDark,
  primaryLight: brandColors.primaryLight,
  accent: brandColors.accent,
  secondary: '#8BC34A',
  background: '#121212',
  surface: '#1E1E1E',
  surfaceVariant: '#2A2A2A',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textTertiary: '#808080',
  border: '#333333',
  borderLight: '#2A2A2A',
  error: '#EF5350',
  success: '#66BB6A',
  warning: '#FFA726',
  info: '#42A5F5',
  card: '#1E1E1E',
  shadow: 'rgba(0,0,0,0.3)',
  shadowMedium: 'rgba(0,0,0,0.4)',
  shadowStrong: 'rgba(0,0,0,0.5)',
  overlay: 'rgba(0,0,0,0.7)',
  disabled: '#616161',
  placeholder: '#757575',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 19,
    xxl: 22,
    xxxl: 28,
    display: 34,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.7,
  },
  letterSpacing: {
    tight: -0.4,
    normal: 0,
    wide: 0.3,
    wider: 0.6,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: lightColors.primary,
    secondary: lightColors.secondary,
    background: lightColors.background,
    surface: lightColors.surface,
    error: lightColors.error,
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onBackground: lightColors.text,
    onSurface: lightColors.text,
  },
  roundness: borderRadius.md,
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: darkColors.primary,
    secondary: darkColors.secondary,
    background: darkColors.background,
    surface: darkColors.surface,
    error: darkColors.error,
    onPrimary: '#1A1A1A',
    onSecondary: '#1A1A1A',
    onBackground: darkColors.text,
    onSurface: darkColors.text,
  },
  roundness: borderRadius.md,
};

