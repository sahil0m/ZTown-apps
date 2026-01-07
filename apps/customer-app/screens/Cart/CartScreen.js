import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useCartStore } from '../../store/useCartStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius, shadows, webShadows } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { AppButton } from '../../components/AppButton';
import { AppCard } from '../../components/AppCard';
import { LoginModal } from '../../components/LoginModal';
import { EmptyState } from '../../components/EmptyState';
import { useAuthStore } from '../../store/useAuthStore';

export const CartScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const cartTotal = getTotal();
  const deliveryCharge = cartTotal > 499 ? 0 : 40;
  const finalTotal = cartTotal + deliveryCharge;

  // Debug logging
  console.log('CartScreen rendering...', {
    itemsCount: items?.length || 0,
    cartTotal,
    isAuthenticated,
    navigation: !!navigation,
  });

  const handleCheckout = () => {
    try {
      console.log('Cart checkout clicked, isAuthenticated:', isAuthenticated);
      if (!isAuthenticated) {
        setShowLoginModal(true);
      } else {
        navigation.navigate('Checkout');
      }
    } catch (error) {
      console.error('Cart checkout error:', error);
    }
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <AppHeader title="Cart" onBack={() => navigation.goBack()} />
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          message="Start shopping to add items to your cart. Browse our wide selection of products!"
          actionLabel="Continue Shopping"
          onAction={() => navigation.navigate('Home')}
          iconColor={colors.primary}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader
        title={`Cart (${items.length})`}
        onBack={() => navigation.goBack()}
        rightComponent={
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => {
              useCartStore.getState().clearCart();
            }}
          >
            <Text style={[styles.clearText, { color: colors.error }]}>Clear</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item, index) => (
          <AppCard
            key={`${item.id}-${item.size}-${item.variant}`}
            variant="elevated"
            padding="md"
            style={styles.cartItem}
          >
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={2}>
                {item.name}
              </Text>
              {item.size && (
                <Text style={[styles.itemMeta, { color: colors.textSecondary }]}>
                  Size: {item.size}
                </Text>
              )}
              {item.variant && (
                <Text style={[styles.itemMeta, { color: colors.textSecondary }]}>
                  Color: {typeof item.variant === 'string' ? item.variant : item.variant.name}
                </Text>
              )}
              <Text style={[styles.itemPrice, { color: colors.text }]}>₹{item.price}</Text>
            </View>
            <View style={styles.itemActions}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => removeItem(item.id, item.size, item.variant)}
                style={[styles.removeButton, { backgroundColor: colors.error + '15' }]}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="trash-outline" size={20} color={colors.error} />
              </TouchableOpacity>
              <View style={[styles.quantityContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => updateQuantity(item.id, item.size, item.variant, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={styles.quantityButton}
                >
                  <Ionicons
                    name="remove-circle-outline"
                    size={24}
                    color={item.quantity <= 1 ? colors.textSecondary : colors.primary}
                  />
                </TouchableOpacity>
                <Text style={[styles.quantity, { color: colors.text }]}>{item.quantity}</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => updateQuantity(item.id, item.size, item.variant, item.quantity + 1)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={styles.quantityButton}
                >
                  <Ionicons name="add-circle-outline" size={24} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </AppCard>
        ))}
      </ScrollView>

      <View style={[styles.summary, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal</Text>
          <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>₹{cartTotal}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Delivery</Text>
          <Text style={[styles.summaryValue, { color: deliveryCharge === 0 ? colors.success : colors.textPrimary }]}>
            {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
          </Text>
        </View>
        <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
        <View style={styles.summaryRow}>
          <Text style={[styles.totalLabel, { color: colors.textPrimary }]}>Total</Text>
          <Text style={[styles.totalValue, { color: colors.textPrimary }]}>₹{finalTotal}</Text>
        </View>
        <AppButton
          title="Continue to Checkout"
          onPress={handleCheckout}
          variant="primary"
          size="lg"
          fullWidth
          style={styles.checkoutButton}
        />
      </View>

      <LoginModal
        visible={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSuccess={() => {
          setShowLoginModal(false);
          navigation.navigate('Checkout');
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxxl,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  cartItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  itemImage: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.sm,
    marginRight: spacing.md,
  },
  itemDetails: {
    flex: 1,
    marginRight: spacing.sm,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: spacing.xs,
    lineHeight: 20,
    letterSpacing: -0.2,
  },
  itemMeta: {
    fontSize: 12,
    marginBottom: spacing.xs,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 16,
  },
  itemPrice: {
    fontSize: 17,
    fontWeight: '700',
    marginTop: spacing.xs,
    letterSpacing: -0.3,
    lineHeight: 22,
  },
  itemActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  removeButton: {
    minWidth: 44,
    minHeight: 44,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    gap: spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    minHeight: 44,
  },
  quantity: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 32,
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  quantityButton: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summary: {
    padding: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    ...Platform.select({
      web: {
        boxShadow: '0 -4px 12px rgba(0,0,0,0.08)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
      },
    }),
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  summaryLabel: {
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 20,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 20,
  },
  summaryDivider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: spacing.md,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 24,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 26,
  },
  checkoutButton: {
    marginTop: spacing.lg,
  },
});

