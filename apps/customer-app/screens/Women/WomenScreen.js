import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, RefreshControl, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';
import { useRecentViewedStore } from '../../store/useRecentViewedStore';
import { useNotificationStore } from '../../store/useNotificationStore';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';

import { LoginModal } from '../../components/LoginModal';
import { SectionTitle } from '../../components/SectionTitle';
import { EnhancedHeroCarousel } from '../../components/EnhancedHeroCarousel';
import { OffersCarousel } from '../../components/OffersCarousel';
import { SmoothScrollView } from '../../components/SmoothScrollView';
import { AnimatedSection } from '../../components/AnimatedSection';
import { CategoryGrid } from '../../components/CategoryGrid';
import { BrandsGrid } from '../../components/BrandsGrid';
import { PremiumProductCarousel } from '../../components/PremiumProductGrid';
import { ShopCarousel } from '../../components/ShopCarousel';

import { womenCategories, womenProducts, womenBrands, shops } from '../../data/mockData';
import { CONTAINER_PADDING } from '../../theme/layout';

// Feminine gradient colors
const feminineColors = {
  primary: '#EC4899', // Pink
  secondary: '#F472B6', // Light Pink
  accent: '#C084FC', // Purple
  gold: '#FCD34D', // Gold
};

const heroBanners = [
  {
    id: 1,
    title: 'NEW ARRIVALS',
    subtitle: 'Discover Latest Fashion',
    color: feminineColors.primary,
    icon: 'sparkles',
    cta: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=400&fit=crop&crop=center&q=80'
  },
  {
    id: 2,
    title: 'LUXURY COLLECTION',
    subtitle: 'Premium Designer Wear',
    color: feminineColors.accent,
    icon: 'star',
    cta: 'Explore',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=400&fit=crop&crop=center&q=80'
  },
  {
    id: 3,
    title: 'SUMMER VIBES',
    subtitle: 'Fresh & Trendy Styles',
    color: feminineColors.secondary,
    icon: 'sunny',
    cta: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=400&fit=crop&crop=center&q=80'
  },
];

export const WomenScreen = ({ navigation }) => {
  const { isAuthenticated } = useAuthStore();
  const { getItemCount } = useCartStore();
  const { items: recentViewed, initRecent } = useRecentViewedStore();
  const { initNotifications } = useNotificationStore();
  const { isDark } = useThemeStore();
  
  // Feminine theme with dark/light mode support
  const baseColors = isDark ? darkColors : lightColors;
  const colors = {
    ...baseColors,
    primary: feminineColors.primary,
    primaryLight: feminineColors.secondary,
    accent: feminineColors.accent,
  };
  
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [location, setLocation] = useState('Shreepal Complex, Suren Road');
  const [refreshing, setRefreshing] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    initRecent();
    initNotifications();
  }, []);

  const filteredProducts = selectedCategory
    ? womenProducts.filter((p) => p.category === womenCategories.find((c) => c.id === selectedCategory)?.name)
    : womenProducts;

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.appContainer}>
        {/* Delivery Banner with Feminine Gradient */}
        <LinearGradient
          colors={['rgba(236, 72, 153, 0.2)', 'rgba(244, 114, 182, 0.1)', 'rgba(15, 23, 42, 0)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.deliveryBanner}
        >
          <View style={styles.deliveryBannerContent}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                navigation.navigate('AddressSelect', {
                  mode: 'selectLocation',
                  onSelect: (location) => {
                    setLocation(`${location.addressLine1 || location.city}`);
                  }
                });
              }}
              style={styles.deliveryLocationContainer}
            >
              <View style={styles.deliveryInfo}>
                <Text style={[styles.deliveryTimeText, { color: colors.primary }]}>Delivery in 60 minutes</Text>
                <Text style={[styles.deliveryLocationText, { color: colors.textSecondary }]} numberOfLines={1}>
                  {location}
                </Text>
              </View>
              <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
            <View style={styles.headerActions}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('Search')}
                style={styles.iconButton}
              >
                <Ionicons name="search-outline" size={22} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('Wishlist')}
                style={styles.iconButton}
              >
                <Ionicons name="heart-outline" size={22} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  if (!isAuthenticated) {
                    setShowLoginModal(true);
                  } else {
                    navigation.navigate('Profile');
                  }
                }}
                style={styles.iconButton}
              >
                <Ionicons name="person-outline" size={22} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        <SmoothScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
              progressBackgroundColor={colors.card}
            />
          }
          bounces={true}
          alwaysBounceVertical={Platform.OS === 'ios'}
          scrollEventThrottle={16}
        >
          {/* Hero Carousel - Enhanced with Parallax */}
          <AnimatedSection delay={100} style={{ marginBottom: 0 }}>
            <View style={{ marginBottom: -spacing.md }}>
              <EnhancedHeroCarousel
                banners={heroBanners}
                autoScrollInterval={5000}
                onBannerPress={(banner) => {
                  console.log('Banner pressed:', banner);
                }}
              />
            </View>
          </AnimatedSection>

          {/* Offers Section */}
          <View style={[styles.sectionFullWidth, { marginBottom: 0, marginTop: 0 }]}>
            <OffersCarousel
              offers={[
                {
                  id: 1,
                  title: 'Extra ₹1500 Off',
                  subtitle: 'On Cart Value ₹3499+',
                  discount: null,
                  color1: feminineColors.primary,
                  color2: feminineColors.secondary,
                  icon: 'sparkles',
                },
                {
                  id: 2,
                  title: 'Extra ₹800 Off',
                  subtitle: 'On Cart Value ₹1999+',
                  discount: null,
                  color1: feminineColors.accent,
                  color2: feminineColors.primary,
                  icon: 'star',
                },
                {
                  id: 3,
                  title: 'Extra ₹400 Off',
                  subtitle: 'On Cart Value ₹1299+',
                  discount: null,
                  color1: feminineColors.secondary,
                  color2: '#F9A8D4',
                  icon: 'heart',
                },
              ]}
              onOfferPress={() => {
                navigation.navigate('Offers');
              }}
              autoScrollInterval={3500}
              enableAutoScroll={true}
            />
          </View>

          {/* Shop by Category */}
          <View style={[styles.section, { marginBottom: spacing.sm }]}>
            <SectionTitle
              title="Shop by Category"
              subtitle="Explore our curated collections"
              icon="grid-outline"
              rightAction
              rightActionLabel="View All"
              onRightActionPress={() => navigation.navigate('ProductListing', { category: 'All Categories' })}
            />
            <CategoryGrid
              categories={womenCategories}
              onCategoryPress={(category) => {
                try {
                  console.log('WomenScreen CategoryGrid navigating to ProductListing with category:', category.name);
                  navigation.navigate('ProductListing', { category: category.name });
                } catch (error) {
                  console.error('WomenScreen CategoryGrid navigation error:', error);
                  alert('Navigation error: ' + error.message);
                }
              }}
            />
          </View>

          {/* Discover Brands */}
          <View style={[styles.section, { marginBottom: spacing.sm }]}>
            <SectionTitle
              title="Discover Brands"
              subtitle="Shop from verified premium brands"
              icon="star"
              rightAction
              rightActionLabel="View All"
              onRightActionPress={() => navigation.navigate('ProductListing', { category: 'Brands' })}
            />
            <BrandsGrid
              brands={womenBrands}
              onBrandPress={(brand) => {
                navigation.navigate('ProductListing', { brand: brand.name });
              }}
            />
          </View>

          {/* Shopkeepers Near You */}
          <View style={[styles.section, { marginBottom: spacing.sm }]}>
            <View style={styles.sectionHeaderWithBadge}>
              <View style={styles.sectionHeaderLeft}>
                <SectionTitle
                  title="Boutiques Near You"
                  subtitle="Shop from verified local boutiques"
                  style={{ marginBottom: 0 }}
                />
              </View>
              <View style={styles.sectionHeaderRight}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('ProductListing', { category: 'Shops' })}
                  style={styles.viewAllButton}
                >
                  <Text style={[styles.viewAllText, { color: colors.primary }]}>View All</Text>
                  <Ionicons name="chevron-forward" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={[styles.sectionFullWidth, { marginBottom: spacing.md }]}>
            <ShopCarousel
              shops={shops}
              onShopPress={(shop) => navigation.navigate('ShopDetail', { shopId: shop.id })}
            />
          </View>

          {/* Trending Now */}
          <View style={[styles.section, { marginBottom: spacing.sm }]}>
            <View style={styles.sectionHeaderWithBadge}>
              <View style={styles.sectionHeaderLeft}>
                <SectionTitle
                  title="Trending Now"
                  subtitle="What's hot this season"
                  style={{ marginBottom: 0 }}
                />
              </View>
              <View style={styles.sectionHeaderRight}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('ProductListing', { category: 'Trending' })}
                  style={styles.viewAllButton}
                >
                  <Text style={[styles.viewAllText, { color: colors.primary }]}>View All</Text>
                  <Ionicons name="chevron-forward" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={[styles.sectionFullWidth, { marginBottom: spacing.md }]}>
            <PremiumProductCarousel
              products={filteredProducts.slice(0, 10)}
              onProductPress={(product) => {
                try {
                  console.log('WomenScreen PremiumProductCarousel navigating to ProductDetail with product:', product.id);
                  navigation.navigate('ProductDetail', { product });
                } catch (error) {
                  console.error('WomenScreen PremiumProductCarousel navigation error:', error);
                  alert('Navigation error: ' + error.message);
                }
              }}
            />
          </View>

          {/* Best Offers Section */}
          <View style={[styles.section, { marginBottom: spacing.sm }]}>
            <View style={styles.sectionHeaderWithBadge}>
              <View style={styles.sectionHeaderLeft}>
                <SectionTitle
                  title="Best Offers"
                  subtitle="Special deals and discounts"
                  style={{ marginBottom: 0 }}
                />
              </View>
              <View style={styles.sectionHeaderRight}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('Offers')}
                  style={styles.viewAllButton}
                >
                  <Text style={[styles.viewAllText, { color: colors.primary }]}>View All</Text>
                  <Ionicons name="chevron-forward" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={[styles.sectionFullWidth, { marginBottom: spacing.md }]}>
            <PremiumProductCarousel
              products={filteredProducts.filter((p) => p.originalPrice > p.price).slice(0, 10)}
              onProductPress={(product) => {
                try {
                  console.log('WomenScreen Offers PremiumProductCarousel navigating to ProductDetail with product:', product.id);
                  navigation.navigate('ProductDetail', { product });
                } catch (error) {
                  console.error('WomenScreen Offers PremiumProductCarousel navigation error:', error);
                  alert('Navigation error: ' + error.message);
                }
              }}
            />
          </View>

          {recentViewed.length > 0 && (
            <>
              <View style={[styles.section, { marginBottom: spacing.sm }]}>
                <View style={styles.sectionHeaderWithBadge}>
                  <View style={styles.sectionHeaderLeft}>
                    <SectionTitle
                      title="Recently Viewed"
                      subtitle="Continue browsing where you left off"
                      style={{ marginBottom: 0 }}
                    />
                  </View>
                  <View style={styles.sectionHeaderRight}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => navigation.navigate('ProductListing', { category: 'Recently Viewed' })}
                      style={styles.viewAllButton}
                    >
                      <Text style={[styles.viewAllText, { color: colors.primary }]}>View All</Text>
                      <Ionicons name="chevron-forward" size={16} color={colors.primary} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              <View style={[styles.sectionFullWidth, { marginBottom: spacing.md }]}>
                <PremiumProductCarousel
                  products={recentViewed.slice(0, 10)}
                  onProductPress={(product) => {
                    try {
                      console.log('WomenScreen Recent PremiumProductCarousel navigating to ProductDetail with product:', product.id);
                      navigation.navigate('ProductDetail', { product });
                    } catch (error) {
                      console.error('WomenScreen Recent PremiumProductCarousel navigation error:', error);
                      alert('Navigation error: ' + error.message);
                    }
                  }}
                />
              </View>
            </>
          )}

          <View style={{ height: 100 }} />
        </SmoothScrollView>

        {/* Floating Cart Button */}
        {getItemCount() > 0 && (
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.cartButton, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('Bag')}
          >
            <Ionicons name="cart" size={22} color="#FFFFFF" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{getItemCount()}</Text>
            </View>
          </TouchableOpacity>
        )}

        <LoginModal
          visible={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => setShowLoginModal(false)}
        />
      </View>
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appContainer: {
    flex: 1,
    width: '100%',
    maxWidth: '100%',
    overflow: 'hidden',
  },
  deliveryBanner: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  deliveryBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deliveryLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.sm,
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryTimeText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
    lineHeight: 20,
    marginBottom: 2,
  },
  deliveryLocationText: {
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 18,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
    backgroundColor: darkColors.background,
    maxWidth: '100%',
    overflow: 'hidden',
  },
  section: {
    marginBottom: spacing.md,
    paddingHorizontal: CONTAINER_PADDING,
  },
  sectionFullWidth: {
    marginBottom: spacing.sm,
    paddingHorizontal: 0,
  },
  sectionHeaderWithBadge: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sectionHeaderLeft: {
    flex: 1,
  },
  sectionHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  cartButton: {
    position: 'absolute',
    bottom: spacing.xxl,
    right: spacing.xxl,
    width: 64,
    height: 64,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    ...Platform.select({
      web: {
        boxShadow: '0 6px 20px rgba(236, 72, 153, 0.4), 0 2px 8px rgba(236, 72, 153, 0.3)',
      },
      default: {
        elevation: 10,
      },
    }),
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: feminineColors.accent,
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
