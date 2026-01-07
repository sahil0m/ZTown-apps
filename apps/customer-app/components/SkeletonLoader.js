import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { borderRadius } from '../theme/spacing';

export const SkeletonLoader = ({ width, height, borderRadius: radius, style }) => {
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
        styles.skeleton,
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

export const ProductCardSkeleton = () => (
  <View style={styles.cardContainer}>
    <SkeletonLoader height={180} borderRadius={12} />
    <View style={styles.cardContent}>
      <SkeletonLoader height={14} width="60%" style={{ marginBottom: 8 }} />
      <SkeletonLoader height={16} width="80%" style={{ marginBottom: 8 }} />
      <SkeletonLoader height={12} width="40%" style={{ marginBottom: 12 }} />
      <SkeletonLoader height={20} width="50%" />
    </View>
  </View>
);

const styles = StyleSheet.create({
  skeleton: {
    overflow: 'hidden',
  },
  cardContainer: {
    marginBottom: 16,
  },
  cardContent: {
    padding: 12,
  },
});

