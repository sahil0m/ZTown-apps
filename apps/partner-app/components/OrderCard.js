import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

const getStatusColor = (status, colors) => {
  switch (status) {
    case 'pending':
      return colors.warning;
    case 'confirmed':
      return colors.info;
    case 'preparing':
      return colors.secondary;
    case 'ready':
      return colors.success;
    case 'out_for_delivery':
      return colors.primary;
    case 'delivered':
      return colors.success;
    case 'cancelled':
      return colors.error;
    default:
      return colors.textSecondary;
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'pending':
      return 'time-outline';
    case 'confirmed':
      return 'checkmark-circle-outline';
    case 'preparing':
      return 'construct-outline';
    case 'ready':
      return 'checkmark-done-outline';
    case 'out_for_delivery':
      return 'bicycle-outline';
    case 'delivered':
      return 'checkmark-circle';
    case 'cancelled':
      return 'close-circle';
    default:
      return 'ellipse-outline';
  }
};

export const OrderCard = ({ order, onPress }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const statusColor = getStatusColor(order.status, colors);
  const statusIcon = getStatusIcon(order.status);

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.65}
      onPress={() => onPress?.(order)}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={styles.header}>
        <View style={styles.orderInfo}>
          <Text style={[styles.orderId, { color: colors.text }]}>
            {order.id}
          </Text>
          <Text style={[styles.time, { color: colors.textSecondary }]}>
            {formatTime(order.createdAt)}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
          <Ionicons name={statusIcon} size={14} color={statusColor} />
          <Text style={[styles.statusText, { color: statusColor }]}>
            {order.status.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.customerInfo}>
        <Ionicons name="person" size={16} color={colors.textSecondary} />
        <Text style={[styles.customerName, { color: colors.text }]}>
          {order.customerName}
        </Text>
        {order.tryThenBuy && (
          <View style={[styles.tryThenBuyBadge, { backgroundColor: colors.secondary + '20' }]}>
            <Text style={[styles.tryThenBuyText, { color: colors.secondary }]}>
              Try Then Buy
            </Text>
          </View>
        )}
      </View>

      <View style={styles.itemsContainer}>
        {order.items.slice(0, 2).map((item, index) => (
          <Text key={index} style={[styles.itemText, { color: colors.textSecondary }]}>
            {item.quantity}x {item.name} ({item.size})
          </Text>
        ))}
        {order.items.length > 2 && (
          <Text style={[styles.moreItems, { color: colors.textSecondary }]}>
            +{order.items.length - 2} more items
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <View>
          <Text style={[styles.amountLabel, { color: colors.textSecondary }]}>
            Order Value
          </Text>
          <Text style={[styles.amount, { color: colors.text }]}>
            ₹{order.finalAmount.toLocaleString()}
          </Text>
        </View>
        <View style={styles.footerActions}>
          <View style={styles.deliveryTimeContainer}>
            <Ionicons name="time" size={12} color={colors.textSecondary} />
            <Text style={[styles.deliveryTime, { color: colors.textSecondary }]}>
              {order.deliveryTime}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 14,
    ...(Platform.select({
      web: {
        boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.08)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
      },
    })),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 5,
    letterSpacing: 0.2,
  },
  time: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 5,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    letterSpacing: 0.1,
  },
  tryThenBuyBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tryThenBuyText: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  itemsContainer: {
    marginBottom: 14,
    paddingLeft: 24,
  },
  itemText: {
    fontSize: 13,
    marginBottom: 5,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  moreItems: {
    fontSize: 12,
    fontStyle: 'italic',
    letterSpacing: 0.1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E8E8E8',
  },
  amountLabel: {
    fontSize: 11,
    marginBottom: 3,
    letterSpacing: 0.2,
  },
  amount: {
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  footerActions: {
    alignItems: 'flex-end',
  },
  deliveryTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  deliveryTime: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
});

