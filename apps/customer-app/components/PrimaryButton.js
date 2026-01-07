import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const PrimaryButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary', // 'primary' | 'outline' | 'ghost'
  size = 'lg', // 'sm' | 'md' | 'lg'
  fullWidth = true,
  style,
  textStyle,
  leftIcon,
  rightIcon,
}) => {
  const { isDark } = useThemeStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  const getButtonStyle = () => {
    const baseStyle = {
      minHeight: size === 'lg' ? 56 : size === 'md' ? 48 : 40,
      paddingHorizontal: size === 'lg' ? spacing.xl : size === 'md' ? spacing.lg : spacing.md,
      borderRadius: borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
    };

    if (variant === 'primary') {
      return [baseStyle];
    }
    if (variant === 'outline') {
      return [
        baseStyle,
        {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: colors.primary,
        },
      ];
    }
    if (variant === 'ghost') {
      return [baseStyle, { backgroundColor: 'transparent' }];
    }
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = {
      fontSize: size === 'lg' ? 16 : size === 'md' ? 15 : 14,
      fontWeight: '600',
      letterSpacing: 0.2,
    };

    if (variant === 'primary') {
      return [baseStyle, { color: isDark ? colors.background : '#FFFFFF' }];
    }
    return [baseStyle, { color: colors.primary }];
  };

  const ButtonContent = () => (
    <>
      {loading ? (
        <ActivityIndicator size="small" color={variant === 'primary' ? (isDark ? colors.background : '#FFFFFF') : colors.primary} />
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
      <AnimatedTouchable
        activeOpacity={1}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[
          { width: fullWidth ? '100%' : 'auto', opacity: disabled || loading ? 0.6 : 1 },
          style,
          animatedStyle,
        ]}
      >
        <LinearGradient
          colors={disabled ? [colors.textMuted, colors.textMuted] : [colors.primary, colors.primary + 'DD']}
          style={getButtonStyle()}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <ButtonContent />
        </LinearGradient>
      </AnimatedTouchable>
    );
  }

  return (
    <AnimatedTouchable
      activeOpacity={0.7}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        getButtonStyle(),
        { width: fullWidth ? '100%' : 'auto', opacity: disabled || loading ? 0.6 : 1 },
        style,
        animatedStyle,
      ]}
    >
      <ButtonContent />
    </AnimatedTouchable>
  );
};

