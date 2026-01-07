import React from 'react';
import { Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { darkColors, typography, getPremiumShadow } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

/**
 * Premium Button Component
 * Luxury button with gradients, animations, and multiple variants
 */
export const PremiumButton = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const scale = useSharedValue(1);
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  const variants = {
    primary: {
      gradient: [colors.secondary, colors.accent || colors.tertiary || colors.secondary],
      textColor: isDark ? colors.background : '#000000',
      borderColor: 'transparent',
    },
    secondary: {
      gradient: [colors.surface, colors.surfaceSecondary],
      textColor: colors.text,
      borderColor: colors.border,
    },
    outline: {
      gradient: ['transparent', 'transparent'],
      textColor: colors.secondary,
      borderColor: colors.secondary,
    },
    ghost: {
      gradient: ['transparent', 'transparent'],
      textColor: colors.textSecondary,
      borderColor: 'transparent',
    },
  };

  const sizes = {
    small: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      minHeight: 36,
      fontSize: 12,
    },
    medium: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      minHeight: 48,
      fontSize: 14,
    },
    large: {
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xl,
      minHeight: 56,
      fontSize: 16,
    },
  };

  const currentVariant = variants[variant] || variants.primary;
  const currentSize = sizes[size] || sizes.medium;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(0.96, { damping: 15 });
    }
  };

  const handlePressOut = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(1, { damping: 15 });
    }
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      scale.value = withSequence(
        withSpring(0.94, { damping: 10 }),
        withSpring(1, { damping: 10 })
      );
      onPress?.();
    }
  };

  const buttonStyle = [
    styles.button,
    {
      minHeight: currentSize.minHeight,
      paddingVertical: currentSize.paddingVertical,
      paddingHorizontal: currentSize.paddingHorizontal,
      borderColor: currentVariant.borderColor,
      borderWidth: variant === 'outline' ? 2 : 0,
      width: fullWidth ? '100%' : 'auto',
      opacity: disabled ? 0.5 : 1,
    },
    variant !== 'ghost' && getPremiumShadow('sm'),
    style,
  ];

  const textStyles = [
    styles.text,
    typography.labelMedium,
    {
      color: currentVariant.textColor,
      fontSize: currentSize.fontSize,
    },
    textStyle,
  ];

  return (
    <AnimatedTouchable
      activeOpacity={1}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[animatedStyle]}
    >
      <LinearGradient
        colors={currentVariant.gradient}
        style={buttonStyle}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={currentVariant.textColor}
          />
        ) : (
          <>
            {leftIcon && (
              <Ionicons
                name={leftIcon}
                size={currentSize.fontSize + 2}
                color={currentVariant.textColor}
                style={styles.leftIcon}
              />
            )}
            <Text style={textStyles}>{title}</Text>
            {rightIcon && (
              <Ionicons
                name={rightIcon}
                size={currentSize.fontSize + 2}
                color={currentVariant.textColor}
                style={styles.rightIcon}
              />
            )}
          </>
        )}
      </LinearGradient>
    </AnimatedTouchable>
  );
};

/**
 * Premium Icon Button
 * Circular button with icon only
 */
export const PremiumIconButton = ({
  icon,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
}) => {
  const scale = useSharedValue(1);
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  const variants = {
    primary: {
      gradient: [colors.secondary, colors.accent || colors.tertiary || colors.secondary],
      iconColor: isDark ? colors.background : '#000000',
    },
    secondary: {
      gradient: [colors.surface, colors.surfaceSecondary],
      iconColor: colors.text,
    },
    ghost: {
      gradient: ['transparent', 'transparent'],
      iconColor: colors.textSecondary,
    },
  };

  const sizes = {
    small: { size: 36, iconSize: 16 },
    medium: { size: 48, iconSize: 20 },
    large: { size: 56, iconSize: 24 },
  };

  const currentVariant = variants[variant] || variants.primary;
  const currentSize = sizes[size] || sizes.medium;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled) {
      scale.value = withSpring(0.9, { damping: 15 });
    }
  };

  const handlePressOut = () => {
    if (!disabled) {
      scale.value = withSpring(1, { damping: 15 });
    }
  };

  const handlePress = () => {
    if (!disabled) {
      scale.value = withSequence(
        withSpring(0.85, { damping: 10 }),
        withSpring(1, { damping: 10 })
      );
      onPress?.();
    }
  };

  return (
    <AnimatedTouchable
      activeOpacity={1}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[animatedStyle, style]}
    >
      <LinearGradient
        colors={currentVariant.gradient}
        style={[
          styles.iconButton,
          {
            width: currentSize.size,
            height: currentSize.size,
            opacity: disabled ? 0.5 : 1,
          },
          getPremiumShadow('sm'),
        ]}
      >
        <Ionicons
          name={icon}
          size={currentSize.iconSize}
          color={currentVariant.iconColor}
        />
      </LinearGradient>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  text: {
    textAlign: 'center',
  },
  leftIcon: {
    marginRight: spacing.xs,
  },
  rightIcon: {
    marginLeft: spacing.xs,
  },
  iconButton: {
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});