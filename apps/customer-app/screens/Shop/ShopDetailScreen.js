import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { ProductCard } from '../../components/ProductCard';
import { products, shops } from '../../data/mockData';
import { useFirstMount } from '../../hooks/useFirstMount';

const { width } = Dimensions.get('window');

export const ShopDetailScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const isFirstMount = useFirstMount();
  const shopId = route?.params?.shopId;
  const shop = shops.find(s => s.id === shopId) || shops[0];
  const shopProducts = products.filter(p => p.shop === shop.name);
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'Clothing', 'Footwear', 'Accessories'];

  const filteredProducts = selectedFilter === 'All'
    ? shopProducts
    : shopProducts.filter(p => p.category === selectedFilter);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.headerImageContainer}>
        <Image
          source={{ uri: shop.image }}
          style={styles.headerImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', colors.background]}
          style={styles.headerGradient}
        />
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            styles.backButton,
            {
              backgroundColor: isDark ? 'rgba(30,30,30,0.95)' : 'rgba(255,255,255,0.98)',
              borderColor: isDark ? colors.border : 'rgba(0,0,0,0.1)',
            },
          ]}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Animated.View entering={isFirstMount ? FadeInUp.delay(50).duration(200) : undefined} style={styles.shopInfo}>
          <View style={styles.shopHeader}>
            <View style={styles.shopDetails}>
              <Text style={[styles.shopName, { color: colors.text }]}>{shop.name}</Text>
              <View style={styles.shopMeta}>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={16} color={colors.secondary} />
                  <Text style={[styles.rating, { color: colors.text }]}>{shop.rating}</Text>
                </View>
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                  • {shop.distance} • {shop.category}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.shareButton, { backgroundColor: colors.primary + '15' }]}
            >
              <Ionicons name="share-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.features}>
            <View style={[styles.feature, { backgroundColor: colors.surface }]}>
              <Ionicons name="time-outline" size={20} color={colors.primary} />
              <Text style={[styles.featureText, { color: colors.text }]}>{shop.deliveryTime}</Text>
            </View>
            <View style={[styles.feature, { backgroundColor: colors.surface }]}>
              <Ionicons name="location-outline" size={20} color={colors.primary} />
              <Text style={[styles.featureText, { color: colors.text }]}>{shop.distance}</Text>
            </View>
            <View style={[styles.feature, { backgroundColor: colors.surface }]}>
              <Ionicons name="checkmark-circle-outline" size={20} color={colors.primary} />
              <Text style={[styles.featureText, { color: colors.text }]}>Verified</Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={isFirstMount ? FadeInUp.delay(100).duration(200) : undefined} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {shopProducts.length} Products Available
          </Text>
        </Animated.View>

        {shopProducts.length > 0 && (
          <Animated.View entering={isFirstMount ? FadeInUp.delay(150).duration(200) : undefined}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filtersContainer}
              contentContainerStyle={styles.filtersContent}
            >
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  activeOpacity={0.7}
                  onPress={() => setSelectedFilter(filter)}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: selectedFilter === filter ? colors.primary : colors.surface,
                      borderColor: selectedFilter === filter ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      {
                        color: selectedFilter === filter ? '#FFFFFF' : colors.text,
                        fontWeight: selectedFilter === filter ? '700' : '600',
                      },
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>
        )}

        <Animated.View entering={isFirstMount ? FadeInUp.delay(200).duration(200) : undefined} style={styles.productsSection}>
          {filteredProducts.length > 0 ? (
            <View style={styles.productsGrid}>
              {filteredProducts.map((product, index) => (
                <Animated.View
                  key={product.id}
                  entering={isFirstMount ? FadeInRight.delay(250 + index * 20).duration(200) : undefined}
                  style={styles.productCard}
                >
                  <ProductCard
                    product={product}
                    onPress={() => navigation.navigate('ProductDetail', { product })}
                  />
                </Animated.View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="search-outline" size={64} color={colors.textSecondary} />
              <Text style={[styles.emptyText, { color: colors.text }]}>No products found</Text>
              <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                Try a different filter
              </Text>
            </View>
          )}
        </Animated.View>
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const cardWidth = (width - 48) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerImageContainer: {
    width,
    height: 220,
    position: 'relative',
    zIndex: 100,
  },
  headerImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F5F5F5',
  },
  headerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 48 : 40,
    left: 12,
    borderRadius: 22,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    borderWidth: 0.5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 20,
  },
  shopInfo: {
    padding: 20,
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: 'transparent',
  },
  shopHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  shopDetails: {
    flex: 1,
  },
  shopName: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  shopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 195, 0, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
  },
  metaText: {
    fontSize: 13,
    fontWeight: '500',
  },
  shareButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  features: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  featureText: {
    fontSize: 13,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  filtersContainer: {
    marginLeft: 16,
    marginBottom: 20,
  },
  filtersContent: {
    paddingRight: 16,
  },
  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    marginRight: 10,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  productsSection: {
    paddingHorizontal: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: cardWidth,
    marginBottom: 16,
  },
  emptyContainer: {
    padding: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
});

