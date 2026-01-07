import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const FilterModal = ({ visible, onClose, onApply, products = [] }) => {
  const { isDark } = useThemeStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;

  // Extract unique brands, sizes, colors from products
  const brands = [...new Set(products.map(p => p.shop || p.brand).filter(Boolean))];
  const sizes = [...new Set(products.flatMap(p => p.sizes || []).filter(Boolean))];
  const colors_list = [...new Set(products.flatMap(p => {
    if (!p.colors) return [];
    return p.colors.map(color => typeof color === 'string' ? color : color.name);
  }).filter(Boolean))];

  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [discountFilter, setDiscountFilter] = useState(null);
  const [ratingFilter, setRatingFilter] = useState(null);

  const maxPrice = Math.max(...products.map(p => p.price), 10000);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const handleApply = () => {
    onApply({
      priceRange,
      brands: selectedBrands,
      sizes: selectedSizes,
      colors: selectedColors,
      discount: discountFilter,
      rating: ratingFilter,
    });
    onClose();
  };

  const handleReset = () => {
    setPriceRange({ min: 0, max: maxPrice });
    setSelectedBrands([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setDiscountFilter(null);
    setRatingFilter(null);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedBrands.length > 0) count++;
    if (selectedSizes.length > 0) count++;
    if (selectedColors.length > 0) count++;
    if (discountFilter) count++;
    if (ratingFilter) count++;
    return count;
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContainer, { backgroundColor: colors.card }]}>
          <SafeAreaView style={styles.container}>
            <View style={[styles.header, { borderBottomColor: colors.border }]}>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
              <Text style={[styles.headerTitle, { color: colors.text }]}>Filters</Text>
              <TouchableOpacity onPress={handleReset}>
                <Text style={[styles.resetText, { color: colors.primary }]}>Reset</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
              {/* Price Range */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Price Range</Text>
                <View style={styles.priceRangeContainer}>
                  <View style={[styles.priceInput, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Min</Text>
                    <Text style={[styles.priceValue, { color: colors.text }]}>₹{priceRange.min}</Text>
                  </View>
                  <View style={styles.priceSeparator} />
                  <View style={[styles.priceInput, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Max</Text>
                    <Text style={[styles.priceValue, { color: colors.text }]}>₹{priceRange.max}</Text>
                  </View>
                </View>
                <View style={styles.quickPriceButtons}>
                  {[
                    { label: 'Under ₹500', min: 0, max: 500 },
                    { label: '₹500 - ₹1000', min: 500, max: 1000 },
                    { label: '₹1000 - ₹2500', min: 1000, max: 2500 },
                    { label: 'Above ₹2500', min: 2500, max: maxPrice },
                  ].map((range) => (
                    <TouchableOpacity
                      key={range.label}
                      onPress={() => setPriceRange({ min: range.min, max: range.max })}
                      style={[
                        styles.quickPriceBtn,
                        {
                          backgroundColor: priceRange.min === range.min ? colors.primary + '20' : colors.surface,
                          borderColor: priceRange.min === range.min ? colors.primary : colors.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.quickPriceText,
                          { color: priceRange.min === range.min ? colors.primary : colors.text },
                        ]}
                      >
                        {range.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Brand */}
              {brands.length > 0 && (
                <View style={styles.section}>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>Brand</Text>
                  <View style={styles.chipContainer}>
                    {brands.map((brand) => (
                      <TouchableOpacity
                        key={brand}
                        onPress={() => toggleBrand(brand)}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: selectedBrands.includes(brand) ? colors.primary : colors.surface,
                            borderColor: selectedBrands.includes(brand) ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            { color: selectedBrands.includes(brand) ? (isDark ? colors.background : '#FFFFFF') : colors.text },
                          ]}
                        >
                          {brand}
                        </Text>
                        {selectedBrands.includes(brand) && (
                          <Ionicons name="checkmark" size={16} color={isDark ? colors.background : '#FFFFFF'} style={styles.chipIcon} />
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {/* Size */}
              {sizes.length > 0 && (
                <View style={styles.section}>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>Size</Text>
                  <View style={styles.chipContainer}>
                    {sizes.map((size) => (
                      <TouchableOpacity
                        key={size}
                        onPress={() => toggleSize(size)}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: selectedSizes.includes(size) ? colors.primary : colors.surface,
                            borderColor: selectedSizes.includes(size) ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            { color: selectedSizes.includes(size) ? (isDark ? colors.background : '#FFFFFF') : colors.text },
                          ]}
                        >
                          {size}
                        </Text>
                        {selectedSizes.includes(size) && (
                          <Ionicons name="checkmark" size={16} color={isDark ? colors.background : '#FFFFFF'} style={styles.chipIcon} />
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {/* Color */}
              {colors_list.length > 0 && (
                <View style={styles.section}>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>Color</Text>
                  <View style={styles.chipContainer}>
                    {colors_list.map((color) => (
                      <TouchableOpacity
                        key={color}
                        onPress={() => toggleColor(color)}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: selectedColors.includes(color) ? colors.primary : colors.surface,
                            borderColor: selectedColors.includes(color) ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            { color: selectedColors.includes(color) ? (isDark ? colors.background : '#FFFFFF') : colors.text },
                          ]}
                        >
                          {color}
                        </Text>
                        {selectedColors.includes(color) && (
                          <Ionicons name="checkmark" size={16} color={isDark ? colors.background : '#FFFFFF'} style={styles.chipIcon} />
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {/* Discount */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Discount</Text>
                <View style={styles.radioContainer}>
                  {[10, 20, 30, 40, 50].map((discount) => (
                    <TouchableOpacity
                      key={discount}
                      onPress={() => setDiscountFilter(discountFilter === discount ? null : discount)}
                      style={styles.radioOption}
                    >
                      <View
                        style={[
                          styles.radioCircle,
                          {
                            borderColor: discountFilter === discount ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        {discountFilter === discount && (
                          <View style={[styles.radioInner, { backgroundColor: colors.primary }]} />
                        )}
                      </View>
                      <Text style={[styles.radioText, { color: colors.text }]}>{discount}% and above</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Rating */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Rating</Text>
                <View style={styles.radioContainer}>
                  {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                    <TouchableOpacity
                      key={rating}
                      onPress={() => setRatingFilter(ratingFilter === rating ? null : rating)}
                      style={styles.radioOption}
                    >
                      <View
                        style={[
                          styles.radioCircle,
                          {
                            borderColor: ratingFilter === rating ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        {ratingFilter === rating && (
                          <View style={[styles.radioInner, { backgroundColor: colors.primary }]} />
                        )}
                      </View>
                      <View style={styles.ratingOption}>
                        <Ionicons name="star" size={16} color={colors.secondary} />
                        <Text style={[styles.radioText, { color: colors.text }]}>{rating}+</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>

            <View style={[styles.footer, { borderTopColor: colors.border, backgroundColor: colors.card }]}>
              <TouchableOpacity
                onPress={handleReset}
                style={[styles.footerButton, styles.resetButton, { borderColor: colors.border }]}
              >
                <Text style={[styles.resetButtonText, { color: colors.text }]}>Reset All</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleApply}
                style={[styles.footerButton, styles.applyButton, { backgroundColor: colors.primary }]}
              >
                <Text style={[styles.applyButtonText, { color: isDark ? colors.background : '#FFFFFF' }]}>
                  Apply {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    height: '85%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  resetText: {
    fontSize: 14,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  priceRangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  priceInput: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  priceLabel: {
    fontSize: 11,
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  priceSeparator: {
    width: 20,
    height: 1,
    backgroundColor: '#DDD',
  },
  quickPriceButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickPriceBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  quickPriceText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  chipIcon: {
    marginLeft: 6,
  },
  radioContainer: {
    gap: 12,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  radioText: {
    fontSize: 15,
    fontWeight: '500',
  },
  ratingOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    ...Platform.select({
      web: {
        boxShadow: '0 -2px 8px rgba(0,0,0,0.1)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 8,
      },
    }),
  },
  footerButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    borderWidth: 1.5,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  applyButton: {
    ...Platform.select({
      web: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
      },
    }),
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});

