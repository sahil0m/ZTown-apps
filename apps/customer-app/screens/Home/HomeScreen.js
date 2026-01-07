import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Platform, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';
import { useRecentViewedStore } from '../../store/useRecentViewedStore';
import { useNotificationStore } from '../../store/useNotificationStore';
import { useThemeStore } from '../../store/useThemeStore';
import { useLocationStore } from '../../store/useLocationStore';
import { useAddressStore } from '../../store/useAddressStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { CategorySlider } from '../../components/CategorySlider';

import { LoginModal } from '../../components/LoginModal';
import { SectionTitle } from '../../components/SectionTitle';
import { EnhancedHeroCarousel } from '../../components/EnhancedHeroCarousel';
import { OffersCarousel } from '../../components/OffersCarousel';
import { SmoothScrollView } from '../../components/SmoothScrollView';
import { AnimatedSection } from '../../components/AnimatedSection';
import { GenderToggle } from '../../components/GenderToggle';
import { CategoryGrid } from '../../components/CategoryGrid';
import { BrandsGrid } from '../../components/BrandsGrid';
import { PremiumProductCarousel } from '../../components/PremiumProductGrid';
import { ShopCarousel } from '../../components/ShopCarousel';
import { LocationHeader } from '../../components/LocationHeader';


import { categories, products, shops, womenCategories, womenProducts, womenBrands, brands } from '../../data/mockData';
import { CONTAINER_PADDING } from '../../theme/layout';

// Men's Hero Banners
const menHeroBanners = [
  {
    id: 1,
    title: 'JAVINISHKA',
    subtitle: 'SHOP NOW LIVE',
    color: '#8B5CF6',
    icon: 'flash',
    cta: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop&crop=center&q=80'
  },
  {
    id: 2,
    title: 'New Collection',
    subtitle: 'Discover latest trends',
    color: '#EC4899',
    icon: 'sparkles',
    cta: 'Explore',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=400&fit=crop&crop=center&q=80'
  },
  {
    id: 3,
    title: 'Premium Brands',
    subtitle: 'Authentic fashion delivered fast',
    color: '#6366F1',
    icon: 'star',
    cta: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&h=400&fit=crop&crop=center&q=80'
  },
];

// Women's Hero Banners
const womenHeroBanners = [
  {
    id: 1,
    title: 'NEW ARRIVALS',
    subtitle: 'Discover Latest Fashion',
    color: '#EC4899',
    icon: 'sparkles',
    cta: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=400&fit=crop&crop=center&q=80'
  },
  {
    id: 2,
    title: 'LUXURY COLLECTION',
    subtitle: 'Premium Designer Wear',
    color: '#C084FC',
    icon: 'star',
    cta: 'Explore',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=400&fit=crop&crop=center&q=80'
  },
  {
    id: 3,
    title: 'SUMMER VIBES',
    subtitle: 'Fresh & Trendy Styles',
    color: '#F472B6',
    icon: 'sunny',
    cta: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=400&fit=crop&crop=center&q=80'
  },
];

export const HomeScreen = ({ navigation }) => {
  const { user, isAuthenticated } = useAuthStore();
  const { getItemCount } = useCartStore();
  const { items: recentViewed, initRecent } = useRecentViewedStore();
  const { unreadCount, initNotifications } = useNotificationStore();
  const { isDark } = useThemeStore();
  const [selectedGender, setSelectedGender] = useState('men');
  const [location, setLocation] = useState('Shreepal Complex, Suren Road');
  const [refreshing, setRefreshing] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const scrollViewRef = useRef(null);

  // Dynamic colors based on gender and theme
  const baseColors = isDark ? darkColors : lightColors;
  const colors = selectedGender === 'women'
    ? {
      ...baseColors,
      primary: '#EC4899',
      primaryLight: '#F472B6',
      accent: '#C084FC',
    }
    : baseColors;

  // Dynamic content based on gender
  const currentCategories = selectedGender === 'women' ? womenCategories : categories;
  const currentProducts = selectedGender === 'women' ? womenProducts : products;
  const currentBrands = selectedGender === 'women' ? womenBrands : brands;
  const currentHeroBanners = selectedGender === 'women' ? womenHeroBanners : menHeroBanners;

  const { selectedAddress, setGuestAddress } = useAddressStore();
  const { getCurrentLocation } = useLocationStore();

  useEffect(() => {
    initRecent();
    initNotifications();

    const initLocation = async () => {
      // If no address selected (even for guest), try to detect
      if (!selectedAddress) {
        try {
          // Auto-detect location
          const location = await getCurrentLocation();
          if (location) {
            setGuestAddress({
              address: location.address,
              coordinates: {
                latitude: location.latitude,
                longitude: location.longitude,
              },
            });
          }
        } catch (error) {
          console.log('Auto-detect location failed:', error);
        }
      }
    };

    initLocation();
  }, []);

  // Dynamic offers based on gender
  const currentOffers = selectedGender === 'women'
    ? [
      {
        id: 1,
        title: 'Extra ₹1500 Off',
        subtitle: 'On Cart Value ₹3499+',
        discount: null,
        color1: '#EC4899',
        color2: '#F472B6',
        icon: 'sparkles',
      },
      {
        id: 2,
        title: 'Extra ₹800 Off',
        subtitle: 'On Cart Value ₹1999+',
        discount: null,
        color1: '#C084FC',
        color2: '#EC4899',
        icon: 'star',
      },
      {
        id: 3,
        title: 'Extra ₹400 Off',
        subtitle: 'On Cart Value ₹1299+',
        discount: null,
        color1: '#F472B6',
        color2: '#F9A8D4',
        icon: 'heart',
      },
    ]
    : [
      {
        id: 1,
        title: 'Extra ₹1000 Off',
        subtitle: 'On Cart Value ₹2499+',
        discount: null,
        color1: '#8B5CF6',
        color2: '#EC4899',
        icon: 'pricetag',
      },
      {
        id: 2,
        title: 'Extra ₹500 Off',
        subtitle: 'On Cart Value ₹1499+',
        discount: null,
        color1: '#6366F1',
        color2: '#8B5CF6',
        icon: 'pricetag',
      },
      {
        id: 3,
        title: 'Extra ₹250 Off',
        subtitle: 'On Cart Value ₹999+',
        discount: null,
        color1: '#EC4899',
        color2: '#F472B6',
        icon: 'pricetag',
      },
    ];



  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate refresh (in real app, fetch new data)
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header with Location and Actions */}
      <LinearGradient
        colors={selectedGender === 'women'
          ? ['rgba(236, 72, 153, 0.2)', 'rgba(244, 114, 182, 0.1)', 'rgba(15, 23, 42, 0)']
          : ['rgba(99, 102, 241, 0.2)', 'rgba(139, 92, 246, 0.1)', 'rgba(15, 23, 42, 0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.header}
      >
        <LocationHeader style={styles.locationHeader} />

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
            <Ionicons name="heart-outline" size={22} color={selectedGender === 'women' ? colors.primary : colors.text} />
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
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              if (!isAuthenticated) {
                setShowLoginModal(true);
              } else {
                navigation.navigate('Notifications');
              }
            }}
            style={styles.iconButton}
          >
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
            {unreadCount > 0 && (
              <View style={[styles.notificationBadge, { backgroundColor: colors.error }]}>
                <Text style={styles.notificationBadgeText}>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <SmoothScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { backgroundColor: colors.background }]}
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
        {/* Gender Toggle */}
        <View style={[styles.genderToggleContainer, { marginBottom: spacing.xs }]}>
          <GenderToggle
            selectedGender={selectedGender}
            onGenderChange={setSelectedGender}
          />
        </View>

        {/* Hero Carousel - Enhanced with Parallax */}
        <AnimatedSection delay={100} style={{ marginBottom: 0 }}>
          <View style={{ marginBottom: -spacing.md }}>
            <EnhancedHeroCarousel
              banners={currentHeroBanners}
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
            offers={currentOffers}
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
            subtitle={selectedGender === 'women' ? 'Explore our curated collections' : 'Browse our curated collections'}
            icon="grid-outline"
            rightAction
            rightActionLabel="View All"
            onRightActionPress={() => navigation.navigate('ProductListing', { category: 'All Categories' })}
          />
          <CategoryGrid
            categories={currentCategories}
            onCategoryPress={(category) => {
              try {
                console.log('HomeScreen CategoryGrid navigating to ProductListing with category:', category.name);
                navigation.navigate('ProductListing', { category: category.name });
              } catch (error) {
                console.error('HomeScreen CategoryGrid navigation error:', error);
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
            brands={currentBrands}
            onBrandPress={(brand) => {
              navigation.navigate('ProductListing', { brand: brand.name });
            }}
          />
        </View>

        {/* Shopkeepers/Boutiques Near You */}
        <View style={[styles.section, { marginBottom: spacing.sm }]}>
          <View style={styles.sectionHeaderWithBadge}>
            <View style={styles.sectionHeaderLeft}>
              <SectionTitle
                title={selectedGender === 'women' ? 'Boutiques Near You' : 'Shopkeepers Near You'}
                subtitle={selectedGender === 'women' ? 'Shop from verified local boutiques' : 'Shop from verified local stores'}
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

        {/* For You / Trending */}
        <View style={[styles.section, { marginBottom: spacing.sm }]}>
          <View style={styles.sectionHeaderWithBadge}>
            <View style={styles.sectionHeaderLeft}>
              <SectionTitle
                title={selectedGender === 'women' ? 'Trending Now' : 'For You'}
                subtitle={selectedGender === 'women' ? "What's hot this season" : 'Personalized picks for you'}
                style={{ marginBottom: 0 }}
              />
            </View>
            <View style={styles.sectionHeaderRight}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('ProductListing', { category: selectedGender === 'women' ? 'Trending' : 'For You' })}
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
            products={currentProducts.slice(0, 10)}
            onProductPress={(product) => {
              try {
                console.log('HomeScreen PremiumProductCarousel navigating to ProductDetail with product:', product.id);
                navigation.navigate('ProductDetail', { product });
              } catch (error) {
                console.error('HomeScreen PremiumProductCarousel navigation error:', error);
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
            products={currentProducts.filter((p) => p.originalPrice > p.price).slice(0, 10)}
            onProductPress={(product) => {
              try {
                console.log('HomeScreen Offers PremiumProductCarousel navigating to ProductDetail with product:', product.id);
                navigation.navigate('ProductDetail', { product });
              } catch (error) {
                console.error('HomeScreen Offers PremiumProductCarousel navigation error:', error);
                alert('Navigation error: ' + error.message);
              }
            }}
          />
        </View>

        {recentViewed && recentViewed.length > 0 && (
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
                    console.log('HomeScreen Recent PremiumProductCarousel navigating to ProductDetail with product:', product.id);
                    navigation.navigate('ProductDetail', { product });
                  } catch (error) {
                    console.error('HomeScreen Recent PremiumProductCarousel navigation error:', error);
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
      {
        getItemCount() > 0 && (
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.cartButton, {
              backgroundColor: colors.primary,
              ...Platform.select({
                web: {
                  boxShadow: selectedGender === 'women'
                    ? '0 6px 20px rgba(236, 72, 153, 0.4), 0 2px 8px rgba(236, 72, 153, 0.3)'
                    : '0 6px 20px rgba(99, 102, 241, 0.4), 0 2px 8px rgba(99, 102, 241, 0.3)',
                },
                default: {},
              }),
            }]}
            onPress={() => navigation.navigate('Bag')}
          >
            <Ionicons name="cart" size={22} color={isDark ? colors.background : '#FFFFFF'} />
            <View
              style={[
                styles.cartBadge,
                {
                  backgroundColor: selectedGender === 'women'
                    ? (colors.accent || colors.primary)
                    : colors.secondary,
                  borderColor: colors.card,
                },
              ]}
            >
              <Text style={styles.cartBadgeText}>{getItemCount()}</Text>
            </View>
          </TouchableOpacity>
        )
      }

      <LoginModal
        visible={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSuccess={() => setShowLoginModal(false)}
      />
    </SafeAreaView >
  );
};

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2; // Proper 2-column grid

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
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  locationHeader: {
    flex: 1,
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
  notificationIconContainer: {
    position: 'relative',
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 20,
    height: 20,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  scrollContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
    maxWidth: '100%',
    overflow: 'hidden',
  },
  genderToggleContainer: {
    paddingHorizontal: CONTAINER_PADDING,
    marginBottom: spacing.md,
  },

  section: {
    marginBottom: spacing.md, // Reduced from standard layout
    paddingHorizontal: CONTAINER_PADDING,
  },
  sectionFullWidth: {
    marginBottom: spacing.sm, // Tighter spacing for full-width sections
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

  shopsList: {
    marginLeft: -spacing.lg,
    paddingLeft: spacing.lg,
  },

  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  productCard: {
    width: cardWidth,
    marginBottom: 0,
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
    elevation: 10,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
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

