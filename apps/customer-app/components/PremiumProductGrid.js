import React from 'react';
import { View, StyleSheet } from 'react-native';
import { EnhancedProductCard } from './EnhancedProductCard';
import { cardDimensions, CARD_GAP } from '../theme/layout';
import { spacing } from '../theme/spacing';
import { ConstrainedScrollView } from './ConstrainedScrollView';

/**
 * Premium Product Grid Component
 * Professional 2-column grid with perfect alignment
 */
export const PremiumProductGrid = ({ 
  products = [], 
  onProductPress, 
  numColumns = 2,
  horizontal = false,
  showsHorizontalScrollIndicator = false 
}) => {
  if (horizontal) {
    return (
      <ConstrainedScrollView>
        {products.map((product, index) => (
          <View key={product.id} style={styles.horizontalProductCard}>
            <EnhancedProductCard
              product={product}
              onPress={() => onProductPress?.(product)}
              index={index}
            />
          </View>
        ))}
      </ConstrainedScrollView>
    );
  }

  // Grid layout
  const rows = [];
  for (let i = 0; i < products.length; i += numColumns) {
    rows.push(products.slice(i, i + numColumns));
  }

  return (
    <View style={styles.gridContainer}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.gridRow}>
          {row.map((product, columnIndex) => (
            <View key={product.id} style={styles.gridProductCard}>
              <EnhancedProductCard
                product={product}
                onPress={() => onProductPress?.(product)}
                index={rowIndex * numColumns + columnIndex}
              />
            </View>
          ))}
          {/* Fill empty spaces in incomplete rows */}
          {row.length < numColumns && 
            Array.from({ length: numColumns - row.length }).map((_, index) => (
              <View key={`empty-${index}`} style={styles.gridProductCard} />
            ))
          }
        </View>
      ))}
    </View>
  );
};

/**
 * Premium Product Carousel
 * Horizontal scrolling product cards
 */
export const PremiumProductCarousel = ({ 
  products = [], 
  onProductPress,
  title,
  subtitle 
}) => {
  return (
    <View style={styles.carouselContainer}>
      <ConstrainedScrollView>
        {products.map((product, index) => (
          <View key={product.id} style={styles.carouselProductCard}>
            <EnhancedProductCard
              product={product}
              onPress={() => onProductPress?.(product)}
              index={index}
            />
          </View>
        ))}
      </ConstrainedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  // Grid styles
  gridContainer: {
    marginBottom: spacing.md,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  gridProductCard: {
    width: cardDimensions.product.width,
  },
  
  // Horizontal scroll styles
  horizontalProductCard: {
    width: cardDimensions.product.width,
    marginRight: CARD_GAP,
  },
  
  // Carousel styles
  carouselContainer: {
    marginBottom: 0,
  },
  carouselProductCard: {
    width: 160, // Smaller for better fit
    marginRight: spacing.md,
  },
});