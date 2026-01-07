import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useThemeStore } from '../../store/useThemeStore';
import { useRecentViewedStore } from '../../store/useRecentViewedStore';
import { lightColors, darkColors } from '../../theme';
import { SearchBar } from '../../components/SearchBar';
import { ProductCard } from '../../components/ProductCard';
import { categories, products } from '../../data/mockData';
import { useFirstMount } from '../../hooks/useFirstMount';

const trendingSearches = ['T-Shirt', 'Jeans', 'Sneakers', 'Jacket', 'Shirt', 'Shorts'];
const suggestions = products.slice(0, 4);

export const SearchScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { items: recentViewed, initRecent } = useRecentViewedStore();
  const colors = isDark ? darkColors : lightColors;
  const isFirstMount = useFirstMount();
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches] = useState(['T-Shirt', 'Jeans', 'Shoes', 'Jacket']);

  // Debug logging
  console.log('SearchScreen rendering...', {
    searchQuery,
    recentViewedCount: recentViewed?.length || 0,
    navigation: !!navigation,
  });

  useEffect(() => {
    initRecent();
  }, []);

  const filteredProducts = searchQuery
    ? products.filter((p) => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.shop && p.shop.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.searchContainer}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        </View>
      </View>

      {!searchQuery && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Animated.View entering={isFirstMount ? FadeIn.delay(50).duration(200) : undefined} style={styles.recentSection}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Searches</Text>
              {recentSearches.length > 0 && (
                <TouchableOpacity>
                  <Text style={[styles.clearText, { color: colors.primary }]}>Clear</Text>
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.recentContainer}>
              {recentSearches.map((search, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSearchQuery(search)}
                  style={[styles.recentChip, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
                  <Text style={[styles.recentText, { color: colors.text }]}>{search}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={isFirstMount ? FadeIn.delay(100).duration(200) : undefined} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>🔥 Trending Searches</Text>
            <View style={styles.trendingContainer}>
              {trendingSearches.map((search, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSearchQuery(search)}
                  style={[styles.trendingChip, { backgroundColor: colors.primary + '15', borderColor: colors.primary + '30' }]}
                >
                  <Ionicons name="trending-up" size={16} color={colors.primary} />
                  <Text style={[styles.trendingText, { color: colors.primary }]}>{search}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={isFirstMount ? FadeIn.delay(150).duration(200) : undefined} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Browse Categories</Text>
            <View style={styles.categoriesContainer}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  onPress={() => navigation.navigate('ProductListing', { category: category.name })}
                  style={[styles.categoryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <Text style={styles.categoryIcon}>{category.icon}</Text>
                  <Text style={[styles.categoryText, { color: colors.text }]}>{category.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {recentViewed.length > 0 && (
            <Animated.View entering={isFirstMount ? FadeIn.delay(200).duration(200) : undefined} style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Recently Viewed</Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.recentViewedScroll}>
                {recentViewed.map((product) => (
                  <TouchableOpacity
                    key={product.id}
                    onPress={() => {
                      try {
                        console.log('Search navigating to ProductDetail:', product.id);
                        navigation.navigate('ProductDetail', { product });
                      } catch (error) {
                        console.error('Search navigation error:', error);
                      }
                    }}
                    style={styles.recentViewedCard}
                  >
                    <ProductCard 
                      product={product} 
                      onPress={() => {
                        try {
                          console.log('Search ProductCard navigating to ProductDetail:', product.id);
                          navigation.navigate('ProductDetail', { product });
                        } catch (error) {
                          console.error('Search ProductCard navigation error:', error);
                        }
                      }} 
                    />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </Animated.View>
          )}

          <Animated.View entering={isFirstMount ? FadeIn.delay(250).duration(200) : undefined} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Suggestions for You</Text>
            <View style={styles.suggestionsGrid}>
              {suggestions.map((product) => (
                <View key={product.id} style={styles.suggestionCard}>
                  <ProductCard product={product} onPress={() => navigation.navigate('ProductDetail', { product })} />
                </View>
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      )}

      {searchQuery && (
        <>
          <View style={[styles.resultsHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.resultsCount, { color: colors.text }]}>
              {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'} found
            </Text>
          </View>
          {filteredProducts.length > 0 ? (
            <FlatList
              data={filteredProducts}
              renderItem={({ item }) => (
                <View style={styles.productWrapper}>
                  <ProductCard
                    product={item}
                    onPress={() => navigation.navigate('ProductDetail', { product: item })}
                  />
                </View>
              )}
              keyExtractor={(item) => item.id}
              numColumns={2}
              columnWrapperStyle={styles.row}
              contentContainerStyle={styles.list}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={64} color={colors.textSecondary} />
              <Text style={[styles.emptyText, { color: colors.text }]}>No results found</Text>
              <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                Try a different search term
              </Text>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchContainer: {
    flex: 1,
    marginLeft: 12,
  },
  recentSection: {
    padding: 16,
    paddingBottom: 8,
  },
  section: {
    padding: 16,
    paddingTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '700',
  },
  recentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    gap: 6,
  },
  recentText: {
    fontSize: 14,
    fontWeight: '600',
  },
  trendingContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    gap: 6,
  },
  trendingText: {
    fontSize: 14,
    fontWeight: '700',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '47%',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '700',
  },
  recentViewedScroll: {
    marginLeft: -16,
    paddingLeft: 16,
  },
  recentViewedCard: {
    width: 220,
    marginRight: 12,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  suggestionCard: {
    width: '48%',
    marginBottom: 16,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  resultsCount: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 48,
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
  list: {
    padding: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  productWrapper: {
    width: '48%',
    marginBottom: 16,
  },
});

