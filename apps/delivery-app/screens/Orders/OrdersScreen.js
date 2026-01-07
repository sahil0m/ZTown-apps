import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useOrdersStore } from '../../store/useOrdersStore';
import { lightColors, darkColors } from '../../theme';
import { deliveryOrders } from '../../data/mockData';
import { OrderCard } from '../../components/OrderCard';

const orderFilters = [
  { id: 'all', label: 'All Orders', icon: 'list-outline' },
  { id: 'pending', label: 'Pending', icon: 'time-outline', color: '#FF9800' },
  { id: 'accepted', label: 'Accepted', icon: 'checkmark-circle-outline', color: '#2196F3' },
  { id: 'picked_up', label: 'Picked Up', icon: 'cube-outline', color: '#9C27B0' },
  { id: 'delivered', label: 'Delivered', icon: 'checkmark-circle', color: '#4CAF50' },
  { id: 'rejected', label: 'Rejected', icon: 'close-circle', color: '#F44336' },
];

export const OrdersScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { orders, setOrders } = useOrdersStore();
  const colors = isDark ? darkColors : lightColors;
  const [activeFilter, setActiveFilter] = useState(route?.params?.filter || 'all');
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

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'pending') return order.status === 'pending';
    if (activeFilter === 'accepted') return order.status === 'accepted';
    if (activeFilter === 'picked_up') return order.status === 'picked_up';
    if (activeFilter === 'delivered') return order.status === 'delivered';
    if (activeFilter === 'rejected') return order.status === 'rejected';
    return true;
  });

  const orderCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    accepted: orders.filter(o => o.status === 'accepted').length,
    picked_up: orders.filter(o => o.status === 'picked_up').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    rejected: orders.filter(o => o.status === 'rejected').length,
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        {navigation.canGoBack() && (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
        )}
        {!navigation.canGoBack() && <View style={{ width: 24 }} />}
        <Text style={[styles.headerTitle, { color: colors.text }]}>Orders</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Filter Tabs */}
      <View style={[styles.filterContainer, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContent}
          style={styles.filterScrollView}
        >
          {orderFilters.map((filter, index, array) => (
            <TouchableOpacity
              key={filter.id}
              activeOpacity={0.6}
              onPress={() => setActiveFilter(filter.id)}
              style={[
                styles.filterTab,
                activeFilter === filter.id && [styles.filterTabActive, { backgroundColor: colors.primary }],
                index === array.length - 1 && styles.filterTabLast,
              ]}
            >
              <Ionicons
                name={filter.icon}
                size={16}
                color={activeFilter === filter.id ? '#FFFFFF' : colors.textSecondary}
              />
              <Text
                style={[
                  styles.filterTabText,
                  {
                    color: activeFilter === filter.id ? '#FFFFFF' : colors.textSecondary,
                    fontWeight: activeFilter === filter.id ? '600' : '400',
                  },
                ]}
              >
                {filter.label}
              </Text>
              {orderCounts[filter.id] > 0 && (
                <View
                  style={[
                    styles.filterBadge,
                    {
                      backgroundColor: activeFilter === filter.id ? '#FFFFFF' : colors.primary + '20',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterBadgeText,
                      { color: activeFilter === filter.id ? colors.primary : colors.primary },
                    ]}
                  >
                    {orderCounts[filter.id]}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Orders List */}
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
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onPress={() => navigation.navigate('OrderDetail', { orderId: order.id })}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="list-outline" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyStateText, { color: colors.text }]}>
              No orders found
            </Text>
            <Text style={[styles.emptyStateSubtext, { color: colors.textSecondary }]}>
              {activeFilter === 'all' ? 'Orders will appear here' : `No ${activeFilter} orders`}
            </Text>
          </View>
        )}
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
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  filterContainer: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  filterScrollView: {
    flexGrow: 0,
  },
  filterContent: {
    paddingLeft: 20,
    paddingRight: 20,
    paddingVertical: 14,
    alignItems: 'center',
    flexDirection: 'row',
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 10,
    gap: 6,
    minHeight: 36,
  },
  filterTabActive: {
    borderRadius: 20,
  },
  filterTabLast: {
    marginRight: 0,
  },
  filterTabText: {
    fontSize: 13,
    letterSpacing: 0.1,
  },
  filterBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  filterBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 32,
  },
  emptyStateText: {
    fontSize: 17,
    fontWeight: '600',
    marginTop: 20,
    letterSpacing: 0.2,
  },
  emptyStateSubtext: {
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 20,
    letterSpacing: 0.1,
  },
});


