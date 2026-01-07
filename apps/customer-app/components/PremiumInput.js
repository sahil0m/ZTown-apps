import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { darkColors, typography, getPremiumShadow } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

/**
 * Premium Input Component
 * Luxury input field with floating labels and animations
 */
export const PremiumInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  onFocus,
  onBlur,
  leftIcon,
  rightIcon,
  onRightIconPress,
  secureTextEntry = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  error,
  disabled = false,
  style,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  const labelPosition = useSharedValue(value ? 1 : 0);
  const borderColor = useSharedValue(0);

  const animatedLabelStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: withTiming(labelPosition.value ? -24 : 0, { duration: 200 }),
      },
      {
        scale: withTiming(labelPosition.value ? 0.85 : 1, { duration: 200 }),
      },
    ],
  }));

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: withTiming(
      borderColor.value === 1
        ? colors.secondary
        : borderColor.value === -1
          ? colors.error
          : colors.border,
      { duration: 200 }
    ),
  }));

  const handleFocus = (e) => {
    setIsFocused(true);
    labelPosition.value = 1;
    borderColor.value = error ? -1 : 1;
    onFocus?.(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (!value) {
      labelPosition.value = 0;
    }
    borderColor.value = error ? -1 : 0;
    onBlur?.(e);
  };

  const handleChangeText = (text) => {
    if (text && labelPosition.value === 0) {
      labelPosition.value = 1;
    } else if (!text && !isFocused) {
      labelPosition.value = 0;
    }
    onChangeText?.(text);
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const inputStyle = [
    styles.input,
    typography.bodyMedium,
    {
      color: colors.text,
      paddingLeft: leftIcon ? spacing.xxxl : spacing.lg,
      paddingRight: rightIcon || secureTextEntry ? spacing.xxxl : spacing.lg,
      paddingTop: label ? spacing.lg : spacing.md,
      paddingBottom: spacing.md,
      minHeight: multiline ? spacing.xxxl * 2 : spacing.xxxl,
      textAlignVertical: multiline ? 'top' : 'center',
    },
  ];

  return (
    <View style={[styles.container, style]}>
      <Animated.View style={[styles.inputContainer, animatedBorderStyle, getPremiumShadow('sm'), { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {/* Floating Label */}
        {label && (
          <Animated.View style={[styles.labelContainer, animatedLabelStyle, { backgroundColor: colors.surface }]}>
            <Text
              style={[
                styles.label,
                typography.labelMedium,
                {
                  color: isFocused
                    ? error
                      ? colors.error
                      : colors.secondary
                    : colors.textSecondary,
                },
              ]}
            >
              {label}
            </Text>
          </Animated.View>
        )}

        {/* Left Icon */}
        {leftIcon && (
          <View style={styles.leftIconContainer}>
            <Ionicons
              name={leftIcon}
              size={20}
              color={isFocused ? colors.secondary : colors.textSecondary}
            />
          </View>
        )}

        {/* Input Field */}
        <TextInput
          style={inputStyle}
          placeholder={!label ? placeholder : ''}
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={handleChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={!disabled}
          selectionColor={colors.secondary}
        />

        {/* Right Icon */}
        {(rightIcon || secureTextEntry) && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={secureTextEntry ? togglePasswordVisibility : onRightIconPress}
            activeOpacity={0.7}
          >
            <Ionicons
              name={
                secureTextEntry
                  ? isPasswordVisible
                    ? 'eye-off'
                    : 'eye'
                  : rightIcon
              }
              size={20}
              color={isFocused ? colors.secondary : colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </Animated.View>

      {/* Error Message */}
      {error && (
        <Text style={[styles.errorText, typography.caption, { color: colors.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

/**
 * Premium Search Input
 * Specialized search input with premium styling
 */
export const PremiumSearchInput = ({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Search...',
  style,
}) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <View style={[styles.searchContainer, getPremiumShadow('md'), style, { backgroundColor: colors.surface }]}>
      <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
      <TextInput
        style={[styles.searchInput, typography.bodyMedium, { color: colors.text }]}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        selectionColor={colors.secondary}
      />
      {value ? (
        <TouchableOpacity onPress={() => onChangeText('')} style={styles.clearButton}>
          <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  inputContainer: {
    position: 'relative',
    // backgroundColor: darkColors.surface, // Moved to dynamic style
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    // borderColor: darkColors.border, // Moved to dynamic style
  },
  labelContainer: {
    position: 'absolute',
    left: spacing.lg,
    top: spacing.md,
    zIndex: 1,
    // backgroundColor: darkColors.surface, // Moved to dynamic style
    paddingHorizontal: spacing.xs,
  },
  label: {
    // Typography handled by component
  },
  input: {
    backgroundColor: 'transparent',
    borderRadius: borderRadius.lg,
  },
  leftIconContainer: {
    position: 'absolute',
    left: spacing.md,
    top: '50%',
    transform: [{ translateY: -10 }],
    zIndex: 1,
  },
  rightIconContainer: {
    position: 'absolute',
    right: spacing.md,
    top: '50%',
    transform: [{ translateY: -10 }],
    zIndex: 1,
    padding: spacing.xs,
  },
  errorText: {
    marginTop: spacing.xs,
    marginLeft: spacing.sm,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: darkColors.surface, // Moved to dynamic style
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  searchIcon: {
    // Icon styling handled inline
  },
  searchInput: {
    flex: 1,
    // Typography handled by component
  },
  clearButton: {
    padding: spacing.xs,
  },
});