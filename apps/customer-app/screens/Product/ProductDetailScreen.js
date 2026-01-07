import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated from 'react-native-reanimated';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);
import { useThemeStore } from '../../store/useThemeStore';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useRecentViewedStore } from '../../store/useRecentViewedStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius, shadows, webShadows } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { AppButton } from '../../components/AppButton';
import { TryThenBuyBanner } from '../../components/TryThenBuyBanner';
import { SizeGuide } from '../../components/SizeGuide';
import { ProductReviews } from '../../components/ProductReviews';
import { ProductCard } from '../../components/ProductCard';
import { products } from '../../data/mockData';
import { useFirstMount } from '../../hooks/useFirstMount';

const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = Platform.OS === 'web' ? 500 : Math.min(width * 1.2, 500);

export const ProductDetailScreen = ({ navigation, route }) => {
  const product = route?.params?.product;
  const { isDark } = useThemeStore();
  const { addItem, getItemCount } = useCartStore();
  const { isInWishlist, toggleWishlist, initWishlist } = useWishlistStore();
  const { addRecent, initRecent } = useRecentViewedStore();
  const colors = isDark ? darkColors : lightColors;
  const isFirstMount = useFirstMount();
  const hasAddedRecent = useRef(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [tryThenBuy, setTryThenBuy] = useState(false);
  const [showReturnPolicy, setShowReturnPolicy] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  // Initialize state when product is available
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || null);
      setSelectedColor(product.colors?.[0] || null);
      setTryThenBuy(product.tryThenBuy || false);
    }
  }, [product]);

  useEffect(() => {
    initWishlist();
    initRecent();
    if (product && !hasAddedRecent.current) {
      addRecent(product);
      hasAddedRecent.current = true;
    }
  }, [product]);

  // If product is not available, show error and go back
  if (!product) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]} edges={['top']}>
        <View style={{ alignItems: 'center', padding: 20 }}>
          <Ionicons name="alert-circle-outline" size={64} color={colors.textSecondary} />
          <Text style={[styles.errorText, { color: colors.text, marginTop: 16 }]}>Product not found</Text>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.primary, marginTop: 20, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  const similarProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleBuyNow = () => {
    const colorVariant = typeof selectedColor === 'string' ? selectedColor : selectedColor?.name;
    addItem(product, 1, selectedSize, colorVariant);
    navigation.navigate('Checkout');
  };

  const handleAddToCartClick = () => {
    const colorVariant = typeof selectedColor === 'string' ? selectedColor : selectedColor?.name;
    addItem(product, 1, selectedSize, colorVariant);
    // Cart icon will automatically update with item count
  };

  // Remove scroll animation that causes flickering

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader
        title="Product"
        onBack={() => navigation.goBack()}
        rightComponent={
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => toggleWishlist(product)}
            style={styles.headerWishlistButton}
          >
            <Ionicons
              name={isWishlisted ? 'heart' : 'heart-outline'}
              size={24}
              color={isWishlisted ? colors.error : colors.textSecondary}
            />
          </TouchableOpacity>
        }
      />
      <AnimatedScrollView
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <View style={[styles.imageContainer, { backgroundColor: colors.surfaceSecondary }]}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="contain"
            onError={(error) => {
              console.log('Image load error:', error.nativeEvent?.error);
            }}
          />
          {discount > 0 && (
            <View style={[styles.discountBadge, { backgroundColor: colors.error }]}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          )}
          <View style={styles.imageIndicators}>
            {[0, 1, 2].map((index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  {
                    backgroundColor: currentImageIndex === index ? colors.primary : colors.border,
                    width: currentImageIndex === index ? 24 : 8,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        <View style={[styles.content, { backgroundColor: colors.card }]}>
          <View style={[styles.deliveryBanner, { backgroundColor: colors.primary + '12' }]}>
            <Ionicons name="flash" size={16} color={colors.primary} />
            <Text style={[styles.deliveryText, { color: colors.primary }]}>
              Delivery in {product.deliveryTime}
            </Text>
          </View>

          <Text style={[styles.name, { color: colors.text }]}>
            {product.name}
          </Text>
          <View style={styles.meta}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color={colors.secondary} />
              <Text style={[styles.rating, { color: colors.text }]}>
                {product.rating} ({product.reviews} reviews)
              </Text>
            </View>
            <Text style={[styles.shop, { color: colors.textSecondary }]}>
              {product.shop} • {product.shopDistance}
            </Text>
          </View>

          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: colors.text }]}>₹{product.price}</Text>
            {product.originalPrice > product.price && (
              <>
                <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
                  ₹{product.originalPrice}
                </Text>
                <Text style={[styles.save, { color: colors.primary }]}>
                  Save ₹{product.originalPrice - product.price}
                </Text>
              </>
            )}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Size</Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setShowSizeGuide(true)}
                style={styles.sizeGuideButton}
              >
                <Ionicons name="information-circle-outline" size={18} color={colors.primary} />
                <Text style={[styles.sizeGuideText, { color: colors.primary }]}>Size Guide</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.optionsContainer}>
              {product.sizes?.map((size, index) => (
                <View key={`size-${size}-${index}`}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setSelectedSize(size)}
                    style={[
                      styles.optionChip,
                      {
                        backgroundColor: selectedSize === size ? colors.primary : colors.surface,
                        borderColor: selectedSize === size ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        {
                          color: selectedSize === size ? (isDark ? colors.background : '#FFFFFF') : colors.text,
                        },
                      ]}
                    >
                      {size}
                    </Text>
                    {selectedSize === size && (
                      <Ionicons name="checkmark" size={16} color={isDark ? colors.background : '#FFFFFF'} style={styles.checkIcon} />
                    )}
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          {product.colors && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Color</Text>
              <View style={styles.optionsContainer}>
                {product.colors.map((color, index) => (
                  <View key={`color-${typeof color === 'string' ? color : color.name}-${index}`}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => setSelectedColor(color)}
                      style={[
                        styles.optionChip,
                        {
                          backgroundColor: (typeof selectedColor === 'string' ? selectedColor === color : selectedColor?.name === color?.name) ? colors.primary : colors.surface,
                          borderColor: (typeof selectedColor === 'string' ? selectedColor === color : selectedColor?.name === color?.name) ? colors.primary : colors.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          {
                            color: (typeof selectedColor === 'string' ? selectedColor === color : selectedColor?.name === color?.name) ? (isDark ? colors.background : '#FFFFFF') : colors.text,
                          },
                        ]}
                      >
                        {typeof color === 'string' ? color : color.name}
                      </Text>
                      {(typeof selectedColor === 'string' ? selectedColor === color : selectedColor?.name === color?.name) && (
                        <Ionicons name="checkmark" size={16} color={isDark ? colors.background : '#FFFFFF'} style={styles.checkIcon} />
                      )}
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}

          <TouchableOpacity
            onPress={() => setShowReviews(!showReviews)}
            style={[styles.reviewsToggle, { backgroundColor: colors.surface }]}
          >
            <View style={styles.reviewsToggleHeader}>
              <View style={styles.ratingHeader}>
                <Ionicons name="star" size={20} color={colors.secondary} />
                <Text style={[styles.ratingHeaderText, { color: colors.text }]}>
                  {product.rating} ({product.reviews} reviews)
                </Text>
              </View>
              <Ionicons
                name={showReviews ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={colors.textSecondary}
              />
            </View>
          </TouchableOpacity>
          {showReviews && (
            <View>
              <ProductReviews product={product} />
            </View>
          )}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Details</Text>
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>
              Material: {product.material}
            </Text>
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>
              Category: {product.category}
            </Text>
          </View>

          <TryThenBuyBanner enabled={tryThenBuy} onToggle={() => setTryThenBuy(!tryThenBuy)} />

          <TouchableOpacity
            onPress={() => setShowReturnPolicy(!showReturnPolicy)}
            style={[styles.returnPolicyHeader, { backgroundColor: colors.surface }]}
          >
            <Text style={[styles.returnPolicyTitle, { color: colors.text }]}>Return Policy</Text>
            <Ionicons
              name={showReturnPolicy ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.text}
            />
          </TouchableOpacity>
          {showReturnPolicy && (
            <View style={[styles.returnPolicyContent, { backgroundColor: colors.surface }]}>
              <Text style={[styles.returnPolicyText, { color: colors.textSecondary }]}>
                • Easy 7-day return policy{'\n'}
                • Free return pickup{'\n'}
                • Full refund if not satisfied{'\n'}
                • For Try-Then-Buy orders, return within 24 hours
              </Text>
            </View>
          )}

          {similarProducts.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Similar Products</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {similarProducts.map((similarProduct) => (
                  <TouchableOpacity
                    key={similarProduct.id}
                    onPress={() => navigation.replace('ProductDetail', { product: similarProduct })}
                    style={styles.similarProductCard}
                  >
                    <Image source={{ uri: similarProduct.image }} style={styles.similarImage} />
                    <Text style={[styles.similarName, { color: colors.text }]} numberOfLines={2}>
                      {similarProduct.name}
                    </Text>
                    <Text style={[styles.similarPrice, { color: colors.text }]}>
                      ₹{similarProduct.price}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </AnimatedScrollView>

      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <AppButton
          title="Add to Cart"
          onPress={handleAddToCartClick}
          variant="outline"
          leftIcon={<Ionicons name="add-outline" size={18} color={colors.primary} />}
          style={styles.footerButton}
        />
        <AppButton
          title="Buy Now"
          onPress={handleBuyNow}
          variant="primary"
          fullWidth
          style={[styles.footerButton, { flex: 1.8 }]}
        />
      </View>

      <SizeGuide
        visible={showSizeGuide}
        onClose={() => setShowSizeGuide(false)}
        category={product.category}
      />

      {getItemCount() > 0 && (
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.cartButton, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('Cart')}
        >
          <Ionicons name="cart" size={22} color={isDark ? colors.background : '#FFFFFF'} />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{getItemCount()}</Text>
          </View>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: IMAGE_HEIGHT,
    // backgroundColor: darkColors.surfaceSecondary, // Moved to dynamic style
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  placeholderText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  headerWishlistButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.xl * 2,
    left: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    ...Platform.select({
      web: webShadows.sm,
      default: shadows.sm,
    }),
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
  },
  content: {
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    marginTop: -spacing.xxl,
    padding: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: 120,
    minHeight: height * 0.6,
  },
  deliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  deliveryText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.md,
    lineHeight: 28,
    letterSpacing: 0.2,
  },
  meta: {
    marginBottom: spacing.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 4,
  },
  rating: {
    fontSize: 13,
    fontWeight: '500',
  },
  shop: {
    fontSize: 12,
    fontWeight: '500',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.xl,
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  originalPrice: {
    fontSize: 16,
    textDecorationLine: 'line-through',
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  save: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.md,
    letterSpacing: 0.2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sizeGuideButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  sizeGuideText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1.5,
    gap: spacing.xs,
    minHeight: 44,
  },
  optionText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  checkIcon: {
    marginLeft: 4,
  },
  reviewsToggle: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  reviewsToggleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingHeaderText: {
    fontSize: 16,
    fontWeight: '700',
  },
  detailText: {
    fontSize: 14,
    marginBottom: 4,
    lineHeight: 20,
  },
  returnPolicyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  returnPolicyTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  returnPolicyContent: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  returnPolicyText: {
    fontSize: 14,
    lineHeight: 22,
  },
  similarProductCard: {
    width: 140,
    marginRight: 12,
  },
  similarImage: {
    width: 140,
    height: 140,
    borderRadius: 8,
    marginBottom: 8,
  },
  similarName: {
    fontSize: 13,
    marginBottom: 4,
    minHeight: 32,
  },
  similarPrice: {
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingBottom: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
    ...Platform.select({
      web: {
        boxShadow: '0 -2px 8px rgba(0,0,0,0.05)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 4,
      },
    }),
  },
  footerButton: {
    flex: 1.2,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  cartButton: {
    position: 'absolute',
    bottom: 100,
    right: spacing.xxl,
    width: 64,
    height: 64,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    ...Platform.select({
      web: {
        boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
      },
    }),
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FFC300',
    borderRadius: borderRadius.full,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
});

