import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { todayStats, recentOrders, shopInfo } from '../../data/mockData';

export const DashboardScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [isShopOpen, setIsShopOpen] = useState(shopInfo.isOpen);

  const toggleShop = () => {
    setIsShopOpen(!isShopOpen);
    // In production: API call to update shop status
  };

  const handleAcceptOrder = (orderId) => {
    // In production: API call to accept order
    console.log('Accepted order:', orderId);
  };

  const handleRejectOrder = (orderId) => {
    // In production: API call to reject order
    console.log('Rejected order:', orderId);
  };

  const StatCard = ({ icon, label, value, color }) => (
    <TouchableOpacity 
      style={[styles.statCard, { backgroundColor: colors.surface }]}
      activeOpacity={0.92}
    >
      <View style={[styles.statIconContainer, { backgroundColor: color + '12' }]}>
        <Ionicons name={icon} size={26} color={color} />
      </View>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
    </TouchableOpacity>
  );

  const OrderCard = ({ order }) => (
    <TouchableOpacity 
      style={[styles.orderCard, { backgroundColor: colors.surface }]}
      activeOpacity={0.95}
      onPress={() => order.status !== 'pending' && navigation.navigate('OrderDetail', { orderId: order.id })}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderLeft}>
          <Text style={[styles.orderCustomer, { color: colors.text }]}>{order.customerName}</Text>
          <Text style={[styles.orderTime, { color: colors.textSecondary }]}>{order.time}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '15' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
            {order.status.toUpperCase()}
          </Text>
        </View>
      </View>
      <View style={styles.orderDetails}>
        <View style={styles.orderInfoRow}>
          <Ionicons name="cube-outline" size={16} color={colors.textTertiary} />
          <Text style={[styles.orderInfo, { color: colors.textSecondary }]}>
            {order.items} items
          </Text>
        </View>
        <View style={styles.orderInfoRow}>
          <Ionicons name="cash-outline" size={16} color={colors.textTertiary} />
          <Text style={[styles.orderInfo, { color: colors.text, fontWeight: '600' }]}>
            ₹{order.total}
          </Text>
        </View>
      </View>
      
      {order.status === 'pending' && (
        <View style={styles.orderActions}>
          <TouchableOpacity
            style={[styles.rejectButton, { backgroundColor: colors.error + '12' }]}
            onPress={() => handleRejectOrder(order.id)}
            activeOpacity={0.85}
          >
            <Ionicons name="close-circle" size={20} color={colors.error} />
            <Text style={[styles.rejectButtonText, { color: colors.error }]}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.acceptButton}
            onPress={() => handleAcceptOrder(order.id)}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[brandColors.gradientStart, brandColors.primary]}
              style={styles.acceptButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
              <Text style={styles.acceptButtonText}>Accept</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
      
      {order.status !== 'pending' && (
        <View style={styles.viewButtonContainer}>
          <Ionicons name="arrow-forward" size={18} color={brandColors.primary} />
        </View>
      )}
    </TouchableOpacity>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return colors.warning;
      case 'confirmed': return colors.info;
      case 'ready': return colors.success;
      default: return colors.textSecondary;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <LinearGradient
        colors={[brandColors.gradientStart, brandColors.primary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Good Morning!</Text>
            <Text style={styles.shopName}>{shopInfo.name}</Text>
          </View>
          <View style={styles.headerRight}>
            <View style={[styles.shopStatus, { backgroundColor: isShopOpen ? '#4CAF50' : '#FF5252' }]}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{isShopOpen ? 'Open' : 'Closed'}</Text>
            </View>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() => navigation.navigate('Notifications')}
            >
              <Ionicons name="notifications" size={24} color="#FFFFFF" />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Shop Control */}
        <View style={styles.shopControl}>
          <View style={styles.shopControlLeft}>
            <Ionicons name="storefront" size={20} color="#FFFFFF" />
            <Text style={styles.shopControlText}>Shop Status</Text>
          </View>
          <Switch
            value={isShopOpen}
            onValueChange={toggleShop}
            trackColor={{ false: 'rgba(255,255,255,0.3)', true: 'rgba(255,255,255,0.5)' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Today's Stats */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Today's Overview</Text>
          <View style={styles.statsGrid}>
            <StatCard icon="cart" label="Orders" value={todayStats.orders} color={brandColors.primary} />
            <StatCard icon="cash" label="Revenue" value={`₹${todayStats.revenue}`} color={colors.success} />
            <StatCard icon="people" label="Customers" value={todayStats.customers} color={colors.info} />
            <StatCard icon="trending-up" label="Avg Order" value={`₹${todayStats.avgOrderValue}`} color={colors.warning} />
          </View>
        </View>

        {/* Recent Orders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Orders</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Orders')}>
              <Text style={[styles.seeAll, { color: brandColors.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          {recentOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surface }]}
              onPress={() => navigation.navigate('AddProduct')}
            >
              <Ionicons name="add-circle" size={32} color={brandColors.primary} />
              <Text style={[styles.actionText, { color: colors.text }]}>Add Product</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surface }]}
              onPress={() => navigation.navigate('CreateOffer')}
            >
              <Ionicons name="return-up-back" size={32} color={colors.warning} />
              <Text style={[styles.actionText, { color: colors.text }]}>Return Requests</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surface }]}
              onPress={() => navigation.navigate('Wallet')}
            >
              <Ionicons name="wallet" size={32} color={colors.success} />
              <Text style={[styles.actionText, { color: colors.text }]}>Wallet</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.surface }]}
              onPress={() => navigation.navigate('Settings')}
            >
              <Ionicons name="settings" size={32} color={colors.info} />
              <Text style={[styles.actionText, { color: colors.text }]}>Settings</Text>
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: 20,
    paddingVertical: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  shopStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 24,
    gap: 7,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  shopControl: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 18,
  },
  shopControlLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shopControlText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
    fontWeight: '500',
  },
  shopName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF5252',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 8,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    letterSpacing: -0.2,
  },
  seeAll: {
    fontSize: 15,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  statCard: {
    width: '48%',
    margin: '1%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 1,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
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
  orderLeft: {
    flex: 1,
  },
  orderCustomer: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  orderTime: {
    fontSize: 13,
    letterSpacing: 0.1,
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
    gap: 16,
    marginBottom: 14,
  },
  orderInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  orderInfo: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
  orderActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  rejectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 16,
    gap: 7,
  },
  rejectButtonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  acceptButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  acceptButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    gap: 7,
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  viewButtonContainer: {
    alignItems: 'flex-end',
    marginTop: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  actionCard: {
    width: '48%',
    margin: '1%',
    padding: 26,
    borderRadius: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
    letterSpacing: 0.1,
  },
});
