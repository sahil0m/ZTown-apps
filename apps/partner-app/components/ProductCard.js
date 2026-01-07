import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const ProductCard = ({ product, onPress, onEdit, onDelete }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  const totalStock = product.stock 
    ? Object.values(product.stock).reduce((sum, qty) => sum + qty, 0)
    : 0;

  const isLowStock = totalStock < 10;
  const isOutOfStock = totalStock === 0;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress?.(product)}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.badgeContainer}>
        {product.tryThenBuy && (
          <View style={[styles.badge, { backgroundColor: colors.secondary + '20' }]}>
            <Text style={[styles.badgeText, { color: colors.secondary }]}>
              Try Then Buy
            </Text>
          </View>
        )}
        {isOutOfStock && (
          <View style={[styles.badge, { backgroundColor: colors.error + '20' }]}>
            <Text style={[styles.badgeText, { color: colors.error }]}>
              Out of Stock
            </Text>
          </View>
        )}
        {isLowStock && !isOutOfStock && (
          <View style={[styles.badge, { backgroundColor: colors.warning + '20' }]}>
            <Text style={[styles.badgeText, { color: colors.warning }]}>
              Low Stock
            </Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        
        <View style={styles.priceContainer}>
          <Text style={[styles.price, { color: colors.text }]}>
            ₹{product.price.toLocaleString()}
          </Text>
          {product.originalPrice && (
            <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
              ₹{product.originalPrice.toLocaleString()}
            </Text>
          )}
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="pricetag" size={14} color={colors.textSecondary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {product.category}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="cube" size={14} color={colors.textSecondary} />
            <Text style={[styles.infoText, { color: isLowStock ? colors.warning : colors.textSecondary }]}>
              Stock: {totalStock}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onEdit?.(product)}
            style={[styles.actionButton, { backgroundColor: colors.primary + '20' }]}
          >
            <Ionicons name="create-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onDelete?.(product)}
            style={[styles.actionButton, { backgroundColor: colors.error + '20' }]}
          >
            <Ionicons name="trash-outline" size={18} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
    ...(Platform.select({
      web: {
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      },
    })),
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: '#F5F5F5',
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    gap: 6,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

