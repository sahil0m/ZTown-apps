import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { OrderTracker } from '../../components/OrderTracker';

export const OrderDetailScreen = ({ navigation, route }) => {
  const { order, orderId } = route.params || {};
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  
  // If orderId is provided, find the order (for notification navigation)
  const displayOrder = order || (orderId ? { id: orderId, status: 'delivered', items: [], total: 0, deliveryAddress: '123 Main St, City' } : null);
  
  if (!displayOrder) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <View style={[styles.header, { backgroundColor: colors.card }]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Order Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.text }]}>Order not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Order Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.content, { backgroundColor: colors.card }]}>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Status</Text>
            <OrderTracker status={displayOrder.status} />
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Items</Text>
            {displayOrder.items && displayOrder.items.length > 0 ? (
              displayOrder.items.map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <Text style={[styles.itemText, { color: colors.text }]}>
                    {item.name} × {item.quantity}
                  </Text>
                  <Text style={[styles.itemPrice, { color: colors.text }]}>₹{item.price}</Text>
                </View>
              ))
            ) : (
              <Text style={[styles.noItems, { color: colors.textSecondary }]}>No items found</Text>
            )}
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Delivery Address</Text>
            <View style={[styles.addressCard, { backgroundColor: colors.surface }]}>
              <Ionicons name="location" size={20} color={colors.primary} />
              <Text style={[styles.addressText, { color: colors.text }]}>
                {displayOrder.deliveryAddress || 'Address not available'}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Subtotal</Text>
              <Text style={[styles.priceValue, { color: colors.text }]}>₹{displayOrder.total || 0}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Delivery</Text>
              <Text style={[styles.priceValue, { color: colors.text }]}>FREE</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.priceRow}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
              <Text style={[styles.totalValue, { color: colors.text }]}>₹{displayOrder.total || 0}</Text>
            </View>
          </View>

          {displayOrder.status === 'delivered' && (
            <TouchableOpacity
              style={[styles.returnButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => navigation.navigate('Returns', { order: displayOrder })}
            >
              <Ionicons name="return-down-back-outline" size={20} color={colors.primary} />
              <Text style={[styles.returnButtonText, { color: colors.primary }]}>Return Item</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  placeholder: {
    width: 24,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  content: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 48,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
  },
  noItems: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemText: {
    fontSize: 15,
    flex: 1,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '600',
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  addressText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  returnButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
  },
  returnButtonText: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
});

