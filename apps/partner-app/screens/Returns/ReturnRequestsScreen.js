import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { formatDate, formatTime } from '../../utils/helpers';

export const ReturnRequestsScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [activeTab, setActiveTab] = useState('pending');

  const returnRequests = [
    {
      id: 'ret-001',
      orderId: 'order-1234',
      customerName: 'Priya Sharma',
      customerPhone: '+91 98765 43210',
      type: 'return',
      reason: 'Size too small',
      status: 'pending',
      product: {
        name: 'Cotton T-Shirt',
        size: 'M',
        color: 'Blue',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
        price: 499,
      },
      requestedAt: new Date(Date.now() - 30 * 60 * 1000),
      timeRemaining: '2h 30m',
      pickupScheduled: false,
    },
    {
      id: 'ret-002',
      orderId: 'order-1235',
      customerName: 'Amit Kumar',
      customerPhone: '+91 98765 43211',
      type: 'exchange',
      reason: 'Want different size',
      status: 'pending',
      product: {
        name: 'Denim Jeans',
        size: 'L',
        color: 'Black',
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=200&fit=crop',
        price: 1299,
      },
      exchangeSize: 'XL',
      requestedAt: new Date(Date.now() - 90 * 60 * 1000),
      timeRemaining: '1h 30m',
      pickupScheduled: true,
    },
    {
      id: 'ret-003',
      orderId: 'order-1236',
      customerName: 'Sneha Patel',
      customerPhone: '+91 98765 43212',
      type: 'return',
      reason: 'Product damaged',
      status: 'approved',
      product: {
        name: 'Summer Dress',
        size: 'S',
        color: 'Pink',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&h=200&fit=crop',
        price: 1899,
      },
      requestedAt: new Date(Date.now() - 120 * 60 * 1000),
      timeRemaining: 'Expired',
      pickupScheduled: true,
      pickupTime: '4:00 PM - 6:00 PM',
    },
  ];

  const tabs = [
    { id: 'pending', label: 'Pending', count: returnRequests.filter(r => r.status === 'pending').length },
    { id: 'approved', label: 'Approved', count: returnRequests.filter(r => r.status === 'approved').length },
    { id: 'completed', label: 'Completed', count: 0 },
    { id: 'rejected', label: 'Rejected', count: 0 },
  ];

  const filteredRequests = returnRequests.filter(r => r.status === activeTab);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return colors.warning;
      case 'approved': return colors.success;
      case 'completed': return colors.info;
      case 'rejected': return colors.error;
      default: return colors.textSecondary;
    }
  };

  const getTypeIcon = (type) => {
    return type === 'return' ? 'return-up-back' : 'swap-horizontal';
  };

  const ReturnCard = ({ request }) => (
    <TouchableOpacity
      style={[styles.returnCard, { backgroundColor: colors.surface }]}
      onPress={() => navigation.navigate('ReturnDetail', { returnId: request.id })}
      activeOpacity={0.95}
    >
      {/* Header */}
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <View style={[
            styles.typeIcon,
            { backgroundColor: request.type === 'return' ? colors.error + '15' : colors.info + '15' }
          ]}>
            <Ionicons
              name={getTypeIcon(request.type)}
              size={20}
              color={request.type === 'return' ? colors.error : colors.info}
            />
          </View>
          <View style={styles.headerInfo}>
            <Text style={[styles.requestType, { color: colors.text }]}>
              {request.type === 'return' ? 'Return Request' : 'Exchange Request'}
            </Text>
            <Text style={[styles.orderId, { color: colors.textSecondary }]}>
              Order #{request.orderId}
            </Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(request.status) + '15' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(request.status) }]}>
            {request.status.toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Time Warning */}
      {request.status === 'pending' && (
        <View style={[styles.timeWarning, { backgroundColor: colors.warning + '12' }]}>
          <Ionicons name="time" size={16} color={colors.warning} />
          <Text style={[styles.timeWarningText, { color: colors.warning }]}>
            {request.timeRemaining} left to respond (3-hour policy)
          </Text>
        </View>
      )}

      {/* Product Info */}
      <View style={styles.productSection}>
        <Image source={{ uri: request.product.image }} style={styles.productImage} />
        <View style={styles.productInfo}>
          <Text style={[styles.productName, { color: colors.text }]} numberOfLines={1}>
            {request.product.name}
          </Text>
          <Text style={[styles.productDetails, { color: colors.textSecondary }]}>
            Size: {request.product.size} • {request.product.color}
          </Text>
          {request.type === 'exchange' && (
            <View style={styles.exchangeInfo}>
              <Ionicons name="arrow-forward" size={14} color={brandColors.primary} />
              <Text style={[styles.exchangeText, { color: brandColors.primary }]}>
                Exchange to Size: {request.exchangeSize}
              </Text>
            </View>
          )}
          <Text style={[styles.productPrice, { color: colors.text }]}>₹{request.product.price}</Text>
        </View>
      </View>

      {/* Customer & Reason */}
      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <Ionicons name="person-outline" size={16} color={colors.textTertiary} />
          <Text style={[styles.detailText, { color: colors.text }]}>{request.customerName}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="alert-circle-outline" size={16} color={colors.textTertiary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>{request.reason}</Text>
        </View>
        {request.pickupScheduled && (
          <View style={[styles.pickupBadge, { backgroundColor: colors.success + '12' }]}>
            <Ionicons name="checkmark-circle" size={16} color={colors.success} />
            <Text style={[styles.pickupText, { color: colors.success }]}>
              Pickup scheduled {request.pickupTime && `• ${request.pickupTime}`}
            </Text>
          </View>
        )}
      </View>

      {/* Actions */}
      {request.status === 'pending' && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.rejectButton, { backgroundColor: colors.error + '12', borderColor: colors.error + '30', borderWidth: 1 }]}
            activeOpacity={0.85}
          >
            <Ionicons name="close-circle" size={18} color={colors.error} />
            <Text style={[styles.actionButtonText, { color: colors.error }]}>Reject</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.approveButton]}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[brandColors.gradientStart, brandColors.primary]}
              style={styles.actionButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
              <Text style={styles.actionButtonTextWhite}>Approve</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}

      {/* Footer */}
      <View style={styles.cardFooter}>
        <Text style={[styles.timestamp, { color: colors.textTertiary }]}>
          Requested {formatDate(request.requestedAt)} at {formatTime(request.requestedAt)}
        </Text>
        <Ionicons name="arrow-forward" size={16} color={brandColors.primary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Return Requests</Text>
        <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
          <Ionicons name="filter" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Stats Banner */}
      <LinearGradient
        colors={[brandColors.gradientStart, brandColors.primary]}
        style={styles.statsBanner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{returnRequests.filter(r => r.status === 'pending').length}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>3h</Text>
          <Text style={styles.statLabel}>Policy Window</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>95%</Text>
          <Text style={styles.statLabel}>Approval Rate</Text>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              activeTab === tab.id && { backgroundColor: brandColors.primary },
              { borderColor: colors.border },
            ]}
            onPress={() => setActiveTab(tab.id)}
            activeOpacity={0.9}
          >
            <Text
              style={[
                styles.tabLabel,
                { color: activeTab === tab.id ? '#FFFFFF' : colors.text },
              ]}
            >
              {tab.label}
            </Text>
            <View
              style={[
                styles.tabBadge,
                { backgroundColor: activeTab === tab.id ? 'rgba(255,255,255,0.25)' : colors.surface },
              ]}
            >
              <Text
                style={[
                  styles.tabBadgeText,
                  { color: activeTab === tab.id ? '#FFFFFF' : colors.textSecondary },
                ]}
              >
                {tab.count}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredRequests.length > 0 ? (
          filteredRequests.map((request) => (
            <ReturnCard key={request.id} request={request} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <View style={[styles.emptyIcon, { backgroundColor: brandColors.primary + '12' }]}>
              <Ionicons name="checkmark-done" size={48} color={brandColors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>All Clear!</Text>
            <Text style={[styles.emptyDescription, { color: colors.textSecondary }]}>
              No {activeTab} return requests at the moment
            </Text>
          </View>
        )}
        <View style={{ height: 100 }} />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsBanner: {
    flexDirection: 'row',
    padding: 20,
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 16,
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  tabsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    maxHeight: 60,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 24,
    marginRight: 10,
    borderWidth: 1.5,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
    letterSpacing: 0.2,
  },
  tabBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 12,
  },
  tabBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  returnCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  requestType: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: -0.1,
  },
  orderId: {
    fontSize: 12,
    letterSpacing: 0.2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  timeWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
    gap: 8,
  },
  timeWarningText: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    letterSpacing: 0.1,
  },
  productSection: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
  },
  productInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
    letterSpacing: -0.2,
  },
  productDetails: {
    fontSize: 13,
    marginBottom: 6,
    letterSpacing: 0.1,
  },
  exchangeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  exchangeText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  productPrice: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  detailsSection: {
    marginBottom: 14,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    flex: 1,
    letterSpacing: 0.1,
  },
  pickupBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    gap: 8,
    marginTop: 6,
  },
  pickupText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  actionButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  rejectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    gap: 7,
  },
  approveButton: {
    flex: 1,
  },
  actionButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    gap: 7,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  actionButtonTextWhite: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  timestamp: {
    fontSize: 12,
    letterSpacing: 0.2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  emptyDescription: {
    fontSize: 15,
    textAlign: 'center',
    letterSpacing: 0.1,
  },
});
