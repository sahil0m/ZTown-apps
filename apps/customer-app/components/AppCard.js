import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';

export const AppCard = ({
  children,
  style,
  padding = 'md', // 'none' | 'sm' | 'md' | 'lg'
  variant = 'default', // 'default' | 'elevated' | 'outlined'
  onPress,
  ...props
}) => {
  const { isDark } = useThemeStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;

  const getPadding = () => {
    if (padding === 'none') return 0;
    if (padding === 'sm') return spacing.md;
    if (padding === 'lg') return spacing.xl;
    return spacing.lg;
  };

  const getCardStyle = () => {
    const baseStyle = {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      padding: getPadding(),
    };

    if (variant === 'elevated') {
      return [
        baseStyle,
        Platform.select({
          web: webShadows.lg,
          default: shadows.lg,
        }),
      ];
    }
    if (variant === 'outlined') {
      return [
        baseStyle,
        {
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: colors.border,
        },
      ];
    }
    return [
      baseStyle,
      {
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.borderLight,
      },
    ];
  };

  if (onPress) {
    const TouchableOpacity = require('react-native').TouchableOpacity;
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[getCardStyle(), style]}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[getCardStyle(), style]} {...props}>
      {children}
    </View>
  );
};

