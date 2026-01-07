import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';

export const ShopCard = ({ shop, onPress }) => {
  const { isDark } = useThemeStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card }]}
    >
      <Image source={{ uri: shop.image }} style={[styles.image, { backgroundColor: colors.surfaceSecondary }]} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text }]}>{shop.name}</Text>
        <View style={styles.meta}>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color={colors.secondary} />
            <Text style={[styles.rating, { color: colors.text }]}>{shop.rating}</Text>
          </View>
          <Text style={[styles.distance, { color: colors.textSecondary }]}>• {shop.distance}</Text>
          <Text style={[styles.category, { color: colors.textSecondary }]}>• {shop.category}</Text>
        </View>
        <View style={[styles.deliveryContainer, { backgroundColor: colors.primary + '20' }]}>
          <Ionicons name="time-outline" size={14} color={colors.primaryLight} />
          <Text style={[styles.deliveryTime, { color: colors.primaryLight }]}>
            {shop.deliveryTime}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    width: 280,
    ...Platform.select({
      web: webShadows.md,
      default: shadows.md,
    }),
  },
  image: {
    width: '100%',
    height: 140,
    // backgroundColor: darkColors.surfaceSecondary, // Moved to dynamic style
  },
  content: {
    padding: spacing.md,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.xs,
    letterSpacing: -0.2,
    lineHeight: 22,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 195, 0, 0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  rating: {
    fontSize: 13,
    marginLeft: spacing.xs,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 18,
  },
  distance: {
    fontSize: 12,
    marginLeft: spacing.xs,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 16,
  },
  category: {
    fontSize: 12,
    marginLeft: spacing.xs,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 16,
  },
  deliveryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  deliveryTime: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: spacing.sm,
    letterSpacing: 0,
    lineHeight: 18,
  },
});

