import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useOrdersStore } from '../../store/useOrdersStore';
import { useEarningsStore } from '../../store/useEarningsStore';
import { useNotificationStore } from '../../store/useNotificationStore';
import { lightColors, darkColors } from '../../theme';
import { deliveryOrders } from '../../data/mockData';

export const DashboardScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { deliveryPartner, isOnline, toggleOnlineStatus } = useAuthStore();
  const { orders, setOrders, getPendingOrders, getActiveOrders, getTodayDeliveries } = useOrdersStore();
  const { earnings } = useEarningsStore();
  const { unreadCount } = useNotificationStore();
  const colors = isDark ? darkColors : lightColors;
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setOrders(deliveryOrders);
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const pendingOrders = getPendingOrders() || [];
  const activeOrders = getActiveOrders() || [];
  const todayDeliveries = getTodayDeliveries() || [];
  const todayEarnings = earnings?.today || { amount: 0, deliveries: 0, distance: 0 };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>Hello,</Text>
          <Text style={[styles.name, { color: colors.text }]}>
            {deliveryPartner?.name || 'Delivery Partner'}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Notifications')}
            style={styles.iconButton}
          >
            <View style={styles.notificationIconContainer}>
              <Ionicons name="notifications-outline" size={24} color={colors.text} />
              {unreadCount > 0 && (
                <View style={[styles.notificationBadge, { backgroundColor: colors.error }]}>
                  <Text style={styles.notificationBadgeText}>
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Profile')}
            style={styles.iconButton}
          >
            <Ionicons name="person-circle-outline" size={28} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      >
        {/* Online Status Toggle */}
        <View style={[styles.statusCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.statusContent}>
            <View style={styles.statusLeft}>
              <View style={[styles.statusDot, { backgroundColor: isOnline ? colors.success : colors.error }]} />
              <View>
                <Text style={[styles.statusLabel, { color: colors.text }]}>
                  {isOnline ? 'You\'re Online' : 'You\'re Offline'}
                </Text>
                <Text style={[styles.statusSubtext, { color: colors.textSecondary }]}>
                  {isOnline ? 'Ready to accept orders' : 'Turn on to start receiving orders'}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={toggleOnlineStatus}
              style={[styles.toggleButton, { backgroundColor: isOnline ? colors.success : colors.error }]}
            >
              <Text style={styles.toggleButtonText}>
                {isOnline ? 'Go Offline' : 'Go Online'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.primary + '20' }]}>
              <Ionicons name="bicycle" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{todayDeliveries.length}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Today's Deliveries</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.success + '20' }]}>
              <Ionicons name="cash-outline" size={24} color={colors.success} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>₹{todayEarnings.amount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Today's Earnings</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.info + '20' }]}>
              <Ionicons name="navigate-outline" size={24} color={colors.info} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{todayEarnings.distance} km</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Distance Covered</Text>
          </View>
        </View>

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Orders</Text>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => navigation.navigate('OrdersTab', { filter: 'active' })}
              >
                <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
              </TouchableOpacity>
            </View>
            {activeOrders.slice(0, 2).map((order) => (
              <TouchableOpacity
                key={order.id}
                activeOpacity={0.65}
                onPress={() => navigation.navigate('OrderDetail', { orderId: order.id })}
                style={[styles.orderCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <View style={styles.orderCardHeader}>
                  <View>
                    <Text style={[styles.orderId, { color: colors.text }]}>{order.orderId}</Text>
                    <Text style={[styles.orderCustomer, { color: colors.textSecondary }]}>
                      {order.customerName}
                    </Text>
                  </View>
                  <View style={[styles.orderStatusBadge, { backgroundColor: colors.warning + '20' }]}>
                    <Text style={[styles.orderStatusText, { color: colors.warning }]}>
                      {order.status === 'accepted' ? 'ACCEPTED' : 'PICKED'}
                    </Text>
                  </View>
                </View>
                <View style={styles.orderCardDetails}>
                  <View style={styles.orderCardDetailItem}>
                    <Ionicons name="location-outline" size={16} color={colors.textSecondary} />
                    <Text style={[styles.orderCardDetailText, { color: colors.textSecondary }]}>
                      {order.estimatedDistance} away
                    </Text>
                  </View>
                  <View style={styles.orderCardDetailItem}>
                    <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
                    <Text style={[styles.orderCardDetailText, { color: colors.textSecondary }]}>
                      {order.estimatedTime}
                    </Text>
                  </View>
                  <View style={styles.orderCardDetailItem}>
                    <Ionicons name="cash-outline" size={16} color={colors.textSecondary} />
                    <Text style={[styles.orderCardDetailText, { color: colors.textSecondary }]}>
                      {order.paymentType}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* New Orders */}
        {pendingOrders.length > 0 && isOnline && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>New Orders</Text>
              <Text style={[styles.newOrdersCount, { color: colors.primary }]}>
                {pendingOrders.length} new
              </Text>
            </View>
            {pendingOrders.slice(0, 3).map((order) => (
              <TouchableOpacity
                key={order.id}
                activeOpacity={0.65}
                onPress={() => navigation.navigate('OrderDetail', { orderId: order.id })}
                style={[styles.newOrderCard, { backgroundColor: colors.primary + '10', borderColor: colors.primary }]}
              >
                <View style={styles.newOrderCardHeader}>
                  <View>
                    <Text style={[styles.newOrderId, { color: colors.text }]}>{order.orderId}</Text>
                    <Text style={[styles.newOrderCustomer, { color: colors.textSecondary }]}>
                      {order.customerName}
                    </Text>
                  </View>
                  <View style={[styles.newOrderBadge, { backgroundColor: colors.primary }]}>
                    <Text style={styles.newOrderBadgeText}>NEW</Text>
                  </View>
                </View>
                <View style={styles.newOrderCardDetails}>
                  <Text style={[styles.newOrderDetailText, { color: colors.textSecondary }]}>
                    {order.estimatedDistance} • {order.estimatedTime} • ₹{order.deliveryFee}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Earnings')}
            style={[styles.quickActionButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="wallet-outline" size={28} color={colors.primary} />
            <Text style={[styles.quickActionText, { color: colors.text }]}>Earnings</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation.navigate('OrdersTab')}
            style={[styles.quickActionButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="list-outline" size={28} color={colors.info} />
            <Text style={[styles.quickActionText, { color: colors.text }]}>All Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Support')}
            style={[styles.quickActionButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="help-circle-outline" size={28} color={colors.warning} />
            <Text style={[styles.quickActionText, { color: colors.text }]}>Support</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 13,
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIconContainer: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 14,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  statusCard: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
    marginBottom: 24,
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
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  statusSubtext: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
  toggleButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 100,
    alignItems: 'center',
  },
  toggleButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    alignItems: 'center',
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
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
    letterSpacing: 0.1,
    lineHeight: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  newOrdersCount: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  orderCard: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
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
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  orderCustomer: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
  orderStatusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  orderStatusText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
  orderCardDetails: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
  },
  orderCardDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  orderCardDetailText: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
  newOrderCard: {
    borderRadius: 14,
    borderWidth: 2,
    padding: 18,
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
        elevation: 4,
      },
    })),
  },
  newOrderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  newOrderId: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  newOrderCustomer: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
  newOrderBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  newOrderBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  newOrderCardDetails: {
    marginTop: 8,
  },
  newOrderDetailText: {
    fontSize: 13,
    letterSpacing: 0.1,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  quickActionButton: {
    flex: 1,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    alignItems: 'center',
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
  quickActionText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    letterSpacing: 0.1,
  },
});


