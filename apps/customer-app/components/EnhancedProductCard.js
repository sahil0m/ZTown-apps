import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  FadeInDown,
  interpolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedImage = Animated.createAnimatedComponent(Image);

/**
 * Enhanced Product Card with Premium Micro-interactions
 * Features:
 * - Scale animation on press with spring physics
 * - Ripple effect on wishlist button
 * - Smooth image loading with fade
 * - Hover-like shadow elevation
 * - Premium discount badges
 */
export const EnhancedProductCard = ({ product, onPress, index = 0 }) => {
  const { isDark } = useThemeStore();
  const { isInWishlist, toggleWishlist, initWishlist } = useWishlistStore();
  const colors = isDark ? darkColors : lightColors;

  const cardScale = useSharedValue(1);
  const cardElevation = useSharedValue(0);
  const wishlistScale = useSharedValue(1);
  const wishlistRotation = useSharedValue(0);
  const imageOpacity = useSharedValue(0);

  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    initWishlist();
  }, []);

  useEffect(() => {
    if (!imageLoading && !imageError) {
      imageOpacity.value = withTiming(1, { duration: 300 });
    }
  }, [imageLoading, imageError]);

  const isWishlisted = isInWishlist(product.id);

  // Card animations
  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
    ...Platform.select({
      web: {
        boxShadow: cardElevation.value > 0
          ? `0 ${cardElevation.value * 4}px ${cardElevation.value * 8}px rgba(99, 102, 241, 0.3)`
          : webShadows.md.boxShadow,
      },
      default: {},
    }),
  }));

  // Wishlist button animation
  const wishlistAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: wishlistScale.value },
      { rotate: `${wishlistRotation.value}deg` },
    ],
  }));

  // Image fade animation
  const imageAnimatedStyle = useAnimatedStyle(() => ({
    opacity: imageOpacity.value,
  }));

  const handlePressIn = () => {
    cardScale.value = withSpring(0.96, { damping: 15 });
    cardElevation.value = withTiming(1, { duration: 150 });
  };

  const handlePressOut = () => {
    cardScale.value = withSpring(1, { damping: 15 });
    cardElevation.value = withTiming(0, { duration: 200 });
  };

  const handlePress = () => {
    cardScale.value = withSequence(
      withSpring(0.94, { damping: 10 }),
      withSpring(1, { damping: 10 })
    );
    onPress?.();
  };

  const handleWishlistPress = (e) => {
    e.stopPropagation();
    toggleWishlist(product);

    // Wishlist animation
    wishlistScale.value = withSequence(
      withSpring(1.3, { damping: 8 }),
      withSpring(1, { damping: 10 })
    );
    wishlistRotation.value = withSequence(
      withSpring(10, { damping: 10 }),
      withSpring(-10, { damping: 10 }),
      withSpring(0, { damping: 10 })
    );
  };

  // Disable entering animation on web to avoid Reanimated layout issues
  // Card animations via useAnimatedStyle still work
  const entering = Platform.OS === 'web'
    ? undefined
    : FadeInDown.delay(index * 50).duration(400);

  return (
    <AnimatedTouchable
      entering={entering}
      activeOpacity={1}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.card, { backgroundColor: colors.card }, cardAnimatedStyle]}
    >
      <View style={[styles.imageContainer, { backgroundColor: colors.surfaceSecondary }]}>
        {imageLoading && !imageError && (
          <View style={[styles.imagePlaceholder, { backgroundColor: colors.surface }]}>
            <Ionicons name="image-outline" size={32} color={colors.textSecondary} />
          </View>
        )}
        {imageError && (
          <View style={[styles.imagePlaceholder, { backgroundColor: colors.surface }]}>
            <Ionicons name="image-outline" size={32} color={colors.textSecondary} />
          </View>
        )}
        <AnimatedImage
          source={{ uri: product.image }}
          style={[styles.image, imageAnimatedStyle]}
          resizeMode="cover"
          onLoad={() => setImageLoading(false)}
          onError={() => {
            setImageLoading(false);
            setImageError(true);
          }}
        />



        {/* Wishlist Button */}
        <AnimatedTouchable
          activeOpacity={1}
          onPress={handleWishlistPress}
          style={[styles.wishlistButton, wishlistAnimatedStyle]}
        >
          <LinearGradient
            colors={
              isWishlisted
                ? [colors.secondary, colors.secondary + 'DD']
                : ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.2)']
            }
            style={styles.wishlistGradient}
          >
            <Ionicons
              name={isWishlisted ? 'heart' : 'heart-outline'}
              size={20}
              color="#FFFFFF"
            />
          </LinearGradient>
        </AnimatedTouchable>
      </View>

      <View style={styles.content}>
        <Text style={[styles.brand, { color: colors.secondary }]} numberOfLines={1}>
          {product.brand?.toUpperCase()}
        </Text>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={13} color={colors.secondary} />
          <Text style={[styles.rating, { color: colors.text }]}>
            {product.rating} ({product.reviews})
          </Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={[styles.price, { color: colors.text }]}>₹{product.price}</Text>
          {product.originalPrice > product.price && (
            <>
              <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
                ₹{product.originalPrice}
              </Text>
              <View style={[styles.saveBadge, { backgroundColor: colors.primary + '20' }]}>
                <Text style={[styles.saveText, { color: colors.primaryLight }]}>
                  Save ₹{product.originalPrice - product.price}
                </Text>
              </View>
            </>
          )}
        </View>
        {product.tryThenBuy && (
          <View style={[styles.tryBadge, { backgroundColor: colors.primary + '25' }]}>
            <Ionicons name="checkmark-circle" size={13} color={colors.primaryLight} />
            <Text style={[styles.tryText, { color: colors.primaryLight }]}>
              Try before you buy
            </Text>
          </View>
        )}
      </View>
    </AnimatedTouchable>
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
    position: 'relative',
    // backgroundColor: darkColors.surfaceSecondary, // Moved to dynamic style
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },

  wishlistButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  wishlistGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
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
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
    marginBottom: spacing.xs,
  },
  price: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 24,
  },
  originalPrice: {
    fontSize: 14,
    fontWeight: '400',
    textDecorationLine: 'line-through',
    letterSpacing: 0,
    lineHeight: 20,
    opacity: 0.6,
  },
  saveBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  saveText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  tryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.md,
    marginTop: spacing.xs,
  },
  tryText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
});

