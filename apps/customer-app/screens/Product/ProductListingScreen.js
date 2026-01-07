import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { SearchBar } from '../../components/SearchBar';
import { ProductCard } from '../../components/ProductCard';
import { FilterModal } from '../../components/FilterModal';
import { products } from '../../data/mockData';

const sortOptions = [
  { label: 'Price: Low to High', value: 'price_low' },
  { label: 'Price: High to Low', value: 'price_high' },
  { label: 'Rating: High to Low', value: 'rating' },
  { label: 'Newest First', value: 'newest' },
  { label: 'Popular', value: 'popular' },
  { label: 'Distance: Nearest', value: 'distance' },
];

export const ProductListingScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [sortBy, setSortBy] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOptions, setFilterOptions] = useState(null);

  // Debug logging
  console.log('ProductListingScreen rendering...', {
    category: route?.params?.category,
    productsCount: products?.length || 0,
    navigation: !!navigation,
  });

  let displayProducts = products;

  if (route?.params?.category) {
    const categoryParam = route.params.category;
    if (categoryParam === 'Shops' || categoryParam === 'Recommended' || categoryParam === 'Trending') {
      // For these special categories, show all products
      displayProducts = products;
    } else {
      displayProducts = products.filter((p) => p.category === categoryParam);
    }
  }

  if (searchQuery) {
    displayProducts = displayProducts.filter(
      (p) => p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Apply filters
  if (filterOptions) {
    displayProducts = displayProducts.filter((p) => {
      if (filterOptions.priceRange) {
        if (p.price < filterOptions.priceRange.min || p.price > filterOptions.priceRange.max) {
          return false;
        }
      }
      if (filterOptions.brands && filterOptions.brands.length > 0) {
        if (!filterOptions.brands.includes(p.shop)) return false;
      }
      if (filterOptions.sizes && filterOptions.sizes.length > 0) {
        if (!p.sizes || !p.sizes.some(s => filterOptions.sizes.includes(s))) return false;
      }
      if (filterOptions.colors && filterOptions.colors.length > 0) {
        if (!p.colors || !p.colors.some(c => filterOptions.colors.includes(c))) return false;
      }
      if (filterOptions.discount) {
        const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
        if (discount < filterOptions.discount) return false;
      }
      if (filterOptions.rating) {
        if (p.rating < filterOptions.rating) return false;
      }
      return true;
    });
  }

  // Apply sorting
  if (sortBy) {
    displayProducts = [...displayProducts].sort((a, b) => {
      switch (sortBy.value) {
        case 'price_low':
          return a.price - b.price;
        case 'price_high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.id.localeCompare(a.id);
        default:
          return 0;
      }
    });
  }

  const handleApplyFilters = (filters) => {
    setFilterOptions(filters);
  };

  const renderProduct = ({ item }) => (
    <View style={styles.productWrapper}>
      <ProductCard
        product={item}
        onPress={() => {
          try {
            console.log('Navigating to ProductDetail with product:', item.id);
            navigation.navigate('ProductDetail', { product: item });
          } catch (error) {
            console.error('ProductListing navigation error:', error);
          }
        }}
      />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity 
          onPress={() => {
            try {
              console.log('ProductListing going back...');
              navigation.goBack();
            } catch (error) {
              console.error('ProductListing back navigation error:', error);
            }
          }} 
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {route?.params?.category || 'All Products'}
        </Text>
        <View style={styles.headerActions}>
          <TouchableOpacity activeOpacity={0.7}>
            <Ionicons name="grid-outline" size={22} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.filters}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        <View style={styles.filterButtons}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowFilterModal(true)}
            style={[
              styles.filterButton,
              {
                backgroundColor: filterOptions ? colors.primary + '20' : colors.surface,
                borderColor: filterOptions ? colors.primary : colors.border,
              },
            ]}
          >
            <Ionicons
              name="options-outline"
              size={18}
              color={filterOptions ? colors.primary : colors.text}
            />
            <Text
              style={[
                styles.filterText,
                { color: filterOptions ? colors.primary : colors.text, fontWeight: filterOptions ? '700' : '600' },
              ]}
            >
              Filter
              {filterOptions && Object.values(filterOptions).some(v => Array.isArray(v) ? v.length > 0 : v) && ' ✓'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowFilters(!showFilters)}
            style={[
              styles.filterButton,
              {
                backgroundColor: sortBy ? colors.primary + '20' : colors.surface,
                borderColor: sortBy ? colors.primary : colors.border,
              },
            ]}
          >
            <Ionicons
              name="swap-vertical-outline"
              size={18}
              color={sortBy ? colors.primary : colors.text}
            />
            <Text
              style={[
                styles.filterText,
                { color: sortBy ? colors.primary : colors.text, fontWeight: sortBy ? '700' : '600' },
              ]}
            >
              {sortBy ? sortBy.label : 'Sort'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {showFilters && (
        <View style={[styles.sortModal, { backgroundColor: colors.card }]}>
          <View style={styles.sortModalHeader}>
            <Text style={[styles.filterTitle, { color: colors.text }]}>Sort By</Text>
            <TouchableOpacity onPress={() => setShowFilters(false)}>
              <Ionicons name="close" size={22} color={colors.text} />
            </TouchableOpacity>
          </View>
          {sortOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              onPress={() => {
                setSortBy(sortBy?.value === option.value ? null : option);
                setShowFilters(false);
              }}
              style={[
                styles.sortOption,
                {
                  backgroundColor: sortBy?.value === option.value ? colors.primary + '20' : 'transparent',
                },
              ]}
            >
              <Text
                style={[
                  styles.sortOptionText,
                  {
                    color: colors.text,
                    fontWeight: sortBy?.value === option.value ? '700' : '500',
                  },
                ]}
              >
                {option.label}
              </Text>
              {sortBy?.value === option.value && (
                <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {displayProducts.length === 0 && (
        <View style={styles.emptyContainer}>
          <Ionicons name="search-outline" size={64} color={colors.textSecondary} />
          <Text style={[styles.emptyText, { color: colors.text }]}>No products found</Text>
          <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
            Try adjusting your filters or search
          </Text>
        </View>
      )}

      <FlatList
        data={displayProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={null}
      />

      <FilterModal
        visible={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        onApply={handleApplyFilters}
        products={displayProducts}
      />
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
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  filters: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  filterButtons: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 12,
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    gap: 6,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  sortModal: {
    marginHorizontal: 16,
    marginTop: 8,
    padding: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  sortModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  sortOptionText: {
    fontSize: 15,
  },
  list: {
    padding: 16,
    paddingTop: 8,
  },
  row: {
    justifyContent: 'space-between',
  },
  productWrapper: {
    width: '48%',
    marginBottom: 16,
  },
  emptyContainer: {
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
});

