import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius, shadows, webShadows } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { AppButton } from '../../components/AppButton';
import { AppCard } from '../../components/AppCard';
import { EmptyState } from '../../components/EmptyState';
import { LoginModal } from '../../components/LoginModal';
import { useAuthStore } from '../../store/useAuthStore';
import { orders } from '../../data/mockData';

export const OrdersScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [showLoginModal, setShowLoginModal] = useState(false);

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <AppHeader title="My Orders" onBack={() => navigation.goBack()} />
        <EmptyState
          icon="bag-outline"
          title="No Orders Yet"
          message="Login to view your order history and track your deliveries."
          actionLabel="Login / Sign Up"
          onAction={() => setShowLoginModal(true)}
          iconColor={colors.primary}
        />
        <LoginModal
          visible={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => setShowLoginModal(false)}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="My Orders" onBack={() => navigation.goBack()} />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {orders.map((order) => (
          <AppCard
            key={order.id}
            variant="elevated"
            padding="md"
            onPress={() => navigation.navigate('OrderDetail', { order })}
            style={styles.orderCard}
          >
            <View style={styles.orderHeader}>
              <View>
                <Text style={[styles.orderId, { color: colors.text }]}>Order #{order.id}</Text>
                <Text style={[styles.orderDate, { color: colors.textSecondary }]}>{order.date}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      order.status === 'delivered'
                        ? colors.success + '20'
                        : colors.primary + '20',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    {
                      color:
                        order.status === 'delivered' ? colors.success : colors.primary,
                    },
                  ]}
                >
                  {order.status.replace('_', ' ').toUpperCase()}
                </Text>
              </View>
            </View>

            <View style={styles.itemsContainer}>
              {order.items.map((item) => (
                <View key={item.id} style={styles.orderItem}>
                  <Text style={[styles.itemName, { color: colors.text }]}>
                    {item.name} × {item.quantity}
                  </Text>
                  <Text style={[styles.itemPrice, { color: colors.text }]}>₹{item.price}</Text>
                </View>
              ))}
            </View>

            <View style={styles.orderFooter}>
              <Text style={[styles.totalLabel, { color: colors.textPrimary }]}>Total: ₹{order.total}</Text>
              {order.status !== 'delivered' && (
                <AppButton
                  title="Track Order"
                  onPress={() => navigation.navigate('OrderDetail', { order })}
                  variant="primary"
                  size="sm"
                />
              )}
            </View>
          </AppCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  orderCard: {
    marginBottom: spacing.md,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.xs,
    letterSpacing: 0.1,
  },
  orderDate: {
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  itemsContainer: {
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  itemName: {
    fontSize: 14,
    flex: 1,
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
});

