import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { darkColors } from '../theme';
import { cardDimensions, cardTypography, animationPresets, getPlatformShadow } from '../theme/layout';
import { spacing } from '../theme/spacing';
import { brands } from '../data/mockData';
import { ConstrainedScrollView } from './ConstrainedScrollView';
import { BrandLogo } from './BrandLogo';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const BrandsCarousel = ({ onBrandPress }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <View style={styles.container}>
      <ConstrainedScrollView>
        {brands.map((brand, index) => (
          <AnimatedTouchable
            key={brand.id}
            entering={Platform.OS === 'web' ? undefined : FadeInRight.delay(index * 80).duration(animationPresets.cardEntrance.duration)}
            activeOpacity={0.9}
            onPress={() => onBrandPress?.(brand)}
            style={styles.brandCard}
          >
            <View style={[styles.brandImageContainer, { backgroundColor: colors.surface }]}>
              <BrandLogo brand={brand.logoKey || brand.name} size={cardDimensions.brand.width * 0.7} theme="dark" />
            </View>
            <Text style={[styles.brandName, cardTypography.brandName, { color: colors.text }]} numberOfLines={1}>
              {brand.name}
            </Text>
          </AnimatedTouchable>
        ))}
      </ConstrainedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
  },

  brandCard: {
    width: cardDimensions.brand.width,
    alignItems: 'center',
    marginRight: spacing.md,
  },
  brandImageContainer: {
    width: cardDimensions.brand.width,
    height: cardDimensions.brand.height,
    borderRadius: cardDimensions.brand.borderRadius,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: spacing.sm,
    // backgroundColor: darkColors.surface, // Moved to dynamic style
    justifyContent: 'center',
    alignItems: 'center',
    ...getPlatformShadow('card'),
  },

  brandName: {
    textAlign: 'center',
    paddingHorizontal: spacing.xs,
  },
});


