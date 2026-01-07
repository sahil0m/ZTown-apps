import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { recentOrders } from '../../data/mockData';

export const OrdersScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All', count: recentOrders.length },
    { id: 'pending', label: 'Pending', count: recentOrders.filter(o => o.status === 'pending').length },
    { id: 'confirmed', label: 'Confirmed', count: recentOrders.filter(o => o.status === 'confirmed').length },
    { id: 'ready', label: 'Ready', count: recentOrders.filter(o => o.status === 'ready').length },
  ];

  const filteredOrders = activeTab === 'all' 
    ? recentOrders 
    : recentOrders.filter(order => order.status === activeTab);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return colors.warning;
      case 'confirmed': return colors.info;
      case 'ready': return colors.success;
      default: return colors.textSecondary;
    }
  };

  const OrderCard = ({ order }) => (
    <TouchableOpacity
      style={[styles.orderCard, { backgroundColor: colors.surface }]}
      onPress={() => navigation.navigate('OrderDetail', { orderId: order.id })}
      activeOpacity={0.95}
    >
      <View style={styles.orderHeader}>
        <View>
          <Text style={[styles.orderId, { color: colors.textTertiary }]}>#{order.id}</Text>
          <Text style={[styles.customerName, { color: colors.text }]}>{order.customerName}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '15' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
            {order.status.toUpperCase()}
          </Text>
        </View>
      </View>
      <View style={styles.orderDetails}>
        <View style={styles.orderInfo}>
          <Ionicons name="cube-outline" size={15} color={colors.textTertiary} />
          <Text style={[styles.orderInfoText, { color: colors.textSecondary }]}>
            {order.items} items
          </Text>
        </View>
        <View style={styles.orderInfo}>
          <Ionicons name="cash-outline" size={15} color={colors.textTertiary} />
          <Text style={[styles.orderInfoText, { color: colors.text, fontWeight: '600' }]}>₹{order.total}</Text>
        </View>
        <View style={styles.orderInfo}>
          <Ionicons name="time-outline" size={15} color={colors.textTertiary} />
          <Text style={[styles.orderInfoText, { color: colors.textSecondary }]}>{order.time}</Text>
        </View>
      </View>
      <View style={styles.orderFooter}>
        <Ionicons name="arrow-forward" size={18} color={brandColors.primary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Orders</Text>
        <TouchableOpacity 
          style={styles.filterButton}
          activeOpacity={0.7}
        >
          <Ionicons name="filter" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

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
                { backgroundColor: activeTab === tab.id ? 'rgba(255,255,255,0.3)' : colors.surface },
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

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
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
  orderCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  orderId: {
    fontSize: 12,
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  customerName: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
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
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  orderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  orderInfoText: {
    fontSize: 13,
    letterSpacing: 0.1,
  },
  orderFooter: {
    alignItems: 'flex-end',
    marginTop: 2,
  },
});
