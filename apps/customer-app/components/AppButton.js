import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

export const AppButton = ({
  title,
  onPress,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const { isDark } = useThemeStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;

  const getButtonStyle = () => {
    const baseStyle = {
      minHeight: size === 'lg' ? 52 : size === 'md' ? 48 : 40,
      paddingHorizontal: size === 'lg' ? spacing.xl : size === 'md' ? spacing.lg : spacing.md,
      borderRadius: borderRadius.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
    };

    if (variant === 'primary') {
      return [baseStyle, disabled && styles.disabled];
    }
    if (variant === 'secondary') {
      return [
        baseStyle,
        { backgroundColor: colors.surfaceSecondary, borderWidth: 1, borderColor: colors.border },
        disabled && styles.disabled,
      ];
    }
    if (variant === 'outline') {
      return [
        baseStyle,
        { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary },
        disabled && { opacity: 0.5 },
      ];
    }
    if (variant === 'ghost') {
      return [baseStyle, { backgroundColor: 'transparent' }, disabled && styles.disabled];
    }
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = {
      fontSize: size === 'lg' ? 16 : size === 'md' ? 15 : 14,
      fontWeight: '600',
      letterSpacing: 0,
      lineHeight: size === 'lg' ? 22 : size === 'md' ? 20 : 18,
    };

    if (variant === 'primary') {
      return [baseStyle, { color: isDark ? colors.background : '#FFFFFF' }];
    }
    if (variant === 'outline') {
      return [baseStyle, { color: colors.primary }];
    }
    return [baseStyle, { color: colors.textPrimary }];
  };

  const ButtonContent = () => (
    <>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? (isDark ? colors.background : '#FFFFFF') : colors.primary}
        />
      ) : (
        <>
          {leftIcon && leftIcon}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
          {rightIcon && rightIcon}
        </>
      )}
    </>
  );

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          { width: fullWidth ? '100%' : 'auto' },
          style,
        ]}
      >
        <LinearGradient
          colors={disabled ? [colors.textMuted, colors.textMuted] : [colors.primary, colors.primary + 'DD']}
          style={[getButtonStyle(), style]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <ButtonContent />
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      disabled={disabled || loading}
      style={[getButtonStyle(), { width: fullWidth ? '100%' : 'auto' }, style]}
    >
      <ButtonContent />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
});

