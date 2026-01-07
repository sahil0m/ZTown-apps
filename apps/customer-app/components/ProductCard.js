import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInDown,
} from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedImage = Animated.createAnimatedComponent(Image);

export const ProductCard = ({ product, onPress }) => {
  const { isDark } = useThemeStore();
  const { isInWishlist, toggleWishlist, initWishlist } = useWishlistStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;
  const scale = useSharedValue(1);

  useEffect(() => {
    initWishlist();
  }, []);

  const isWishlisted = isInWishlist(product.id);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handleWishlistPress = (e) => {
    try {
      e.stopPropagation();
      console.log('ProductCard wishlist toggle for product:', product.id);
      toggleWishlist(product);
    } catch (error) {
      console.error('ProductCard wishlist error:', error);
    }
  };

  const [imageLoading, setImageLoading] = useState(true);

  return (
    <AnimatedTouchable
      activeOpacity={1}
      onPress={() => {
        try {
          console.log('ProductCard pressed for product:', product.id);
          onPress?.();
        } catch (error) {
          console.error('ProductCard press error:', error);
        }
      }}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      entering={Platform.OS === 'web' ? undefined : FadeInDown.duration(400)}
      style={[styles.card, { backgroundColor: colors.card }, animatedStyle]}
    >
      <View style={[styles.imageContainer, { backgroundColor: colors.surfaceSecondary }]}>
        {imageLoading && (
          <View style={[styles.imagePlaceholder, { backgroundColor: colors.surface }]}>
            <Ionicons name="image-outline" size={32} color={colors.textSecondary} />
          </View>
        )}
        <AnimatedImage
          source={{ uri: product.image }}
          style={[styles.image, imageLoading && { opacity: 0 }]}
          resizeMode="cover"
          onLoad={() => setImageLoading(false)}
          onError={() => setImageLoading(false)}
        />

        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            styles.wishlistButton,
            {
              backgroundColor: isWishlisted
                ? colors.error + '20'
                : isDark
                  ? 'rgba(0,0,0,0.6)'
                  : 'rgba(255,255,255,0.95)',
            },
          ]}
          onPress={handleWishlistPress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isWishlisted ? 'heart' : 'heart-outline'}
            size={20}
            color={isWishlisted ? colors.error : colors.textSecondary}
          />
        </TouchableOpacity>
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
            <Text style={[styles.tryText, { color: colors.primaryLight }]}>Try before you buy</Text>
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
    height: 200,
    position: 'relative',
    overflow: 'hidden',
    // backgroundColor: darkColors.surfaceSecondary, // Moved to dynamic style
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
  },
  image: {
    width: '100%',
    height: '100%',
  },

  wishlistButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    borderRadius: borderRadius.full,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    backdropFilter: 'blur(8px)',
    ...Platform.select({
      web: webShadows.sm,
      default: shadows.sm,
    }),
  },
  content: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  brand: {
    fontSize: 10,
    marginBottom: spacing.xs,
    fontWeight: '800',
    letterSpacing: 0.8,
    lineHeight: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.xs,
    lineHeight: 20,
    letterSpacing: -0.1,
    minHeight: 40,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  rating: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 18,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 24,
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 20,
    opacity: 0.6,
  },
  saveBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
  },
  saveText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.1,
    lineHeight: 14,
  },
  tryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  tryText: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.1,
    lineHeight: 14,
  },
  imagePlaceholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: darkColors.surfaceSecondary, // Moved to dynamic style
  },
});

