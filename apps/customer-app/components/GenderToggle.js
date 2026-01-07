import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors, typography, getPremiumShadow } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const GenderToggle = ({ selectedGender = 'men', onGenderChange, style }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const scale = useSharedValue(1);

  const handlePress = (gender) => {
    if (gender !== selectedGender) {
      scale.value = withSpring(0.96, { damping: 12 }, () => {
        scale.value = withSpring(1);
        onGenderChange?.(gender);
      });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle, style]}>
      <View style={[styles.toggleContainer, { backgroundColor: colors.surface }]}>
        <AnimatedTouchable
          activeOpacity={0.9}
          onPress={() => handlePress('men')}
          style={styles.toggleButton}
        >
          {selectedGender === 'men' ? (
            <LinearGradient
              colors={[colors.secondary, colors.accent]}
              style={styles.activeButton}
            >
              <Text style={[styles.buttonText, typography.labelMedium, { color: colors.background }]}>
                MAN
              </Text>
            </LinearGradient>
          ) : (
            <View style={styles.inactiveButton}>
              <Text style={[styles.buttonText, typography.labelMedium, { color: colors.textSecondary }]}>
                MAN
              </Text>
            </View>
          )}
        </AnimatedTouchable>
        
        <AnimatedTouchable
          activeOpacity={0.9}
          onPress={() => handlePress('women')}
          style={styles.toggleButton}
        >
          {selectedGender === 'women' ? (
            <LinearGradient
              colors={[colors.secondary, colors.accent]}
              style={styles.activeButton}
            >
              <Text style={[styles.buttonText, typography.labelMedium, { color: colors.background }]}>
                WOMAN
              </Text>
            </LinearGradient>
          ) : (
            <View style={styles.inactiveButton}>
              <Text style={[styles.buttonText, typography.labelMedium, { color: colors.textSecondary }]}>
                WOMAN
              </Text>
            </View>
          )}
        </AnimatedTouchable>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  toggleContainer: {
    flexDirection: 'row',
    borderRadius: borderRadius.xl,
    padding: spacing.xs,
    gap: spacing.xs,
    ...getPremiumShadow('md'),
  },
  toggleButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  activeButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    ...getPremiumShadow('sm'),
  },
  inactiveButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonText: {
    // Typography handled by component
  },
});


