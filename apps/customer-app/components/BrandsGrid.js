import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { cardDimensions, cardTypography, animationPresets, getPlatformShadow } from '../theme/layout';
import { spacing } from '../theme/spacing';
import { brands } from '../data/mockData';
import { BrandLogo } from './BrandLogo';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const createStyles = (colors, isDark) => {
  const logoSize = cardDimensions.category.width * 0.6;

  return StyleSheet.create({
    container: {
      marginBottom: spacing.md,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.lg,
      paddingHorizontal: 0,
    },
    brandCard: {
      width: cardDimensions.category.width,
      alignItems: 'center',
    },
    logoContainer: {
      width: cardDimensions.category.width,
      height: cardDimensions.category.width, // Square for brand logos
      borderRadius: 16,
      overflow: 'hidden',
      position: 'relative',
      marginBottom: spacing.sm,
      backgroundColor: isDark ? '#FFFFFF' : colors.surface,
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.md,
      borderWidth: 1,
      borderColor: isDark ? 'rgba(255,255,255,0.12)' : colors.border,
      ...Platform.select({
        web: {
          boxShadow:
            isDark
              ? '0px 18px 36px rgba(0,0,0,0.65)'
              : '0px 8px 18px rgba(17, 24, 39, 0.08)',
        },
        default: {
          shadowColor: isDark ? '#000000' : colors.shadow,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.25,
          shadowRadius: 12,
          elevation: 8,
        },
      }),
    },
    brandLogo: {
      width: logoSize,
      height: logoSize,
    },
    featuredBadge: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: colors.secondary,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isDark ? 'rgba(255,255,255,0.15)' : colors.border,
      ...Platform.select({
        web: {
          boxShadow: isDark ? '0px 4px 12px rgba(212, 175, 55, 0.45)' : '0px 4px 12px rgba(212, 175, 55, 0.25)',
        },
        default: {
          shadowColor: isDark ? '#D4AF37' : colors.shadow,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.35,
          shadowRadius: 6,
          elevation: 6,
        },
      }),
    },
    featuredText: {
      fontSize: 14,
      color: isDark ? '#0A0A0A' : colors.background,
    },
    newBadge: {
      position: 'absolute',
      top: 6,
      right: 6,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 8,
      backgroundColor: colors.primary,
      ...Platform.select({
        web: {
          boxShadow: isDark ? '0px 4px 10px rgba(0,0,0,0.45)' : '0px 4px 10px rgba(59,130,246,0.25)',
        },
        default: {
          shadowColor: isDark ? '#000000' : colors.shadow,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 4,
        },
      }),
    },
    newText: {
      fontSize: 9,
      fontWeight: '800',
      color: isDark ? '#0A0A0A' : colors.background,
      letterSpacing: 0.5,
    },
    brandName: {
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      letterSpacing: 0.3,
      marginBottom: 2,
      color: colors.text,
    },
    brandCategory: {
      fontSize: 10,
      fontWeight: '500',
      textAlign: 'center',
      letterSpacing: 0.2,
      opacity: 0.8,
      color: colors.textSecondary,
    },
  });

};

export const BrandsGrid = ({ onBrandPress, brands: customBrands }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const brandsToShow = customBrands || brands;
  const styles = React.useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  return (
    <View style={styles.container}>
      {/* First Row - 4 brands */}
      <View style={styles.row}>
        {brandsToShow.slice(0, 4).map((brand, index) => (
          <AnimatedTouchable
            key={brand.id}
            entering={Platform.OS === 'web' ? undefined : FadeInDown.delay(index * animationPresets.cardEntrance.delay).duration(animationPresets.cardEntrance.duration)}
            activeOpacity={0.85}
            onPress={() => onBrandPress?.(brand)}
            style={styles.brandCard}
          >
            <View style={styles.logoContainer}>
              <BrandLogo
                brand={brand.logoKey || brand.name}
                size={styles.brandLogo.width}
                theme={isDark ? 'dark' : 'light'}
              />
              {brand.featured && (
                <View style={styles.featuredBadge}>
                  <Text style={styles.featuredText}>★</Text>
                </View>
              )}
            </View>
            <Text style={styles.brandName} numberOfLines={1}>
              {brand.name}
            </Text>
            <Text style={styles.brandCategory} numberOfLines={1}>
              {brand.category}
            </Text>
          </AnimatedTouchable>
        ))}
      </View>

      {/* Second Row - 4 brands */}
      <View style={styles.row}>
        {brandsToShow.slice(4, 8).map((brand, index) => (
          <AnimatedTouchable
            key={brand.id}
            entering={Platform.OS === 'web' ? undefined : FadeInDown.delay((index + 4) * animationPresets.cardEntrance.delay).duration(animationPresets.cardEntrance.duration)}
            activeOpacity={0.85}
            onPress={() => onBrandPress?.(brand)}
            style={styles.brandCard}
          >
            <View style={styles.logoContainer}>
              <BrandLogo
                brand={brand.logoKey || brand.name}
                size={styles.brandLogo.width}
                theme={isDark ? 'dark' : 'light'}
              />
              {brand.isNew && (
                <View style={styles.newBadge}>
                  <Text style={styles.newText}>NEW</Text>
                </View>
              )}
            </View>
            <Text style={styles.brandName} numberOfLines={1}>
              {brand.name}
            </Text>
            <Text style={styles.brandCategory} numberOfLines={1}>
              {brand.category}
            </Text>
          </AnimatedTouchable>
        ))}
      </View>
    </View>
  );
};