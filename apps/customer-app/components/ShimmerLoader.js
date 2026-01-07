import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { borderRadius, spacing } from '../theme/spacing';

export const ShimmerLoader = ({ width, height, borderRadius: radius, style }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.7, { duration: 1000 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.shimmer,
        {
          width: width || '100%',
          height: height || 20,
          backgroundColor: colors.surfaceSecondary,
          borderRadius: radius || borderRadius.sm,
        },
        style,
        animatedStyle,
      ]}
    />
  );
};

export const ProductCardShimmer = () => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <ShimmerLoader height={180} borderRadius={12} style={styles.imageShimmer} />
      <View style={styles.content}>
        <ShimmerLoader height={14} width="60%" style={{ marginBottom: 8 }} />
        <ShimmerLoader height={16} width="80%" style={{ marginBottom: 8 }} />
        <ShimmerLoader height={12} width="40%" style={{ marginBottom: 12 }} />
        <ShimmerLoader height={20} width="50%" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shimmer: {
    overflow: 'hidden',
  },
  card: {
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  imageShimmer: {
    marginBottom: spacing.md,
  },
  content: {
    padding: spacing.md,
  },
});

