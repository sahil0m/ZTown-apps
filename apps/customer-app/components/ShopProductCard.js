import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';

/**
 * Shop Product Card Component
 * Simplified version to avoid potential issues
 */
export const ShopProductCard = ({ shop, onPress, index = 0 }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card }]}
    >
      <View style={[styles.imageContainer, { backgroundColor: colors.surfaceSecondary }]}>
        <Image
          source={{ uri: shop.image }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      <View style={styles.content}>
        <Text style={[styles.brand, { color: colors.secondary }]} numberOfLines={1}>
          {shop.category?.toUpperCase()}
        </Text>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {shop.name}
        </Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={13} color={colors.secondary} />
          <Text style={[styles.rating, { color: colors.text }]}>
            {shop.rating} • {shop.distance}
          </Text>
        </View>
        <View style={styles.deliveryContainer}>
          <View style={[styles.deliveryBadge, { backgroundColor: colors.primary + '20' }]}>
            <Ionicons name="time-outline" size={12} color={colors.primaryLight} />
            <Text style={[styles.deliveryText, { color: colors.primaryLight }]}>
              {shop.deliveryTime}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    // backgroundColor: darkColors.card, // Moved to dynamic style
    ...Platform.select({
      web: webShadows.md,
      default: shadows.md,
    }),
  },
  imageContainer: {
    width: '100%',
    height: 180,
    // backgroundColor: darkColors.surfaceSecondary, // Moved to dynamic style
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  brand: {
    fontSize: 10,
    fontWeight: '800',
    marginBottom: spacing.xs,
    letterSpacing: 0.8,
    lineHeight: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.xs,
    letterSpacing: -0.1,
    lineHeight: 20,
    minHeight: 40,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  rating: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0,
  },
  deliveryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  deliveryText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
});