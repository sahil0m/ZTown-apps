import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ShopProductCard } from './ShopProductCard';
import { spacing } from '../theme/spacing';
import { ConstrainedScrollView } from './ConstrainedScrollView';

/**
 * Shop Carousel Component
 * Displays shops using product card structure for consistency
 */
export const ShopCarousel = ({ 
  shops = [], 
  onShopPress,
}) => {
  return (
    <View style={styles.carouselContainer}>
      <ConstrainedScrollView>
        {shops.map((shop, index) => (
          <View key={shop.id} style={styles.carouselShopCard}>
            <ShopProductCard
              shop={shop}
              onPress={() => onShopPress?.(shop)}
              index={index}
            />
          </View>
        ))}
      </ConstrainedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    marginBottom: 0,
  },
  carouselShopCard: {
    width: 160, // Same as product carousel
    marginRight: spacing.md,
  },
});