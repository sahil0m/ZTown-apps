import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

const getStatusColor = (status, colors) => {
  switch (status) {
    case 'pending':
      return colors.warning;
    case 'accepted':
      return colors.info;
    case 'picked_up':
      return colors.secondary;
    case 'delivered':
      return colors.success;
    case 'rejected':
      return colors.error;
    default:
      return colors.textSecondary;
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'pending':
      return 'time-outline';
    case 'accepted':
      return 'checkmark-circle-outline';
    case 'picked_up':
      return 'cube-outline';
    case 'delivered':
      return 'checkmark-circle';
    case 'rejected':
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
    if (!dateString) return 'Just now';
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
            {order.orderId}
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
      </View>

      <View style={styles.locations}>
        <View style={styles.locationRow}>
          <Ionicons name="storefront-outline" size={16} color={colors.primary} />
          <Text style={[styles.locationText, { color: colors.textSecondary }]} numberOfLines={1}>
            {order.pickupAddress}
          </Text>
        </View>
        <View style={styles.locationRow}>
          <Ionicons name="location" size={16} color={colors.error} />
          <Text style={[styles.locationText, { color: colors.textSecondary }]} numberOfLines={1}>
            {order.deliveryAddress}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Text style={[styles.amountLabel, { color: colors.textSecondary }]}>Delivery Fee</Text>
          <Text style={[styles.amount, { color: colors.text }]}>
            ₹{order.deliveryFee}
          </Text>
        </View>
        <View style={styles.footerRight}>
          <View style={styles.footerItem}>
            <Ionicons name="navigate-outline" size={12} color={colors.textSecondary} />
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              {order.estimatedDistance}
            </Text>
          </View>
          <View style={styles.footerItem}>
            <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              {order.estimatedTime}
            </Text>
          </View>
          <View style={styles.footerItem}>
            <Ionicons name="cash-outline" size={12} color={colors.textSecondary} />
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              {order.paymentType}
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
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.08)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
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
    marginBottom: 12,
    gap: 8,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  locations: {
    marginBottom: 14,
    gap: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 13,
    letterSpacing: 0.1,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E8E8E8',
  },
  footerLeft: {
    flex: 1,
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
  footerRight: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
});


