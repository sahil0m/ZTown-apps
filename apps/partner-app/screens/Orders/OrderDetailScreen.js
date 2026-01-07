import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';

export const OrderDetailScreen = ({ route, navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const { orderId } = route.params || {};

  const orderData = {
    id: orderId || 'order-001',
    customerName: 'Priya Sharma',
    customerPhone: '+91 98765 43210',
    status: 'pending',
    items: [
      { id: 1, name: 'Cotton T-Shirt', size: 'M', color: 'Blue', qty: 2, price: 499 },
      { id: 2, name: 'Denim Jeans', size: 'L', color: 'Black', qty: 1, price: 1299 },
    ],
    subtotal: 2297,
    tax: 202,
    total: 2499,
    address: '123, MG Road, Bangalore, Karnataka - 560001',
    orderDate: '10 mins ago',
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return colors.warning;
      case 'confirmed': return colors.info;
      case 'ready': return colors.success;
      case 'completed': return colors.success;
      default: return colors.textSecondary;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Order Status */}
        <View style={[styles.statusCard, { backgroundColor: colors.surface }]}>
          <View style={styles.statusHeader}>
            <Text style={[styles.orderId, { color: colors.textSecondary }]}>Order #{orderData.id}</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(orderData.status) + '20' }]}>
              <Text style={[styles.statusText, { color: getStatusColor(orderData.status) }]}>
                {orderData.status.toUpperCase()}
              </Text>
            </View>
          </View>
          <Text style={[styles.orderTime, { color: colors.textSecondary }]}>{orderData.orderDate}</Text>
        </View>

        {/* Customer Info */}
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Customer Details</Text>
          <View style={styles.infoRow}>
            <Ionicons name="person" size={20} color={brandColors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>{orderData.customerName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call" size={20} color={brandColors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>{orderData.customerPhone}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={20} color={brandColors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>{orderData.address}</Text>
          </View>
        </View>

        {/* Order Items */}
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Order Items</Text>
          {orderData.items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <View style={styles.itemInfo}>
                <Text style={[styles.itemName, { color: colors.text }]}>{item.name}</Text>
                <Text style={[styles.itemDetails, { color: colors.textSecondary }]}>
                  Size: {item.size} • Color: {item.color} • Qty: {item.qty}
                </Text>
              </View>
              <Text style={[styles.itemPrice, { color: colors.text }]}>₹{item.price * item.qty}</Text>
            </View>
          ))}
        </View>

        {/* Price Breakdown */}
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Price Details</Text>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.priceValue, { color: colors.text }]}>₹{orderData.subtotal}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Tax & Fees</Text>
            <Text style={[styles.priceValue, { color: colors.text }]}>₹{orderData.tax}</Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total Amount</Text>
            <Text style={[styles.totalValue, { color: brandColors.primary }]}>₹{orderData.total}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.error + '20' }]}
          activeOpacity={0.8}
        >
          <Text style={[styles.actionButtonText, { color: colors.error }]}>Reject</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[brandColors.gradientStart, brandColors.primary]}
            style={styles.actionButtonGradient}
          >
            <Text style={styles.actionButtonTextWhite}>Accept Order</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 20 },
  statusCard: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: {
    fontSize: 14,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  orderTime: {
    fontSize: 13,
  },
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemDetails: {
    fontSize: 13,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    paddingVertical: 16,
    textAlign: 'center',
  },
  actionButtonTextWhite: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
